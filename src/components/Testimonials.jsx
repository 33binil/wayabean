import { TESTIMONIALS_CONTENT } from '../data/content';
import FadeIn from './FadeIn';

/**
 * Minimal editorial Testimonials grid.
 * Easily editable in src/data/content.js.
 */
export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-24 md:py-36 bg-[#FAF8F3] border-t border-[#1F3D2B]/10"
    >
      <div className="w-full px-4">
        <FadeIn className="mb-14 md:mb-18">
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] text-[#9A7640] mb-4">
            {TESTIMONIALS_CONTENT.label}
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif font-normal text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] text-[#1F3D2B]"
          >
            {TESTIMONIALS_CONTENT.heading}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {TESTIMONIALS_CONTENT.items.map((review, index) => (
            <FadeIn key={review.id} delay={index * 0.08}>
              <figure className="h-full flex flex-col justify-between pt-8 border-t border-[#1F3D2B]/18">
                <blockquote className="font-serif italic text-2xl md:text-[1.6rem] leading-[1.55] text-[#1F3D2B]">
                  “{review.quote}”
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-2.5 text-sm md:text-base tracking-[0.04em] text-[#6B4A2F]">
                  <span className="font-medium text-[#1F3D2B]">{review.name}</span>
                  <span aria-hidden="true" className="text-[#9A7640]">
                    ·
                  </span>
                  <span>{review.city}</span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
