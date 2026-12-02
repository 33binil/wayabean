import { Suspense, lazy, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS_HEADER } from '../data/content';
import FadeIn from './FadeIn';
import SafeImage from './SafeImage';

const ProductDrawer = lazy(() => import('./ProductDrawer'));

/**
 * Products section — minimalist 2x2 editorial grid of category cards.
 * Clicking a category opens the slide-over drawer with weights, prices,
 * and direct WhatsApp ordering.
 */
export default function Products() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);

  const handleOpenCategory = (category) => {
    setHasOpenedDrawer(true);
    setActiveCategory(category);
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-24 md:py-36 bg-[#FAF8F3] border-t border-[#1F3D2B]/10"
    >
      <div className="w-full px-4">
        {/* Section Heading */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
          <div>
            <p className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] text-[#9A7640] mb-4">
              {PRODUCTS_HEADER.label}
            </p>
            <h2
              id="products-heading"
              className="font-serif font-normal text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] text-[#1F3D2B]"
            >
              {PRODUCTS_HEADER.heading}
            </h2>
          </div>

          <p className="text-base md:text-lg font-normal text-[#6B4A2F] max-w-md leading-relaxed">
            Select a category to view pack sizes, harvest details, and order directly on WhatsApp.
          </p>
        </FadeIn>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-12 lg:gap-y-16">
          {PRODUCT_CATEGORIES.map((category, index) => (
            <FadeIn key={category.id} delay={index * 0.08}>
              <button
                type="button"
                onClick={() => handleOpenCategory(category)}
                className="group w-full text-left block cursor-pointer focus-visible:outline-offset-4"
              >
                {/* 4:3 Image Frame with Subtle Hover Zoom */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0]">
                  <SafeImage
                    src={category.image}
                    alt={category.alt}
                    fallbackLabel={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Minimal Card Footer */}
                <div className="pt-5 pb-5 border-b border-[#1F3D2B]/16 flex items-end justify-between gap-6">
                  <div>
                    <h3 className="font-serif text-3xl md:text-[2.15rem] font-normal text-[#1F3D2B] leading-tight">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-base md:text-lg font-normal text-[#6B4A2F]">
                      {category.summary}
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center gap-2 text-sm tracking-[0.08em] uppercase text-[#1F3D2B] shrink-0 pb-1"
                    aria-hidden="true"
                  >
                    <span className="hidden sm:inline opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#9A7640]">
                      View
                    </span>
                    <ArrowRight className="w-5 h-5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Category Product Slide-Over (loaded on first category click) */}
      {hasOpenedDrawer && (
        <Suspense fallback={null}>
          <ProductDrawer
            category={activeCategory}
            onClose={() => setActiveCategory(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
