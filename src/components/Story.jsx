import { STORY_CONTENT } from '../data/content';
import FadeIn from './FadeIn';
import SafeImage from './SafeImage';

/**
 * Story / About section — calm two-column editorial split.
 */
export default function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="py-24 md:py-36 bg-[#FAF8F3]"
    >
      <div className="w-full px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photograph */}
          <FadeIn className="lg:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFEAE0]">
              <SafeImage
                src={STORY_CONTENT.image.src}
                alt={STORY_CONTENT.image.alt}
                fallbackLabel="Wayanad Harvest"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>

          {/* Editorial Copy */}
          <FadeIn delay={0.12} className="lg:col-span-7">
            <p className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] text-[#9A7640] mb-5">
              {STORY_CONTENT.label}
            </p>

            <h2
              id="story-heading"
              className="font-serif font-normal text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.1] text-[#1F3D2B] max-w-3xl"
            >
              {STORY_CONTENT.heading}
            </h2>

            <p className="mt-7 text-lg md:text-xl font-normal leading-[1.75] text-[#1F3D2B]/90 max-w-2xl">
              {STORY_CONTENT.body}
            </p>

            {/* Quiet Unboxed Origin Metadata */}
            <div className="mt-10 pt-7 border-t border-[#1F3D2B]/14 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm md:text-base tracking-[0.04em] text-[#6B4A2F]">
              {STORY_CONTENT.originNotes.map((note, idx) => (
                <span key={note} className="inline-flex items-center gap-3.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#B08D57]">
                      ·
                    </span>
                  )}
                  <span>{note}</span>
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
