import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F2EDE2] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#9F491C]">
              Common questions
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
              Before you send a message
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526258]">
              Have something specific in mind? Feel free to ask directly on
              WhatsApp or Instagram.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#D7CFC0] rounded-3xl bg-[#FAF7F0] px-6 sm:px-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-5 sm:py-6">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-button-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left font-display text-lg font-semibold leading-snug text-[#142D22] transition-colors hover:text-[#1F5C43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5C43] sm:text-xl"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#1F5C43] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-button-${item.id}`}
                        className="pt-3 pr-6 text-base leading-relaxed text-[#2A3830]"
                      >
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
