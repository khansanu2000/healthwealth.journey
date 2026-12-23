import { useMemo, useState } from 'react';
import { MessageCircle, RotateCcw } from 'lucide-react';
import {
  THALI_GRAIN_OPTIONS,
  THALI_PRODUCE_OPTIONS,
  THALI_PROTEIN_OPTIONS,
  type ThaliOption,
} from '../data/content';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

type DietMode = 'veg' | 'non-veg';

export function BuildYourThali() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const [dietMode, setDietMode] = useState<DietMode>('veg');
  const [selectedProduce, setSelectedProduce] = useState<string[]>([
    'bhindi',
    'cucumber',
    'guava',
  ]);
  const [selectedProtein, setSelectedProtein] = useState<string[]>([
    'dal',
    'curd',
  ]);
  const [selectedGrains, setSelectedGrains] = useState<string[]>(['roti']);

  const vegProteins = useMemo(
    () => THALI_PROTEIN_OPTIONS.filter((item) => !item.nonVeg),
    []
  );
  const nonVegProteins = useMemo(
    () => THALI_PROTEIN_OPTIONS.filter((item) => item.nonVeg),
    []
  );

  const handleDietModeChange = (nextMode: DietMode) => {
    setDietMode(nextMode);
    if (nextMode === 'veg') {
      const nonVegIds = new Set(nonVegProteins.map((item) => item.id));
      setSelectedProtein((prev) => {
        const filtered = prev.filter((id) => !nonVegIds.has(id));
        return filtered.length > 0 ? filtered : ['dal'];
      });
    } else {
      // Pre-select one popular non-veg item when switching if none is picked yet
      const hasNonVeg = selectedProtein.some((id) =>
        nonVegProteins.some((item) => item.id === id)
      );
      if (!hasNonVeg) {
        setSelectedProtein((prev) =>
          prev.includes('grilled-chicken') ? prev : [...prev, 'grilled-chicken']
        );
      }
    }
  };

  const toggleItem = (
    id: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setDietMode('veg');
    setSelectedProduce(['bhindi', 'cucumber', 'guava']);
    setSelectedProtein(['dal', 'curd']);
    setSelectedGrains(['roti']);
  };

  const activeProduceItems: ThaliOption[] = THALI_PRODUCE_OPTIONS.filter((item) =>
    selectedProduce.includes(item.id)
  );

  const availableProteins =
    dietMode === 'veg' ? vegProteins : [...vegProteins, ...nonVegProteins];

  const activeProteinItems: ThaliOption[] = availableProteins.filter((item) =>
    selectedProtein.includes(item.id)
  );

  const activeGrainItems: ThaliOption[] = THALI_GRAIN_OPTIONS.filter((item) =>
    selectedGrains.includes(item.id)
  );

  const allSelectedItems = [
    ...activeProduceItems,
    ...activeProteinItems,
    ...activeGrainItems,
  ];

  const totals = allSelectedItems.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein: acc.protein + item.protein,
      carbs: acc.carbs + item.carbs,
      fat: acc.fat + item.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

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

  const produceLabels = activeProduceItems.map((item) => item.label);
  const proteinLabels = activeProteinItems.map((item) => item.label);
  const grainLabels = activeGrainItems.map((item) => item.label);

  const thaliSummaryMessage = [
    `Hi ${SITE_CONFIG.practitionerName}, I built a sample ${dietMode === 'veg' ? 'vegetarian' : 'non-vegetarian'} Indian thali on ${SITE_CONFIG.brandName}:`,
    `Half (veg, salad & fruit): ${produceLabels.length > 0 ? produceLabels.join(', ') : 'Not selected yet'}`,
    `Quarter (protein): ${proteinLabels.length > 0 ? proteinLabels.join(', ') : 'Not selected yet'}`,
    `Quarter (grains & millets): ${grainLabels.length > 0 ? grainLabels.join(', ') : 'Not selected yet'}`,
    '',
    `Estimated plate total: ~${Math.round(totals.calories)} kcal (Protein ~${Math.round(totals.protein)}g · Carbs ~${Math.round(totals.carbs)}g · Fat ~${Math.round(totals.fat)}g)`,
    'I would love your guidance on balancing my everyday meals.',
  ].join('\n');

  const whatsAppUrl = buildWhatsAppUrl(thaliSummaryMessage);

  return (
    <section id="thali" className="bg-[#FBF8F2] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9B4A28]">
              Interactive guide
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#152922]">
              Build Your Thali
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#304039]">
              Switch between Vegetarian and Non-veg menus, tap your preferred
              items, and see an approximate calorie and macro estimate for your
              plate. General example only—not a personal diet plan.
            </p>
          </div>

          <div
            role="group"
            aria-label="Dietary preference"
            className="inline-flex w-fit rounded-xl border border-[#E3DDD0] bg-[#F3EEE4] p-1"
          >
            <button
              type="button"
              aria-pressed={dietMode === 'veg'}
              onClick={() => handleDietModeChange('veg')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                dietMode === 'veg'
                  ? 'bg-[#1B4D3E] text-[#FBF8F2]'
                  : 'text-[#304039] hover:text-[#152922]'
              }`}
            >
              Vegetarian
            </button>
            <button
              type="button"
              aria-pressed={dietMode === 'non-veg'}
              onClick={() => handleDietModeChange('non-veg')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                dietMode === 'non-veg'
                  ? 'bg-[#9B4A28] text-[#FBF8F2]'
                  : 'text-[#304039] hover:text-[#152922]'
              }`}
            >
              Non-veg
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Thali Visual + Live Calorie Summary */}
          <div className="flex flex-col items-center lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[360px] rounded-full border-[10px] border-[#D8D0C0] bg-[#FBF8F2] p-2.5 shadow-sm">
              <div className="grid h-full w-full grid-rows-2 gap-2 overflow-hidden rounded-full border border-[#E3DDD0]">
                {/* Half: Vegetables, Salad & Fruit */}
                <div className="flex flex-col items-center justify-center bg-[#EBF1EC] px-6 pb-2 pt-5 text-center">
                  <span className="text-xs font-semibold text-[#1B4D3E]">
                    Half · Veg, salad &amp; fruit
                  </span>
                  <p className="mt-1.5 max-w-[230px] font-display text-sm font-semibold leading-snug text-[#152922] sm:text-base">
                    {produceLabels.length > 0
                      ? produceLabels.join(', ')
                      : 'Choose items'}
                  </p>
                </div>

                {/* Bottom Half Split into Two Quarters */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Quarter: Protein */}
                  <div className="flex flex-col items-center justify-center bg-[#F8F0DC] pb-6 pl-5 pr-2 pt-2 text-center">
                    <span className="text-[11px] font-semibold text-[#765214] sm:text-xs">
                      Quarter · Protein
                    </span>
                    <p className="mt-1 font-display text-xs font-semibold leading-snug text-[#152922] sm:text-sm">
                      {proteinLabels.length > 0
                        ? proteinLabels.join(', ')
                        : 'Pick protein'}
                    </p>
                  </div>

                  {/* Quarter: Grains & Millets */}
                  <div className="flex flex-col items-center justify-center bg-[#F5EAE3] pb-6 pl-2 pr-5 pt-2 text-center">
                    <span className="text-[11px] font-semibold text-[#9B4A28] sm:text-xs">
                      Quarter · Grains
                    </span>
                    <p className="mt-1 font-display text-xs font-semibold leading-snug text-[#152922] sm:text-sm">
                      {grainLabels.length > 0
                        ? grainLabels.join(', ')
                        : 'Pick grain'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Calorie & Macro Readout */}
            <div
              aria-live="polite"
              className="mt-6 w-full max-w-[380px] rounded-3xl border border-[#E3DDD0] bg-[#FFFEFB] p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#9B4A28]">
                    Estimated plate calories
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-semibold tabular-nums text-[#152922]">
                      ~{Math.round(totals.calories).toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm font-medium text-[#5D6B63]">
                      kcal
                    </span>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#5D6B63] tabular-nums">
                  {allSelectedItems.length}{' '}
                  {allSelectedItems.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-[#F3EEE4]">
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

              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#EBF1EC] px-2 py-2">
                  <p className="text-[11px] font-medium text-[#1B4D3E]">
                    Protein
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-[#152922]">
                    {Math.round(totals.protein)} g
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8F0DC] px-2 py-2">
                  <p className="text-[11px] font-medium text-[#765214]">
                    Carbs
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-[#152922]">
                    {Math.round(totals.carbs)} g
                  </p>
                </div>
                <div className="rounded-xl bg-[#F5EAE3] px-2 py-2">
                  <p className="text-[11px] font-medium text-[#9B4A28]">Fat</p>
                  <p className="text-sm font-semibold tabular-nums text-[#152922]">
                    {Math.round(totals.fat)} g
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-[#5D6B63]">
                Approximate values for typical home-cooked servings. Varies by
                oil, ghee, and portion size.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#DDA23B] px-4 py-2.5 text-sm font-semibold text-[#152922] transition-colors hover:bg-[#CA902C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Discuss this plate</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E3DDD0] bg-[#FBF8F2] px-3.5 py-2.5 text-sm font-medium text-[#5D6B63] transition-colors hover:border-[#1B4D3E] hover:text-[#1B4D3E] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Selection Controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* Half: Produce */}
            <div className="rounded-3xl border border-[#E3DDD0] bg-[#FFFEFB] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#152922] sm:text-xl">
                  Half: Vegetables, salad &amp; fruit
                </h3>
                <span className="text-xs font-medium text-[#1B4D3E]">
                  50% of plate
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {THALI_PRODUCE_OPTIONS.map((item) => {
                  const active = selectedProduce.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleItem(item.id, setSelectedProduce)}
                      className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                        active
                          ? 'border-[#1B4D3E] bg-[#1B4D3E] text-[#FBF8F2]'
                          : 'border-[#E3DDD0] bg-[#FBF8F2] text-[#304039] hover:border-[#1B4D3E]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-xs tabular-nums ${
                          active ? 'text-[#EBF1EC]/85' : 'text-[#5D6B63]'
                        }`}
                      >
                        · {item.calories} kcal
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quarter: Protein (Veg + optional Non-veg submenu) */}
            <div className="rounded-3xl border border-[#E3DDD0] bg-[#FFFEFB] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#152922] sm:text-xl">
                  Quarter: Protein
                </h3>
                <span className="text-xs font-medium text-[#765214]">
                  25% of plate ·{' '}
                  {dietMode === 'veg' ? 'Vegetarian' : 'Veg + Non-veg'}
                </span>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-[#5D6B63]">
                  Vegetarian options
                </p>
                <div className="flex flex-wrap gap-2">
                  {vegProteins.map((item) => {
                    const active = selectedProtein.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleItem(item.id, setSelectedProtein)}
                        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                          active
                            ? 'border-[#DDA23B] bg-[#DDA23B] text-[#152922]'
                            : 'border-[#E3DDD0] bg-[#FBF8F2] text-[#304039] hover:border-[#DDA23B]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`text-xs tabular-nums ${
                            active ? 'text-[#152922]/75' : 'text-[#5D6B63]'
                          }`}
                        >
                          · {item.calories} kcal
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {dietMode === 'non-veg' && (
                <div className="mt-5 border-t border-[#E3DDD0] pt-4">
                  <p className="mb-2 text-xs font-semibold text-[#9B4A28]">
                    Non-veg menu
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {nonVegProteins.map((item) => {
                      const active = selectedProtein.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleItem(item.id, setSelectedProtein)}
                          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                            active
                              ? 'border-[#9B4A28] bg-[#9B4A28] text-[#FBF8F2]'
                              : 'border-[#E3DDD0] bg-[#F5EAE3]/55 text-[#304039] hover:border-[#9B4A28]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span
                            className={`text-xs tabular-nums ${
                              active ? 'text-[#FBF8F2]/85' : 'text-[#5D6B63]'
                            }`}
                          >
                            · {item.calories} kcal
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Quarter: Grains & Millets */}
            <div className="rounded-3xl border border-[#E3DDD0] bg-[#FFFEFB] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#152922] sm:text-xl">
                  Quarter: Grains &amp; millets
                </h3>
                <span className="text-xs font-medium text-[#9B4A28]">
                  25% of plate
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {THALI_GRAIN_OPTIONS.map((item) => {
                  const active = selectedGrains.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleItem(item.id, setSelectedGrains)}
                      className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                        active
                          ? 'border-[#9B4A28] bg-[#9B4A28] text-[#FBF8F2]'
                          : 'border-[#E3DDD0] bg-[#FBF8F2] text-[#304039] hover:border-[#B95E38]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-xs tabular-nums ${
                          active ? 'text-[#FBF8F2]/85' : 'text-[#5D6B63]'
                        }`}
                      >
                        · {item.calories} kcal
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
