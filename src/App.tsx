import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, useScroll, useVelocity, useTransform } from 'motion/react';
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

function ScrollBlurWrapper({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  // Using 3px blur at high velocity
  const blurValue = useTransform(scrollVelocity, [-800, 0, 800], ["blur(3px)", "blur(0px)", "blur(3px)"]);

  return (
    <motion.div style={{ filter: blurValue }} className="relative z-10">
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg-main text-text-main selection:bg-primary selection:text-bg-main relative">
        <ScrollBlurWrapper>
          <CustomCursor />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
          </Routes>
          <Footer />
        </ScrollBlurWrapper>
      </div>
    </BrowserRouter>
  );
}
