import { Suspense, lazy, useCallback, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'motion/react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Code-split below-the-fold sections so the initial bundle & loading screen stay fast
const Story = lazy(() => import('./components/Story'));
const Products = lazy(() => import('./components/Products'));
const WhyWayaBean = lazy(() => import('./components/WhyWayaBean'));
const WayanadStrip = lazy(() => import('./components/WayanadStrip'));
const HowToOrder = lazy(() => import('./components/HowToOrder'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const ContactFooter = lazy(() => import('./components/ContactFooter'));
const FloatingWhatsApp = lazy(() => import('./components/FloatingWhatsApp'));

function SectionFallback({ id, className = 'min-h-[420px] bg-[#FAF8F3]' }) {
  return <section id={id} aria-hidden="true" className={className} />;
}

/**
 * Waya Bean — Single-Page Editorial Website
 * Respects user reduced-motion preferences globally via MotionConfig.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="min-h-screen bg-[#FAF8F3] text-[#1F3D2B]">
          <LoadingScreen isLoading={isLoading} onComplete={handleLoadingComplete} />
          <Navbar isLoading={isLoading} />

          <main>
            <Hero isReady={!isLoading} />

            <Suspense fallback={<SectionFallback id="story" className="min-h-[560px] bg-[#FAF8F3]" />}>
              <Story />
            </Suspense>

            <Suspense fallback={<SectionFallback id="products" className="min-h-[640px] bg-[#FAF8F3]" />}>
              <Products />
            </Suspense>

            <Suspense fallback={<SectionFallback id="why-us" className="min-h-[460px] bg-[#FAF8F3]" />}>
              <WhyWayaBean />
            </Suspense>

            <Suspense fallback={<SectionFallback className="min-h-[58vh] bg-[#152A1D]" />}>
              <WayanadStrip />
            </Suspense>

            <Suspense fallback={<SectionFallback id="how-to-order" className="min-h-[420px] bg-[#FAF8F3]" />}>
              <HowToOrder />
            </Suspense>

            <Suspense fallback={<SectionFallback id="testimonials" className="min-h-[420px] bg-[#FAF8F3]" />}>
              <Testimonials />
            </Suspense>
          </main>

          <Suspense fallback={<footer id="contact" aria-hidden="true" className="min-h-[400px] bg-[#F4F0E6]" />}>
            <ContactFooter />
          </Suspense>

          <Suspense fallback={null}>
            <FloatingWhatsApp visible={!isLoading} />
          </Suspense>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
