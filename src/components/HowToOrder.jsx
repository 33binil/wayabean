import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { HOW_TO_ORDER_CONTENT } from '../data/content';
import FadeIn from './FadeIn';

/**
 * How to Order — three simple steps in a row with a quiet India-wide delivery line.
 */
export default function HowToOrder() {
  return (
    <section
      id="how-to-order"
      aria-labelledby="how-to-order-heading"
      className="py-24 md:py-36 bg-[#FAF8F3]"
    >
      <div className="w-full px-4">
        <FadeIn className="mb-14 md:mb-18 max-w-2xl">
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] text-[#9A7640] mb-4">
            {HOW_TO_ORDER_CONTENT.label}
          </p>
          <h2
            id="how-to-order-heading"
            className="font-serif font-normal text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] text-[#1F3D2B]"
          >
            {HOW_TO_ORDER_CONTENT.heading}
          </h2>
        </FadeIn>

        {/* Three Steps in a Row */}
        <FadeIn delay={0.1}>
          <ol className="flex flex-col md:flex-row md:items-start justify-between gap-10 md:gap-8 pb-14 border-b border-[#1F3D2B]/16">
            {HOW_TO_ORDER_CONTENT.steps.map((step, index) => (
              <Fragment key={step.number}>
                <li className="flex-1">
                  <span className="text-sm font-medium tracking-[0.18em] text-[#9A7640] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl md:text-[2rem] font-normal text-[#1F3D2B] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base md:text-lg font-normal leading-relaxed text-[#6B4A2F] max-w-md">
                    {step.description}
                  </p>
                </li>

                {index < HOW_TO_ORDER_CONTENT.steps.length - 1 && (
                  <li
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center pt-12 px-2 text-[#9A7640] shrink-0"
                  >
                    <ArrowRight className="w-6 h-6 stroke-[1.4]" />
                  </li>
                )}
              </Fragment>
            ))}
          </ol>

          <p className="mt-8 text-sm md:text-base font-medium uppercase tracking-[0.2em] text-[#6B4A2F] text-center">
            {HOW_TO_ORDER_CONTENT.deliveryNote}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
