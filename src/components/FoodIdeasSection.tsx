import { useState } from 'react';
import { Utensils } from 'lucide-react';
import {
  FOOD_IDEAS,
  FOOD_IDEA_FILTERS,
  type MealCategory,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

export function FoodIdeasSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [activeFilter, setActiveFilter] = useState<MealCategory>('All');

  const filteredIdeas =
    activeFilter === 'All'
      ? FOOD_IDEAS
      : FOOD_IDEAS.filter((idea) => idea.meal === activeFilter);

  const gridClass =
    filteredIdeas.length === 1
      ? 'grid-cols-1 max-w-md'
      : filteredIdeas.length === 2
        ? 'grid-cols-1 md:grid-cols-2 max-w-4xl'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="food-ideas" className="bg-[#F3EEE4] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9B4A28]">
              Everyday Indian food ideas
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#152922]">
              Familiar home meals across the day
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5D6B63] sm:text-base">
              General examples, not a personal diet plan. Every meal includes
              vegetarian choices.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Indian food ideas by meal"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E3DDD0] bg-[#FBF8F2] p-1.5"
          >
            {FOOD_IDEA_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                    isSelected
                      ? 'bg-[#1B4D3E] text-[#FBF8F2]'
                      : 'text-[#304039] hover:bg-[#EBF1EC]/70 hover:text-[#1B4D3E]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`mt-10 grid gap-6 ${gridClass}`}>
          {filteredIdeas.map((idea) => (
            <article
              key={idea.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#E3DDD0] bg-[#FBF8F2]"
            >
              {idea.image ? (
                <div className="aspect-[4/3] overflow-hidden bg-[#EBF1EC]">
                  <ResilientImage
                    src={idea.image}
                    alt={idea.imageAlt ?? idea.title}
                    fallbackLabel={idea.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={idea.placeholderLabel ?? `Image placeholder for ${idea.title}`}
                  className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 border-b border-dashed border-[#CFC8B8] bg-gradient-to-br from-[#F8F0DC] via-[#FBF8F2] to-[#F5EAE3] p-6 text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFEFB]/85 text-[#9B4A28]">
                    <Utensils className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold text-[#9B4A28]">
                    Image placeholder
                  </p>
                  <p className="font-display text-base font-medium text-[#152922]">
                    {idea.title}
                  </p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-[#5D6B63]">
                  <span className="font-semibold text-[#9B4A28]">
                    {idea.meal}
                  </span>
                  <span className="mx-2 text-[#DDA23B]" aria-hidden="true">
                    ·
                  </span>
                  <span>Vegetarian</span>
                </p>

                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#152922]">
                  {idea.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#304039] sm:text-[15px]">
                  {idea.description}
                </p>

                <p className="mt-auto border-t border-[#E3DDD0] pt-4 text-xs font-medium text-[#5D6B63]">
                  {idea.highlights}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
