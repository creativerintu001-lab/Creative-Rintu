import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ProjectDetails from './components/ProjectDetails';
import AllProjects from './components/AllProjects';
import CalendarPage from './components/CalendarPage';
import Admin from './components/Admin';

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Testimonials />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg-main text-text-main selection:bg-primary selection:text-bg-main relative">
        <CustomCursor />
        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/adminrintu" element={<Admin />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
