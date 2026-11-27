import { WHY_SECTION } from '../data/content';
import FadeIn from './FadeIn';

/**
 * Why Waya Bean — 4 minimal text-only columns separated by thin vertical lines.
 */
export default function WhyWayaBean() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="py-24 md:py-36 bg-[#FAF8F3] border-t border-[#1F3D2B]/10"
    >
      <div className="w-full px-4">
        <FadeIn className="mb-14 md:mb-18">
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] text-[#9A7640] mb-4">
            {WHY_SECTION.label}
          </p>
          <h2
            id="why-heading"
            className="font-serif font-normal text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] text-[#1F3D2B] max-w-2xl"
          >
            {WHY_SECTION.heading}
          </h2>
        </FadeIn>

        {/* 4 Minimal Columns with Thin Vertical Hairline Dividers */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#1F3D2B]/16">
            {WHY_SECTION.pillars.map((pillar, index) => (
              <div
                key={pillar.number}
                className={`py-10 lg:py-12 flex flex-col justify-between ${
                  index > 0 ? 'border-t border-[#1F3D2B]/16 sm:border-t-0' : ''
                } ${
                  index === 1
                    ? 'sm:pl-8 sm:border-l sm:border-[#1F3D2B]/16 lg:px-8'
                    : index === 0
                      ? 'sm:pr-8 lg:pr-8'
                      : index === 2
                        ? 'sm:pr-8 sm:border-t sm:border-[#1F3D2B]/16 lg:border-t-0 lg:border-l lg:px-8'
                        : 'sm:pl-8 sm:border-t sm:border-l sm:border-[#1F3D2B]/16 lg:border-t-0 lg:pl-8'
                }`}
              >
                <span className="text-sm font-medium tracking-[0.18em] text-[#9A7640] tabular-nums">
                  {pillar.number}
                </span>

                <div className="mt-10 lg:mt-16">
                  <h3 className="font-serif text-3xl font-normal text-[#1F3D2B] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base md:text-lg font-normal leading-relaxed text-[#6B4A2F]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
