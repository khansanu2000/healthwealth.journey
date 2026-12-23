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
    <section id="food-ideas" className="bg-[#F2EDE2] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9F491C]">
              Everyday Indian food ideas
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
              Familiar home meals across the day
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#526258] sm:text-base">
              General examples, not a personal diet plan. Every meal includes
              vegetarian choices.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Indian food ideas by meal"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E0D9CA] bg-[#FAF7F0] p-1.5"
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
                  className={`min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] ${
                    isSelected
                      ? 'bg-[#1F5C43] text-[#FAF7F0]'
                      : 'text-[#2A3830] hover:bg-[#E9F1E2]/70 hover:text-[#1F5C43]'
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
              className="flex flex-col overflow-hidden rounded-3xl border border-[#E0D9CA] bg-[#FAF7F0]"
            >
              {idea.image ? (
                <div className="aspect-[4/3] overflow-hidden bg-[#E9F1E2]">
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
                  className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 border-b border-dashed border-[#C9C2B2] bg-gradient-to-br from-[#FBF2DA] via-[#FAF7F0] to-[#F7E9E0] p-6 text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-[#9F491C]">
                    <Utensils className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold text-[#9F491C]">
                    Image placeholder
                  </p>
                  <p className="font-display text-base font-medium text-[#142D22]">
                    {idea.title}
                  </p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-[#526258]">
                  <span className="font-semibold text-[#9F491C]">
                    {idea.meal}
                  </span>
                  <span className="mx-2 text-[#E3A21A]" aria-hidden="true">
                    ·
                  </span>
                  <span>Vegetarian</span>
                </p>

                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#142D22]">
                  {idea.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#2A3830] sm:text-[15px]">
                  {idea.description}
                </p>

                <p className="mt-auto border-t border-[#E0D9CA] pt-4 text-xs font-medium text-[#526258]">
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
