import { NUTRITION_TIPS } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

export function NutritionTipsSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="tips" className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#9F491C]">Nutrition tips</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
            Simple Indian food ideas for your next meal
          </h2>
          <p className="mt-2 text-sm text-[#526258]">
            General nutrition information—not a personal diet plan or medical advice.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {NUTRITION_TIPS.map((tip) => (
            <article
              key={tip.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#E0D9CA] bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F2EDE2]">
                <ResilientImage
                  src={tip.image}
                  alt={tip.imageAlt}
                  fallbackLabel={tip.category}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold text-[#9F491C]">
                  {tip.category}
                </p>

                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#142D22]">
                  {tip.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#2A3830] sm:text-[15px]">
                  {tip.summary}
                </p>

                {tip.skinHighlights && (
                  <dl className="mt-4 divide-y divide-[#E0D9CA]/80 rounded-2xl bg-[#FBF2DA]/55 px-4 py-1 text-sm">
                    {tip.skinHighlights.map((item) => (
                      <div
                        key={item.foods}
                        className="flex items-baseline justify-between gap-3 py-2.5"
                      >
                        <dt className="font-medium text-[#142D22]">
                          {item.foods}
                        </dt>
                        <dd className="text-xs font-semibold text-[#9F491C] whitespace-nowrap">
                          {item.nutrient}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <p className="mt-auto border-t border-[#E0D9CA] pt-4 text-sm leading-relaxed text-[#526258]">
                  <span className="font-semibold text-[#142D22]">
                    Simple step:
                  </span>{' '}
                  {tip.actionPoint}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
