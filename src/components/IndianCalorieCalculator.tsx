import { useMemo, useState } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Search,
  UtensilsCrossed,
} from 'lucide-react';
import {
  INDIAN_CALORIE_ITEMS,
  INDIAN_FOOD_CATEGORIES,
  type IndianFoodCategory,
} from '../data/indianFoods';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

const DEFAULT_QUANTITIES: Record<string, number> = {
  roti: 2,
  'dal-tadka': 1,
  bhindi: 1,
  curd: 1,
  kachumber: 1,
};

export function IndianCalorieCalculator() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [category, setCategory] = useState<IndianFoodCategory>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [quantities, setQuantities] =
    useState<Record<string, number>>(DEFAULT_QUANTITIES);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return INDIAN_CALORIE_ITEMS.filter((item) => {
      if (vegOnly && !item.veg) {
        return false;
      }
      if (category !== 'All' && item.category !== category) {
        return false;
      }
      if (
        normalizedQuery &&
        !item.name.toLowerCase().includes(normalizedQuery) &&
        !item.category.toLowerCase().includes(normalizedQuery) &&
        !item.unit.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query, vegOnly]);

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => {
      const nextValue = Math.max(0, Math.min(20, (prev[id] ?? 0) + delta));
      if (nextValue === 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextValue };
    });
  };

  const handleClear = () => {
    setQuantities({});
  };

  const handleLoadSampleLunch = () => {
    setQuantities(DEFAULT_QUANTITIES);
  };

  const selectedEntries = useMemo(
    () =>
      INDIAN_CALORIE_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map(
        (item) => ({
          item,
          qty: quantities[item.id],
        })
      ),
    [quantities]
  );

  const totals = useMemo(() => {
    return selectedEntries.reduce(
      (acc, { item, qty }) => ({
        calories: acc.calories + item.calories * qty,
        protein: acc.protein + item.protein * qty,
        carbs: acc.carbs + item.carbs * qty,
        fat: acc.fat + item.fat * qty,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [selectedEntries]);

  const totalMacroCalories =
    totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
  const proteinPct =
    totalMacroCalories > 0
      ? Math.round(((totals.protein * 4) / totalMacroCalories) * 100)
      : 0;
  const carbsPct =
    totalMacroCalories > 0
      ? Math.round(((totals.carbs * 4) / totalMacroCalories) * 100)
      : 0;
  const fatPct =
    totalMacroCalories > 0 ? Math.max(0, 100 - proteinPct - carbsPct) : 0;

  const discussMessage =
    selectedEntries.length > 0
      ? [
          `Hi ${SITE_CONFIG.practitionerName}, I used the Indian Calorie Estimator on ${SITE_CONFIG.brandName}:`,
          ...selectedEntries.map(
            ({ item, qty }) =>
              `• ${item.name} × ${qty} (${Math.round(item.calories * qty)} kcal)`
          ),
          '',
          `Estimated total: ~${Math.round(totals.calories)} kcal (Protein ~${Math.round(totals.protein)}g · Carbs ~${Math.round(totals.carbs)}g · Fat ~${Math.round(totals.fat)}g)`,
          'I would love guidance on balancing my meals.',
        ].join('\n')
      : `Hi ${SITE_CONFIG.practitionerName}, I'd like guidance on balancing my everyday Indian meals.`;

  const whatsAppUrl = buildWhatsAppUrl(discussMessage);

  return (
    <section
      id="calorie-calculator"
      className="bg-[#F3EEE4] py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#9B4A28]">
            <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Indian food estimator</span>
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#152922]">
            Indian Calorie Calculator
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#304039] sm:text-base">
            Add home-style Indian foods using everyday portions (roti, katori,
            bowl, glass) to see a rough estimate. General awareness only—not a
            personal diet plan or calorie target.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Food Selector Column */}
          <div className="rounded-3xl border border-[#E3DDD0] bg-[#FBF8F2] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B63]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search roti, dal, poha, paneer, egg..."
                  aria-label="Search Indian foods"
                  className="min-h-[44px] w-full rounded-xl border border-[#CFC8B8] bg-[#FFFEFB] pl-10 pr-4 text-sm text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                />
              </div>

              <button
                type="button"
                aria-pressed={vegOnly}
                onClick={() => setVegOnly((prev) => !prev)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                  vegOnly
                    ? 'border-[#1B4D3E] bg-[#1B4D3E] text-[#FBF8F2]'
                    : 'border-[#CFC8B8] bg-[#FFFEFB] text-[#304039] hover:border-[#1B4D3E]'
                }`}
              >
                {vegOnly ? 'Showing veg only' : 'Veg only'}
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Indian food categories"
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {INDIAN_FOOD_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] sm:text-sm ${
                      active
                        ? 'bg-[#DDA23B] text-[#152922]'
                        : 'bg-[#F3EEE4] text-[#304039] hover:bg-[#EBF1EC]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 max-h-[420px] divide-y divide-[#E3DDD0] overflow-y-auto rounded-2xl border border-[#E3DDD0] bg-[#FFFEFB] pr-1">
              {filteredItems.length === 0 ? (
                <p className="p-6 text-center text-sm text-[#5D6B63]">
                  No foods matched &ldquo;{query}&rdquo;. Try searching for dal,
                  roti, curd, or bhindi.
                </p>
              ) : (
                filteredItems.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                        qty > 0 ? 'bg-[#EBF1EC]/45' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#152922]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5D6B63] tabular-nums">
                          {item.unit}
                          <span className="mx-1.5 text-[#B95E38]" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-medium text-[#1B4D3E]">
                            ~{item.calories} kcal
                          </span>
                          {!item.veg && (
                            <>
                              <span className="mx-1.5 text-[#B95E38]" aria-hidden="true">
                                ·
                              </span>
                              <span className="font-medium text-[#9B4A28]">
                                Non-veg
                              </span>
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={qty === 0}
                          aria-label={`Remove one serving of ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E3DDD0] bg-[#FFFEFB] text-[#152922] transition-colors hover:border-[#1B4D3E] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span
                          className="w-7 text-center text-sm font-semibold tabular-nums text-[#152922]"
                          aria-label={`${qty} servings`}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Add one serving of ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B4D3E] text-[#FBF8F2] transition-colors hover:bg-[#13362B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Live Summary Column */}
          <div className="rounded-3xl border border-[#E3DDD0] bg-[#FFFEFB] p-6 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#9B4A28]">
                  Your plate estimate
                </p>
                <div className="mt-1 flex items-baseline gap-2" aria-live="polite">
                  <span className="font-display text-4xl font-semibold tabular-nums text-[#152922] sm:text-5xl">
                    {Math.round(totals.calories).toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm font-medium text-[#5D6B63]">
                    kcal
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {selectedEntries.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E3DDD0] px-3 py-1.5 text-xs font-semibold text-[#5D6B63] transition-colors hover:border-[#9B4A28] hover:text-[#9B4A28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleLoadSampleLunch}
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E3DDD0] px-3 py-1.5 text-xs font-semibold text-[#1B4D3E] transition-colors hover:border-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    Sample lunch
                  </button>
                )}
              </div>
            </div>

            {/* Macro Breakdown */}
            <div className="mt-5">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#F3EEE4]">
                {totalMacroCalories > 0 && (
                  <>
                    <div
                      className="h-full bg-[#1B4D3E] transition-all duration-300"
                      style={{ width: `${proteinPct}%` }}
                    />
                    <div
                      className="h-full bg-[#DDA23B] transition-all duration-300"
                      style={{ width: `${carbsPct}%` }}
                    />
                    <div
                      className="h-full bg-[#B95E38] transition-all duration-300"
                      style={{ width: `${fatPct}%` }}
                    />
                  </>
                )}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#EBF1EC]/75 px-2 py-2.5">
                  <p className="text-[11px] font-medium text-[#1B4D3E]">
                    Protein
                  </p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-[#152922]">
                    {Math.round(totals.protein)} g
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8F0DC]/85 px-2 py-2.5">
                  <p className="text-[11px] font-medium text-[#765214]">
                    Carbs
                  </p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-[#152922]">
                    {Math.round(totals.carbs)} g
                  </p>
                </div>
                <div className="rounded-xl bg-[#F5EAE3]/85 px-2 py-2.5">
                  <p className="text-[11px] font-medium text-[#9B4A28]">Fat</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-[#152922]">
                    {Math.round(totals.fat)} g
                  </p>
                </div>
              </div>
            </div>

            {/* Selected Items List */}
            <div className="mt-5 border-t border-[#E3DDD0] pt-4">
              {selectedEntries.length === 0 ? (
                <p className="py-4 text-sm text-[#5D6B63]">
                  Tap the + button beside any food to estimate your meal.
                </p>
              ) : (
                <ul className="max-h-[210px] divide-y divide-[#E3DDD0]/75 overflow-y-auto pr-1 text-sm">
                  {selectedEntries.map(({ item, qty }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <span className="truncate text-[#304039]">
                        {item.name}{' '}
                        <span className="text-xs font-medium text-[#5D6B63] tabular-nums">
                          × {qty}
                        </span>
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums text-[#152922]">
                        {Math.round(item.calories * qty)} kcal
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#5D6B63]">
              Approximate values for home-cooked portions—actual energy depends
              on oil, ghee, and recipe. Not a personal diet plan or calorie
              target.
            </p>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#DDA23B] px-5 py-3 text-sm font-semibold text-[#152922] transition-colors duration-150 hover:bg-[#CA902C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp · {SITE_CONFIG.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
