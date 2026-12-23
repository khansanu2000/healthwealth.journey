import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  onSelectGoal: (goal: string) => void;
}

export function ServicesSection({ onSelectGoal }: ServicesSectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-[#FBF8F2] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9B4A28]">Services</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#152922]">
              Support shaped around your goal and daily life
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5D6B63] sm:text-base">
            Start with one clear focus. Every plan adjusts as your routine,
            travel, or training changes.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isFeatured = Boolean(service.featured);
            return (
              <article
                key={service.number}
                className={`flex flex-col justify-between rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7 ${
                  isFeatured
                    ? 'bg-[#1B4D3E] text-[#FBF8F2] md:col-span-2 lg:col-span-2'
                    : 'border border-[#E3DDD0] bg-[#FFFEFB] text-[#304039]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span
                      className={`font-display text-lg font-semibold tabular-nums ${
                        isFeatured ? 'text-[#DDA23B]' : 'text-[#B95E38]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isFeatured ? 'text-[#EBF1EC]' : 'text-[#5D6B63]'
                      }`}
                    >
                      {service.focus}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-2xl font-semibold leading-snug ${
                      isFeatured ? 'text-[#FBF8F2] sm:text-[1.75rem]' : 'text-[#152922]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 max-w-xl text-base leading-relaxed ${
                      isFeatured ? 'text-[#F3EEE4]' : 'text-[#304039]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectGoal(service.title)}
                    className={`inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isFeatured
                        ? 'text-[#DDA23B] focus-visible:outline-[#DDA23B]'
                        : 'text-[#1B4D3E] focus-visible:outline-[#1B4D3E]'
                    }`}
                  >
                    <span>Enquire about this goal</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
