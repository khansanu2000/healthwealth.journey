import { ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function ProcessSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="how-it-works" className="bg-[#1F5C43] py-16 text-[#FAF7F0] sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E9F1E2]">How it works</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#FAF7F0]">
            Four simple steps to get started
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative flex flex-col rounded-2xl bg-[#15402E]/65 p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-semibold tabular-nums text-[#E3A21A]">
                  {step.number}
                </span>
                {index < PROCESS_STEPS.length - 1 && (
                  <ChevronRight
                    className="hidden h-5 w-5 text-[#E3A21A]/75 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-[#FAF7F0]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#E9F1E2]/90 sm:text-[15px]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
