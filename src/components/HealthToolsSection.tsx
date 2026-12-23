import { useReveal } from '../hooks/useReveal';
import { BmiCalculator } from './BmiCalculator';
import { WaterCalculator } from './WaterCalculator';

export function HealthToolsSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="calculator" className="bg-[#E9F1E2] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1F5C43]">
            Simple self-check tools
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
            Daily water guide &amp; BMI calculator
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#2A3830] sm:text-base">
            Quick, private estimates for healthy adults—nothing entered here is
            saved or sent until you choose to open WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <WaterCalculator />
          <BmiCalculator />
        </div>
      </div>
    </section>
  );
}
