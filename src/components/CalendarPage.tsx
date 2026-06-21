import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, ArrowLeft, ArrowRight, User, Mail, MessageSquare, CheckCircle, UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import { initAuth, googleSignIn, getAccessToken, logout } from '../lib/firebaseAuth';

interface Booking {
  id: string;
  date: string;
  time: string;
  name: string;
  email: string;
  topic: string;
}

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [bookings, setBookings] = useState<Booking[]>([]);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');

  const [needsAuth, setNeedsAuth] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    initAuth(
      () => setNeedsAuth(false),
      () => setNeedsAuth(true)
    );

    const saved = localStorage.getItem('creativerintu_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {}
    }
    window.scrollTo(0, 0);
  }, []);

  const timeSlots = ['10:00 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setNeedsAuth(false);
      }
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !name || !email) return;

    if (needsAuth) {
      alert("Please sign in with Google first to connect your Calendar and Email.");
      return;
    }

    const confirmed = window.confirm(
      `This will schedule an appointment on your Google Calendar for ${selectedDate.toLocaleDateString()} at ${selectedTime} and send a confirmation email via your Gmail. Proceed?`
    );
    if (!confirmed) return;

    setIsConnecting(true);
    setErrorMsg('');

    try {
      const token = await getAccessToken();
      if (!token) {
        setNeedsAuth(true);
        throw new Error('Please sign in with Google first.');
      }

      // Add to Google Calendar
      const [timeStr, ampm] = selectedTime.split(' ');
      let [hours, minutes] = timeStr.split(':').map(Number);
      if (ampm === 'PM' && hours < 12) hours += 12;
      if (ampm === 'AM' && hours === 12) hours = 0;
      
      const startDateTime = new Date(selectedDate);
      startDateTime.setHours(hours, minutes, 0, 0);
      
      const endDateTime = new Date(startDateTime);
      endDateTime.setHours(hours + 1, minutes, 0, 0);

      const event = {
        summary: `Creative Consultation with ${name}`,
        description: `Topic: ${topic}\nClient Email: ${email}`,
        start: {
          dateTime: startDateTime.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
        end: {
          dateTime: endDateTime.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
      };

      const calRes = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?sendUpdates=all', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });

      if (!calRes.ok) throw new Error('Failed to create calendar event.');

      // Send email via Gmail
      const emailContent = [
        `To: ${email}`,
        'Content-type: text/html;charset=iso-8859-1',
        'MIME-Version: 1.0',
        `Subject: Consultation Request Confirmed - ${name}`,
        '',
        `<h3>Hi ${name},</h3><p>Your consultation request for <strong>${selectedDate.toLocaleDateString()} at ${selectedTime}</strong> has been successfully booked.</p><p>We have added this event manually to your Google Calendar.</p><br/><i>Topics:</i><br/><p>${topic || 'No specific topic provided.'}</p><br/><p>Best,<br/>CreativeRintu</p>`,
      ].join('\r\n').trim();

      const base64EncodedEmail = btoa(emailContent).replace(/\+/g, '-').replace(/\//g, '_');

      const gmailRes = await fetch('https://gmail.googleapis.com/upload/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ raw: base64EncodedEmail }),
      });

      if (!gmailRes.ok) throw new Error('Failed to send confirmation email.');

      const newBooking: Booking = {
        id: Math.random().toString(36).substring(7),
        date: selectedDate.toISOString(),
        time: selectedTime,
        name,
        email,
        topic
      };

      const updatedBookings = [...bookings, newBooking];
      setBookings(updatedBookings);
      localStorage.setItem('creativerintu_bookings', JSON.stringify(updatedBookings));
      
      setStep(3);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An error occurred while booking.");
    } finally {
      setIsConnecting(false);
    }
  };

  const isSlotBooked = (date: Date, time: string) => {
    return bookings.some(b => 
      new Date(b.date).toDateString() === date.toDateString() && b.time === time
    );
  };

  const renderCalendarDays = () => {
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    weekDays.forEach(day => {
      days.push(
        <div key={`header-${day}`} className="w-full text-center py-2 text-xs font-bold text-text-muted uppercase tracking-widest border-b border-white/10 mb-2">
          {day}
        </div>
      );
    });

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="w-full aspect-square border border-white/5 border-dashed" />);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
      const isPast = date < today;
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const isDisabled = isPast || isWeekend;
      const isSelected = selectedDate?.toDateString() === date.toDateString();
      
      days.push(
        <button
          key={d}
          disabled={isDisabled}
          onClick={() => { setSelectedDate(date); setSelectedTime(null); setStep(1); }}
          className={`w-full aspect-square flex items-center justify-center border transition-all duration-300 relative
            ${isSelected ? 'border-primary bg-primary/10 text-primary font-bold' : 'border-white/5 hover:border-white/20'}
            ${isDisabled ? 'opacity-30 cursor-not-allowed bg-white/[0.02]' : 'cursor-pointer hover:bg-white/5'}
          `}
        >
          {d}
          {!isDisabled && (
             <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-500 opacity-50" />
          )}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="pt-32 pb-24 min-h-screen px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <Link to="/" className="w-fit flex items-center gap-2 text-sm text-text-muted hover:text-white transition-colors group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              BACK TO HOME
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight">
              Consultation <span className="font-serif text-primary italic font-normal">Scheduler</span>
            </h1>
            <p className="text-text-muted max-w-lg leading-relaxed mb-4">
              Select a date and time to book an introductory call. We'll discuss your specific needs, timeline, and how we can elevate your visual identity.
            </p>

            {/* Auth Login State */}
            {needsAuth ? (
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 w-fit">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">Google Workspace integration</span>
                  <span className="text-xs text-text-muted">Sign in to schedule on your calendar & receive email updates.</span>
                </div>
                <button
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="gsi-material-button relative flex items-center justify-center bg-white text-black hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                >
                  <div className="mr-3">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 48 48">
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                      <path fill="none" d="M0 0h48v48H0z"></path>
                    </svg>
                  </div>
                  {isLoggingIn ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            ) : (
                <div className="flex items-center gap-3 w-fit p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
                   <CheckCircle size={16} /> Connected to Google Services
                   <button onClick={logout} className="ml-4 text-xs underline opacity-80 hover:opacity-100">Sign out</button>
                </div>
            )}

          </motion.div>
        </div>

        {/* Dynamic Booking Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Calendar Picker (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-10"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold font-display">
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <button onClick={handlePrevMonth} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-primary/50 hover:text-primary transition-all">
                  <ArrowLeft size={18} />
                </button>
                <button onClick={handleNextMonth} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-primary/50 hover:text-primary transition-all">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {renderCalendarDays()}
            </div>
            
            <div className="mt-8 flex gap-6 text-xs text-text-muted uppercase tracking-wider justify-center">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 opacity-50" /> Available</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full border border-white/20 bg-white/5" /> Unavailable</div>
            </div>
          </motion.div>

          {/* Time & Details Panel (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 flex flex-col"
          >
            <AnimatePresence mode="wait">
              {/* NULL STATE */}
              {!selectedDate && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 min-h-[400px] border border-white/10 border-dashed rounded-3xl flex flex-col items-center justify-center text-center p-8 bg-black/20"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-text-muted">
                    <CalendarIcon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Select a Date</h3>
                  <p className="text-text-muted text-sm max-w-[250px]">Choose an available date from the calendar to see available time slots.</p>
                </motion.div>
              )}

              {/* STEP 1: TIME SLOTS */}
              {selectedDate && step === 1 && (
                <motion.div
                  key="times"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex-1 bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8"
                >
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-2">Available Slots</h3>
                    <p className="text-text-muted text-sm flex items-center gap-2">
                      <CalendarIcon size={14} className="text-primary" />
                      {selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                  </div>

                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {timeSlots.map(time => {
                      const booked = isSlotBooked(selectedDate, time);
                      return (
                        <button
                          key={time}
                          disabled={booked}
                          onClick={() => { setSelectedTime(time); setStep(2); }}
                          className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group
                            ${booked ? 'opacity-40 bg-white/[0.02] border-transparent cursor-not-allowed' : 'border-white/10 bg-black/40 hover:border-primary hover:bg-primary/5 cursor-pointer'}
                          `}
                        >
                          <div className="flex items-center gap-4">
                            <Clock size={18} className={booked ? 'text-text-muted' : 'text-primary'} />
                            <span className={`font-mono text-sm font-medium ${booked ? 'line-through text-text-muted' : 'text-white'}`}>{time}</span>
                          </div>
                          {!booked && (
                             <span className="text-xs uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                               Select <ArrowRight size={12} />
                             </span>
                          )}
                          {booked && <span className="text-xs text-text-muted uppercase">Booked</span>}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: BOOKING FORM */}
              {selectedDate && selectedTime && step === 2 && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 bg-white/[0.04] border border-primary/20 rounded-3xl p-6 md:p-8 flex flex-col"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Your Details</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-text-muted">
                        <span className="flex items-center gap-1"><CalendarIcon size={14} className="text-primary" /> {selectedDate.toLocaleDateString()}</span>
                        <span className="flex items-center gap-1"><Clock size={14} className="text-primary" /> {selectedTime}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setStep(1)}
                      className="text-text-muted hover:text-white transition-colors text-xs border-b border-white/20 pb-0.5"
                    >
                      Change slot
                    </button>
                  </div>

                  <form onSubmit={handleBook} className="flex-1 flex flex-col gap-4">
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                      <input 
                        type="text" required placeholder="Your full name" value={name} onChange={e => setName(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                      <input 
                        type="email" required placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="relative flex-1 min-h-[120px]">
                      <MessageSquare size={18} className="absolute left-4 top-4 text-text-muted" />
                      <textarea 
                        placeholder="Briefly describe what you'd like to discuss... (Optional)" value={topic} onChange={e => setTopic(e.target.value)}
                        className="w-full h-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition-colors resize-none custom-scrollbar"
                      />
                    </div>
                    {errorMsg && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl">
                        {errorMsg}
                      </div>
                    )}
                    <button 
                      type="submit"
                      disabled={isConnecting || needsAuth}
                      className="w-full mt-4 flex items-center justify-center gap-2 py-4 rounded-xl bg-primary text-black font-bold text-sm uppercase tracking-wider hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isConnecting ? (
                        <>Processing...</>
                      ) : (
                        <>Confirm Booking</>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}

              {/* STEP 3: SUCCESS */}
              {step === 3 && selectedDate && selectedTime && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 bg-emerald-950/20 border border-emerald-500/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6"
                  >
                    <CheckCircle size={40} />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-2">Request Sent</h3>
                  <p className="text-text-muted mb-8 max-w-[280px]">
                    Your appointment request for <span className="text-white font-medium">{selectedDate.toLocaleDateString()}</span> at <span className="text-white font-medium">{selectedTime}</span> has been saved. We'll be in touch shortly!
                  </p>
                  <button 
                    onClick={() => {
                       setSelectedDate(null);
                       setSelectedTime(null);
                       setName('');
                       setEmail('');
                       setTopic('');
                       setStep(1);
                    }}
                    className="px-8 py-3 rounded-xl border border-white/20 hover:border-white/50 transition-colors text-sm font-medium uppercase tracking-wider"
                  >
                    Book Another Slot
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
