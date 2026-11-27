import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { getWhatsAppUrl } from '../data/content';

/**
 * Single product row inside the category slide-over drawer.
 * Lets the customer select a pack weight and directly launch a prefilled WhatsApp order.
 */
function ProductItemRow({ item }) {
  const [selectedWeightIndex, setSelectedWeightIndex] = useState(0);
  const currentOption = item.weights[selectedWeightIndex] || item.weights[0];

  const orderMessage = `Hi, I would like to order ${item.name} (${currentOption.label}) from Waya Bean.`;
  const whatsappUrl = getWhatsAppUrl(orderMessage);

  return (
    <div className="py-7 first:pt-2">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-serif text-2xl md:text-[1.7rem] font-normal text-[#1F3D2B] leading-snug">
            {item.name}
          </h4>
          <p className="mt-2 text-base font-normal leading-relaxed text-[#6B4A2F]">
            {item.note}
          </p>
        </div>
        <p className="font-sans text-lg md:text-xl font-medium text-[#1F3D2B] tabular-nums whitespace-nowrap shrink-0 pt-0.5">
          ₹{currentOption.price}
        </p>
      </div>

      {/* Weight Selector & WhatsApp Order Action */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label={`Pack size options for ${item.name}`}
          className="flex flex-wrap items-center gap-2"
        >
          {item.weights.map((option, idx) => {
            const isSelected = idx === selectedWeightIndex;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => setSelectedWeightIndex(idx)}
                aria-pressed={isSelected}
                className={`px-3.5 py-2 text-sm tracking-[0.03em] border transition-colors duration-150 tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1F3D2B] text-[#FAF8F3] border-[#1F3D2B]'
                    : 'bg-transparent text-[#1F3D2B] border-[#1F3D2B]/25 hover:border-[#1F3D2B]/65'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm uppercase tracking-[0.08em] border border-[#1F3D2B] text-[#1F3D2B] hover:bg-[#1F3D2B] hover:text-[#FAF8F3] transition-colors duration-200 whitespace-nowrap shrink-0"
        >
          <span>Order on WhatsApp</span>
          <ArrowUpRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/**
 * Slide-over panel displaying all items within a selected product category.
 */
export default function ProductDrawer({ category, onClose }) {
  useEffect(() => {
    if (!category) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [category, onClose]);

  return (
    <AnimatePresence>
      {category && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-category-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#152A1D]/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl bg-[#FAF8F3] text-[#1F3D2B] h-full flex flex-col border-l border-[#1F3D2B]/14"
          >
            {/* Sticky Drawer Header */}
            <div className="px-5 md:px-7 py-6 border-b border-[#1F3D2B]/14 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9A7640] mb-1.5">
                  Waya Bean Collection
                </p>
                <h3
                  id="drawer-category-title"
                  className="font-serif text-4xl font-normal text-[#1F3D2B]"
                >
                  {category.name}
                </h3>
                <p className="mt-2 text-base font-normal text-[#6B4A2F] leading-relaxed">
                  {category.description}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product list"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 -mt-1 text-[#1F3D2B]/80 hover:text-[#1F3D2B] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Item List */}
            <div className="flex-1 overflow-y-auto px-5 md:px-7 py-4 divide-y divide-[#1F3D2B]/12">
              {category.items.map((item) => (
                <ProductItemRow key={item.id} item={item} />
              ))}
            </div>

            {/* Subtle Footer Note */}
            <div className="px-5 md:px-7 py-4 border-t border-[#1F3D2B]/14 bg-[#F5F1E8] flex items-center justify-between text-sm text-[#6B4A2F]">
              <span>Packed fresh in Wayanad on order</span>
              <span>Pan-India delivery</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
