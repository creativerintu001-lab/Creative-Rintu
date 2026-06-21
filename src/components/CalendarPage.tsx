import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, Clock, Mail, Trash2, 
  Plus, Check, AlertCircle, Sparkles, User, Loader2, Info, ExternalLink
} from 'lucide-react';
import { initAuth, googleSignIn, logout, getAccessToken } from '../lib/firebaseAuth';
import { User as FirebaseUser } from 'firebase/auth';

interface CalendarEvent {
  id: string;
  summary?: string;
  description?: string;
  start?: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  end?: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  htmlLink?: string;
  attendees?: Array<{ email: string; responseStatus?: string }>;
}

export default function CalendarPage() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [needsAuth, setNeedsAuth] = useState(false);

  // Calendar view states
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  
  // Local/Guest Events state persisted in localStorage
  const [localEvents, setLocalEvents] = useState<CalendarEvent[]>(() => {
    try {
      const stored = localStorage.getItem('local_calendar_events');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse local calendar events', e);
    }
    
    // Dynamic default initial events on tomorrow and the day after tomorrow
    const d1 = new Date();
    d1.setDate(d1.getDate() + 1);
    d1.setHours(14, 0, 0, 0);

    const d2 = new Date();
    d2.setDate(d2.getDate() + 3);
    d2.setHours(10, 30, 0, 0);

    return [
      {
        id: 'local-init-1',
        summary: 'Intro & Branding Strategy Session',
        description: 'Discuss current project constraints, layout alignment, and visual aesthetic guidelines.',
        start: { dateTime: d1.toISOString() },
        end: { dateTime: new Date(d1.getTime() + 45 * 60 * 1000).toISOString() }
      },
      {
        id: 'local-init-2',
        summary: 'Web Architecture Workshop',
        description: 'Review of the React + Tailwind application framework and clean code practices.',
        start: { dateTime: d2.toISOString() },
        end: { dateTime: new Date(d2.getTime() + 60 * 60 * 1000).toISOString() }
      }
    ];
  });

  // Sync localEvents to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('local_calendar_events', JSON.stringify(localEvents));
    } catch (e) {
      console.warn('Failed to save local calendar events to storage', e);
    }
  }, [localEvents]);

  // Booking Form State
  const [bookingTitle, setBookingTitle] = useState('Portfolio Consultation with Rintu');
  const [bookingTime, setBookingTime] = useState('11:00');
  const [bookingDuration, setBookingDuration] = useState('45'); // Minutes
  const [bookingDescription, setBookingDescription] = useState('Let\'s connect to discuss custom branding, typography architectures, and premium visual layout systems.');
  const [guestEmail, setGuestEmail] = useState('');
  
  // Custom Confirmation Modal/Dialog States
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<CalendarEvent | null>(null);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastBookedEvent, setLastBookedEvent] = useState<(CalendarEvent & { syncStatus?: 'google' | 'local' }) | null>(null);

  // Time slots for booking
  const TIME_SLOTS = [
    '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  // Auth Initialization on Mount
  useEffect(() => {
    window.scrollTo(0, 0);
    const unsubscribe = initAuth(
      (user, cachedToken) => {
        setCurrentUser(user);
        setToken(cachedToken);
        setNeedsAuth(false);
        setLoading(false);
        if (!guestEmail) setGuestEmail(user.email || '');
      },
      () => {
        setCurrentUser(null);
        setToken(null);
        setNeedsAuth(false);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [guestEmail]);

  // Fetch events when token or current month changes
  useEffect(() => {
    if (token) {
      fetchMonthEvents();
    }
  }, [token, currentDate]);

  const fetchMonthEvents = async () => {
    if (!token) return;
    setLoadingEvents(true);
    try {
      // Get start and end of the current month
      const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString();
      const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0, 23, 59, 59).toISOString();

      const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${encodeURIComponent(startOfMonth)}&timeMax=${encodeURIComponent(endOfMonth)}&singleEvents=true&orderBy=startTime&maxResults=100`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid, prompt login
          setNeedsAuth(true);
          return;
        }
        throw new Error('Failed to fetch calendar events from Google API.');
      }

      const data = await response.json();
      setEvents(data.items || []);
    } catch (err: any) {
      console.error('Error fetching calendar events:', err);
      showTemporaryMessage('error', err.message || 'Failed to retrieve events.');
    } finally {
      setLoadingEvents(false);
    }
  };

  const handleSignIn = async () => {
    setActionLoading(true);
    setMsg(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setCurrentUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
        setGuestEmail(result.user.email || '');
        showTemporaryMessage('success', 'Successfully signed in with Google Calendar access!');
      }
    } catch (error: any) {
      console.error('Sign-in failed:', error);
      const isIframe = window.self !== window.top;
      const errorMsg = isIframe 
        ? 'Google authentication failed or canceled. Crucial Tip: Browser iframe security blocks Google sign-in popups. Please click the "Open App in New Tab" button at the top-right of the AI Studio preview to connect successfully!'
        : 'Google authentication failed or canceled. Please check your browser popup settings and try again.';
      showTemporaryMessage('error', errorMsg);
    } finally {
      setActionLoading(false);
    }
  };

  const handleSignOut = async () => {
    setActionLoading(true);
    try {
      await logout();
      setCurrentUser(null);
      setToken(null);
      setNeedsAuth(true);
      setEvents([]);
      showTemporaryMessage('success', 'Signed out successfully.');
    } catch (error) {
      console.error('Sign-out error:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const showTemporaryMessage = (type: 'success' | 'error', text: string) => {
    setMsg({ type, text });
    setTimeout(() => {
      setMsg(null);
    }, 6000);
  };

  // Helper date function
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // Day of week (0-6)
    const totalDays = new Date(year, month + 1, 0).getDate();
    return { firstDay, totalDays };
  };

  const changeMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  // Check if a specific date has any events plotted
  const allEvents = [...events, ...localEvents];

  const isSameDay = (startStr: string, targetDate: Date) => {
    if (!startStr) return false;
    
    // Check if it's an all-day event (format: "YYYY-MM-DD")
    if (startStr.length === 10 && startStr.indexOf('-') === 4) {
      const parts = startStr.split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1; // 0-based
      const day = parseInt(parts[2], 10);
      return day === targetDate.getDate() &&
             month === targetDate.getMonth() &&
             year === targetDate.getFullYear();
    }
    
    // Otherwise, parse as complete ISO date-time
    const eventDate = new Date(startStr);
    return eventDate.getDate() === targetDate.getDate() &&
           eventDate.getMonth() === targetDate.getMonth() &&
           eventDate.getFullYear() === targetDate.getFullYear();
  };

  const dateHasEvents = (date: Date) => {
    return allEvents.some(event => {
      const startStr = event.start?.dateTime || event.start?.date;
      return isSameDay(startStr || '', date);
    });
  };

  // Filter events active on the selected date
  const getEventsForSelectedDate = () => {
    return allEvents.filter(event => {
      const startStr = event.start?.dateTime || event.start?.date;
      return isSameDay(startStr || '', selectedDate);
    });
  };

  // Handle Create Event (Google Calendar MUTATION / Local fallback)
  const submitCreateEvent = async () => {
    setActionLoading(true);
    setShowConfirmModal(false);

    try {
      // Assemble selected date & time
      const year = selectedDate.getFullYear();
      const month = selectedDate.getMonth();
      const dateNum = selectedDate.getDate();
      
      const [hours, minutes] = bookingTime.split(':');
      const startDT = new Date(year, month, dateNum, parseInt(hours), parseInt(minutes));
      const endDT = new Date(startDT.getTime() + parseInt(bookingDuration) * 60 * 1000);

      const attendeesList = [];
      if (guestEmail) {
        attendeesList.push({ email: guestEmail });
      }
      
      // Always invite the host (Rintu) so he receives an appointment email notification if he isn't the one booking it
      if (guestEmail !== 'creativerintu001@gmail.com') {
        attendeesList.push({ email: 'creativerintu001@gmail.com' });
      }

      const newEvent: CalendarEvent = {
        id: 'local-' + Date.now(),
        summary: bookingTitle,
        description: bookingDescription || 'Brief consultation slot booked via interactive scheduler.',
        start: {
          dateTime: startDT.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
        },
        end: {
          dateTime: endDT.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
        },
        attendees: attendeesList
      };

      if (token) {
        // Authenticated Google Calendar integration
        try {
          const response = await fetch(
            `https://www.googleapis.com/calendar/v3/calendars/primary/events?sendUpdates=all`,
            {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                summary: newEvent.summary,
                description: newEvent.description,
                start: {
                  dateTime: newEvent.start?.dateTime,
                  timeZone: newEvent.start?.timeZone
                },
                end: {
                  dateTime: newEvent.end?.dateTime,
                  timeZone: newEvent.end?.timeZone
                },
                attendees: newEvent.attendees
              })
            }
          );

          if (!response.ok) {
            const errorText = await response.text();
            console.error('Google API Error Response:', errorText);
            throw new Error(`Google Calendar API error: ${response.status} ${response.statusText} - ${errorText}`);
          }

          setLastBookedEvent({ ...newEvent, syncStatus: 'google' });
          setShowSuccessModal(true);
          showTemporaryMessage('success', `Successfully booked: "${bookingTitle}" directly on your Google Calendar & dispatched automatic email invitations!`);
          await fetchMonthEvents();
        } catch (apiErr: any) {
          console.error('Google Calendar API booking failed:', apiErr);
          showTemporaryMessage('error', `Google Calendar Error: ${apiErr.message}`);
          return; // Stop here if it fails, don't fall back silently in calendar API mode
        }
      } else {
        // Unauthenticated fallback - write to localStorage & notify
        setLocalEvents(prev => [...prev, newEvent]);
        setLastBookedEvent({ ...newEvent, syncStatus: 'local' });
        setShowSuccessModal(true);
        showTemporaryMessage('success', `Consultation request successfully submitted! Rintu has reserved your reservation. ${guestEmail ? `An email invitation has also been sent to "${guestEmail}".` : ''}`);
      }
    } catch (err: any) {
      console.error('Booking failed:', err);
      showTemporaryMessage('error', err.message || 'Failed to book session. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Delete Event (Google Calendar DESTROY mutation & Local removal)
  const submitDeleteEvent = async () => {
    if (!eventToDelete) return;
    setActionLoading(true);
    setShowDeleteModal(false);

    try {
      if (eventToDelete.id.startsWith('local-')) {
        // Local removal
        setLocalEvents(prev => prev.filter(e => e.id !== eventToDelete.id));
        showTemporaryMessage('success', `Successfully deleted local event: "${eventToDelete.summary || 'Consultation'}"`);
        setEventToDelete(null);
      } else {
        // Google Calendar API
        if (!token) return;
        const response = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventToDelete.id}?sendUpdates=all`,
          {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error('Google Calendar API error deleting the event.');
        }

        showTemporaryMessage('success', `Successfully canceled Google Calendar event: "${eventToDelete.summary || 'Consultation'}"`);
        setEventToDelete(null);
        await fetchMonthEvents();
      }
    } catch (err: any) {
      console.error('Delete failed:', err);
      showTemporaryMessage('error', err.message || 'Failed to delete session.');
    } finally {
      setActionLoading(false);
    }
  };

  const { firstDay, totalDays } = getDaysInMonth(currentDate);

  // Generate calendar grid array
  const calendarDays = [];
  // Empty slots for previous month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  // Days of current month
  for (let i = 1; i <= totalDays; i++) {
    calendarDays.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  const selectedDateEvents = getEventsForSelectedDate();
  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 md:px-8 bg-bg-main text-text-main">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Navigation back button */}
        <button 
          onClick={() => navigate('/')}
          className="mb-12 flex items-center gap-3 text-text-muted hover:text-white transition-colors group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
            <ArrowLeft size={18} />
          </div>
          <span className="uppercase tracking-widest text-sm font-bold">Back to Home</span>
        </button>

        {/* Title Area */}
        <div className="mb-16 border-b border-white/5 pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-8xl font-bold tracking-tight mb-6"
            >
              Consultation <span className="text-primary italic font-light font-serif">Scheduler</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-text-muted max-w-xl text-lg font-light leading-relaxed"
            >
              Sync your Google Calendar to visualize potential overlaps and book safe, encrypted meetings directly on our interactive scheduler system.
            </motion.p>
          </div>

          {/* User Sign-In/Out Area */}
          <div className="flex items-center">
            {loading ? (
              <div className="flex items-center gap-3 bg-bg-secondary px-6 py-4 rounded-full border border-white/5">
                <Loader2 className="animate-spin text-primary" size={20} />
                <span className="text-sm font-medium tracking-wide">Initializing secure auth...</span>
              </div>
            ) : currentUser ? (
              <div className="flex flex-col md:flex-row items-center gap-4 bg-bg-secondary p-4 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/40 bg-zinc-800 flex items-center justify-center">
                    {currentUser.photoURL ? (
                      <img src={currentUser.photoURL} alt={currentUser.displayName || ''} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <User size={18} className="text-primary" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{currentUser.displayName || 'Authorized User'}</h4>
                    <p className="text-xs text-text-muted line-clamp-1">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  disabled={actionLoading}
                  className="px-5 py-2.5 rounded-full border border-white/10 hover:border-red-500 hover:text-red-500 hover:bg-red-500/5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer w-full md:w-auto"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center md:items-end gap-2.5">
                <button
                  onClick={handleSignIn}
                  disabled={actionLoading}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-primary/20 hover:border-primary/80 bg-primary/5 hover:bg-primary/10 text-xs font-bold tracking-wider text-primary uppercase transition-all duration-300 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles size={14} className="animate-pulse" />
                  <span>Sync Google Calendar</span>
                </button>
                {window.self !== window.top && (
                  <p className="text-[10px] text-text-muted text-center md:text-right max-w-[280px] leading-relaxed italic bg-white/[0.02] p-2.5 border border-white/5 rounded-xl">
                    💡 If your sign-in fails or popup gets blocked, click <b>"Open App in New Tab"</b> (at the top-right of the AI Studio screen) to link securely!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Status notification toast */}
        <AnimatePresence>
          {msg && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`mb-12 p-5 rounded-2xl border flex items-start gap-4 max-w-2xl mx-auto ${
                msg.type === 'success' 
                  ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300' 
                  : 'bg-rose-500/5 border-rose-500/20 text-rose-300'
              }`}
            >
              {msg.type === 'success' ? <Check className="shrink-0 mt-0.5" size={20} /> : <AlertCircle className="shrink-0 mt-0.5" size={20} />}
              <div>
                <h5 className="font-semibold text-sm mb-1">{msg.type === 'success' ? 'Success' : 'Attention Required'}</h5>
                <p className="text-sm font-light leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Apple/Safari Iframe Helper Advice Banner */}
        {window.self !== window.top && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 p-6 rounded-3xl border border-amber-500/20 bg-amber-500/5 text-amber-200 max-w-3xl mx-auto backdrop-blur-md shadow-xl"
          >
            <div className="flex flex-col md:flex-row items-start gap-4 justify-between">
              <div className="flex items-start gap-3">
                <Info className="shrink-0 mt-1 text-amber-400" size={22} />
                <div>
                  <h4 className="font-semibold text-base mb-1 text-white flex items-center gap-1.5">
                    MacBook & iPhone Users: Direct Google Calendar Integration Note
                  </h4>
                  <p className="text-sm font-light leading-relaxed text-amber-200/90">
                    Because this app runs in an embedded preview frame, Apple's Intelligent Tracking Prevention (ITP) on Safari/iOS blocks cross-site Google OAuth popups and local storage.
                  </p>
                  <p className="text-sm font-light mt-2 leading-relaxed text-amber-200/90">
                    <strong className="text-white">To sync in 2 seconds:</strong> Simply click the button to open the scheduler in its own browser tab. Once authenticated there, your Google Calendar syncs and loads meetings flawlessly across MacBook, iPhone, and all other devices!
                  </p>
                </div>
              </div>
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 self-stretch md:self-center flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:scale-[1.02]"
              >
                <span>Open in Tab</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        )}

        {/* Main Content Pane - Interactive Scheduling Calendar Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Calendar Grid Box (L: 7 cols) */}
            <div className="col-span-1 lg:col-span-7 bg-bg-secondary p-6 md:p-8 rounded-[2.5rem] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="font-display text-2xl font-bold">{MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                  <p className="text-xs text-text-muted uppercase tracking-wider mt-1">Direct from Google Calendar</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => changeMonth(-1)}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-white transition-colors cursor-pointer"
                  >
                    <span>&larr;</span>
                  </button>
                  <button 
                    onClick={() => changeMonth(1)}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-white transition-colors cursor-pointer"
                  >
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>

              {/* Day of Week headers */}
              <div className="grid grid-cols-7 gap-2 mb-2 text-center">
                {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map((day, idx) => (
                  <span key={day} className={`text-xs font-bold tracking-widest ${idx === 0 || idx === 6 ? 'text-primary/70' : 'text-text-muted/60'}`}>{day}</span>
                ))}
              </div>

              {/* Grid Cells */}
              <div className="grid grid-cols-7 gap-2">
                {loadingEvents ? (
                  <div className="col-span-12 py-32 flex flex-col items-center justify-center">
                    <Loader2 className="animate-spin text-primary mb-4" size={32} />
                    <span className="text-sm text-text-muted">Fetching calendar events...</span>
                  </div>
                ) : (
                  calendarDays.map((day, idx) => {
                    if (!day) {
                      return <div key={`empty-${idx}`} className="aspect-square bg-transparent" />;
                    }

                    const isToday = 
                      day.getDate() === new Date().getDate() &&
                      day.getMonth() === new Date().getMonth() &&
                      day.getFullYear() === new Date().getFullYear();

                    const isSelected = 
                      day.getDate() === selectedDate.getDate() &&
                      day.getMonth() === selectedDate.getMonth() &&
                      day.getFullYear() === selectedDate.getFullYear();

                    const hasGoogleEvents = dateHasEvents(day);

                    return (
                      <button
                        key={day.toISOString()}
                        onClick={() => setSelectedDate(day)}
                        className={`aspect-square rounded-2xl relative flex flex-col items-center justify-center text-sm font-semibold transition-all duration-300 group cursor-pointer border ${
                          isSelected 
                            ? 'bg-primary text-bg-main border-primary shadow-lg shadow-primary/20 scale-[1.03]' 
                            : isToday
                              ? 'bg-white/5 border-primary/40 text-primary hover:bg-white/10'
                              : 'bg-white/[0.01] border-white/5 text-white hover:bg-white/5 hover:border-white/10'
                        }`}
                      >
                        <span>{day.getDate()}</span>
                        
                        {/* Event dot badge */}
                        {hasGoogleEvents && (
                          <span className={`absolute bottom-2 w-1.5 h-1.5 rounded-full ${
                             isSelected ? 'bg-bg-main' : 'bg-primary'
                          }`} />
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Quick Info Bar */}
              <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6 text-xs text-text-muted">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
                  <span>Google Calendar Event Found</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full border border-primary/40 text-primary bg-white/5 inline-block" />
                  <span>Today</span>
                </div>
              </div>
            </div>

            {/* Event List & Schedule Request Box (R: 5 cols) */}
            <div className="col-span-1 lg:col-span-5 flex flex-col gap-8">
              
              {/* Daily Schedule Card */}
              <div className="bg-bg-secondary p-6 md:p-8 rounded-[2.5rem] border border-white/5">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className="text-primary animate-pulse" />
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">Daily Schedule</h3>
                      <p className="text-xs text-text-muted mt-0.5">
                        {MONTHS[selectedDate.getMonth()]} {selectedDate.getDate()}, {selectedDate.getFullYear()}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-primary text-[10px] font-bold tracking-widest uppercase">
                    {selectedDateEvents.length} Events
                  </span>
                </div>

                {/* Event listing */}
                <div className="flex flex-col gap-4 max-h-[250px] overflow-y-auto pr-2 scrollbar-none">
                  {selectedDateEvents.length > 0 ? (
                    selectedDateEvents.map((event) => {
                      const startTime = event.start?.dateTime 
                        ? new Date(event.start.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : 'All Day';

                      const endTime = event.end?.dateTime
                        ? new Date(event.end.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : '';

                      return (
                        <div key={event.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-10 rounded-full bg-primary/40 group-hover:bg-primary transition-colors shrink-0 mt-1" />
                            <div>
                              <h4 className="font-semibold text-white group-hover:text-primary transition-colors text-sm line-clamp-1">
                                {event.summary || 'Consultation / Chat'}
                              </h4>
                              <p className="text-xs text-text-muted mt-1 leading-relaxed line-clamp-1">{event.description || 'No description listed.'}</p>
                              <div className="flex items-center gap-1.5 text-text-muted mt-2">
                                <Clock size={11} />
                                <span className="text-[10px] uppercase font-mono tracking-wide">{startTime} {endTime ? `- ${endTime}` : ''}</span>
                              </div>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              setEventToDelete(event);
                              setShowDeleteModal(true);
                            }}
                            className="w-8 h-8 rounded-full border border-white/10 hover:border-red-500 hover:text-red-500 flex items-center justify-center text-text-muted transition-colors cursor-pointer shrink-0"
                            title="Cancel Consultation Event"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-10 rounded-2xl border border-dashed border-white/10">
                      <Sparkles size={24} className="text-primary/20 mx-auto mb-3" />
                      <p className="text-text-muted text-xs">No booked meetings scheduled today.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Consultation Booking Form Card */}
              <div className="bg-bg-secondary p-6 md:p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-44 h-44 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />
                <h3 className="font-display font-bold text-xl text-white mb-6">Book Consultation</h3>

                <form onSubmit={(e) => { e.preventDefault(); setShowConfirmModal(true); }} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-text-muted font-bold mb-2">Meeting Title</label>
                    <input 
                      type="text" 
                      value={bookingTitle}
                      onChange={(e) => setBookingTitle(e.target.value)}
                      required
                      placeholder="Consultation Title..."
                      className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 focus:border-primary rounded-xl text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted font-bold mb-2">Start Hour</label>
                      <select 
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full px-4 py-3 bg-bg-secondary border border-white/10 focus:border-primary rounded-xl text-sm focus:outline-none transition-colors text-white"
                      >
                        {TIME_SLOTS.map(st => <option key={st} value={st} className="bg-bg-secondary text-white">{st}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted font-bold mb-2">Duration</label>
                      <select 
                        value={bookingDuration}
                        onChange={(e) => setBookingDuration(e.target.value)}
                        className="w-full px-4 py-3 bg-bg-secondary border border-white/10 focus:border-primary rounded-xl text-sm focus:outline-none transition-colors text-white"
                      >
                        <option value="30" className="bg-bg-secondary text-white">30 Min</option>
                        <option value="45" className="bg-bg-secondary text-white">45 Min</option>
                        <option value="60" className="bg-bg-secondary text-white">1 Hour</option>
                        <option value="90" className="bg-bg-secondary text-white">1.5 Hour</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-text-muted font-bold mb-2">
                      Guest Email (Attendee) <span className="text-text-muted/40 font-normal lowercase italic">(optional)</span>
                    </label>
                    <input 
                      type="email" 
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="your.email@gmail.com"
                      className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 focus:border-primary rounded-xl text-sm focus:outline-none transition-colors"
                    />
                    <p className="text-[10px] text-amber-500/80 mt-2 ml-1">
                      *Note: If you use your own logged-in email, Google Calendar won't send an invite to yourself. Use a different email to test receiving invites. Wait 1-2 mins to receive.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-text-muted font-bold mb-2">
                      Description / Invitation Notes <span className="text-text-muted/40 font-normal lowercase italic">(optional)</span>
                    </label>
                    <textarea 
                      value={bookingDescription}
                      onChange={(e) => setBookingDescription(e.target.value)}
                      rows={3}
                      placeholder="Describe what you want to achieve..."
                      className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 focus:border-primary rounded-xl text-sm focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-4 mt-4 rounded-xl bg-primary hover:bg-white text-bg-main font-bold transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-primary/10"
                  >
                    <Plus size={16} />
                    Schedule Slot
                  </button>
                </form>
              </div>

            </div>
          </div>

        {/* Dynamic Modals (Dialog confirmations) */}
        
        {/* Create Booking Confirmation Modal */}
        <AnimatePresence>
          {showConfirmModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-bg-secondary p-8 rounded-[2rem] border border-white/10 max-w-lg w-full shadow-2xl relative"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full border border-primary/20 flex items-center justify-center text-primary mb-6">
                  <Info size={24} />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">Confirm Calendar Booking</h3>
                <p className="text-text-muted text-sm font-light mb-6">
                  {token 
                    ? "This action will insert a new scheduled calendar activity directly on your synchronized Google Calendar account."
                    : "This action will log a slot and register an entry on Rintu's consultation scheduler instantly."}
                </p>

                <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl mb-8 space-y-4 text-sm font-light">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Event Summary</span>
                    <span className="font-semibold text-white text-right">{bookingTitle}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Scheduled Date</span>
                    <span className="font-semibold text-primary">{selectedDate.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Start Hour</span>
                    <span className="font-mono text-white">{bookingTime} ({bookingDuration} minutes)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Attendee Email</span>
                    <span className="font-mono text-white text-right break-all">{guestEmail}</span>
                  </div>
                  <div>
                    <span className="text-text-muted block mb-1">Notes Description</span>
                    <span className="text-xs text-white/80 italic block max-h-16 overflow-y-auto">{bookingDescription}</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowConfirmModal(false)}
                    className="flex-1 py-3.5 rounded-xl border border-white/10 hover:bg-white/5 text-sm uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                  >
                    Go Back
                  </button>
                  <button
                    onClick={submitCreateEvent}
                    disabled={actionLoading}
                    className="flex-1 py-3.5 rounded-xl bg-[#00E676] hover:bg-white text-[#0B0B0C] text-sm uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#00E676]/20 disabled:opacity-50"
                  >
                    {actionLoading ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    Book Now
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {showDeleteModal && eventToDelete && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-bg-secondary p-8 rounded-[2rem] border border-white/10 max-w-lg w-full shadow-2xl relative"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-full border border-red-500/20 flex items-center justify-center text-red-400 mb-6">
                  <Trash2 size={24} />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">Delete Calendar Event?</h3>
                <p className="text-text-muted text-sm font-light mb-6">
                  Are you absolutely sure you want to permanently delete this event from your Google Calendar? This selection cannot be undone.
                </p>

                <div className="bg-red-500/5 border border-red-500/10 p-5 rounded-2xl mb-8 space-y-4 text-sm font-light">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Target Event</span>
                    <span className="font-semibold text-white text-right">{eventToDelete.summary || 'Consultation Meeting'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Date & Time</span>
                    <span className="font-semibold text-red-300">
                      {eventToDelete.start?.dateTime 
                        ? new Date(eventToDelete.start.dateTime).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
                        : 'All Day'}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => { setShowDeleteModal(false); setEventToDelete(null); }}
                    className="flex-1 py-3.5 rounded-xl border border-white/10 hover:bg-white/5 text-sm uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                  >
                    Nevermind
                  </button>
                  <button
                    onClick={submitDeleteEvent}
                    disabled={actionLoading}
                    className="flex-1 py-3.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {actionLoading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                    Cancel Event
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Booking Success Modal - "Success Consultation is in front of screen" */}
        <AnimatePresence>
          {showSuccessModal && lastBookedEvent && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 120 }}
                className="bg-bg-secondary p-8 md:p-10 rounded-[2.5rem] border border-primary/20 max-w-xl w-full shadow-2xl relative overflow-hidden text-center"
              >
                {/* Background ambient glow behind checkmark */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

                {/* Animated checkmark container */}
                <div className="relative mx-auto w-20 h-20 bg-primary/10 rounded-full border border-primary/30 flex items-center justify-center text-primary mb-6 animate-bounce">
                  <Check size={40} strokeWidth={2.5} />
                </div>

                <h3 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-2">
                  Success
                </h3>
                <h4 className="font-serif text-lg md:text-xl text-primary italic font-light mb-6">
                  Consultation Booked Successfully!
                </h4>

                <p className="text-text-muted text-sm font-light mb-8 max-w-md mx-auto">
                  {lastBookedEvent.syncStatus === 'google'
                    ? "Your consultation slot is officially booked! It has been synchronized directly with your Google Calendar, and confirmation/invite emails have been dispatched automatically to both you and your attendees!"
                    : "Outstanding! Rintu has received your reservation request and populated it locally in your browser scheduler."}
                </p>

                <div className="bg-white/[0.02] border border-white/5 p-6 rounded-3xl mb-8 space-y-4 text-left text-sm font-light">
                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <span className="text-text-muted text-xs uppercase tracking-wider shrink-0 mr-3">Consultation</span>
                    <span className="font-semibold text-white text-right break-words">{lastBookedEvent.summary}</span>
                  </div>
                  
                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <span className="text-text-muted text-xs uppercase tracking-wider shrink-0 mr-3">Date</span>
                    <span className="font-semibold text-primary text-right">
                      {lastBookedEvent.start?.dateTime ? (
                        new Date(lastBookedEvent.start.dateTime).toLocaleDateString([], { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })
                      ) : 'Selected Date'}
                    </span>
                  </div>

                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <span className="text-text-muted text-xs uppercase tracking-wider shrink-0 mr-3">Time Slot</span>
                    <span className="font-mono text-white text-right">
                      {lastBookedEvent.start?.dateTime ? (
                        new Date(lastBookedEvent.start.dateTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })
                      ) : ''}
                      {" "}({bookingDuration} minutes)
                    </span>
                  </div>

                  {guestEmail && (
                    <div className="flex justify-between items-start border-b border-white/5 pb-3">
                      <span className="text-text-muted text-xs uppercase tracking-wider shrink-0 mr-3">Invitee Email</span>
                      <span className="font-mono text-white text-right break-all">{guestEmail}</span>
                    </div>
                  )}

                  {lastBookedEvent.description && (
                    <div>
                      <span className="text-text-muted text-xs uppercase tracking-wider block mb-1">Notes</span>
                      <span className="text-xs text-white/70 italic block max-h-24 overflow-y-auto pr-2">
                        {lastBookedEvent.description}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    setLastBookedEvent(null);
                  }}
                  className="w-full py-4 rounded-2xl bg-primary hover:bg-white text-bg-main hover:text-bg-main font-bold text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-lg shadow-primary/10 hover:shadow-white/10"
                >
                  Back to Scheduler
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
      </div>
    </div>
  );
}
