import { DAILY_HABITS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function HabitsSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="habits" className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-sm font-medium text-[#9F491C]">
                Five daily habits
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
                Small anchors that carry the biggest weight
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526258]">
                Before chasing complex supplements or strict rules, mastering
                these five everyday basics creates a calm, reliable foundation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E0D9CA] border-y border-[#E0D9CA]">
              {DAILY_HABITS.map((habit) => (
                <article
                  key={habit.number}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <div className="sm:col-span-1">
                    <span className="font-display text-xl font-semibold tabular-nums text-[#C4622D]">
                      {habit.number}
                    </span>
                  </div>
                  <div className="sm:col-span-11">
                    <h3 className="font-display text-xl font-semibold text-[#142D22] sm:text-2xl">
                      {habit.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#2A3830]">
                      {habit.detail}
                    </p>
                    <p className="mt-2.5 text-sm text-[#526258]">
                      <span className="font-semibold text-[#1F5C43]">
                        Try today:
                      </span>{' '}
                      {habit.practicalExample}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
