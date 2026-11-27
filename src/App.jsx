import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Products from './components/Products';
import WhyWayaBean from './components/WhyWayaBean';
import WayanadStrip from './components/WayanadStrip';
import HowToOrder from './components/HowToOrder';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';
import FloatingWhatsApp from './components/FloatingWhatsApp';

/**
 * Waya Bean — Single-Page Editorial Website
 * Respects user reduced-motion preferences globally via MotionConfig.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F3] text-[#1F3D2B]">
        <Navbar />

        <main>
          <Hero />
          <Story />
          <Products />
          <WhyWayaBean />
          <WayanadStrip />
          <HowToOrder />
          <Testimonials />
        </main>

        <ContactFooter />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
