import { useMemo, useState } from 'react';
import { MessageCircle, RotateCcw } from 'lucide-react';
import {
  THALI_GRAIN_OPTIONS,
  THALI_PRODUCE_OPTIONS,
  THALI_PROTEIN_OPTIONS,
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

  const availableProteins = useMemo(
    () =>
      dietMode === 'veg'
        ? THALI_PROTEIN_OPTIONS.filter((item) => !item.nonVeg)
        : THALI_PROTEIN_OPTIONS,
    [dietMode]
  );

  const handleDietModeChange = (nextMode: DietMode) => {
    setDietMode(nextMode);
    if (nextMode === 'veg') {
      const nonVegIds = new Set(
        THALI_PROTEIN_OPTIONS.filter((item) => item.nonVeg).map((item) => item.id)
      );
      setSelectedProtein((prev) => {
        const filtered = prev.filter((id) => !nonVegIds.has(id));
        return filtered.length > 0 ? filtered : ['dal'];
      });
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

  const produceLabels = THALI_PRODUCE_OPTIONS.filter((item) =>
    selectedProduce.includes(item.id)
  ).map((item) => item.label);

  const proteinLabels = availableProteins
    .filter((item) => selectedProtein.includes(item.id))
    .map((item) => item.label);

  const grainLabels = THALI_GRAIN_OPTIONS.filter((item) =>
    selectedGrains.includes(item.id)
  ).map((item) => item.label);

  const thaliSummaryMessage = [
    `Hi ${SITE_CONFIG.practitionerName}, I built a sample ${dietMode === 'veg' ? 'vegetarian' : 'non-vegetarian'} Indian thali on ${SITE_CONFIG.brandName}:`,
    `Half (veg, salad & fruit): ${produceLabels.length > 0 ? produceLabels.join(', ') : 'Not selected yet'}`,
    `Quarter (protein): ${proteinLabels.length > 0 ? proteinLabels.join(', ') : 'Not selected yet'}`,
    `Quarter (grains & millets): ${grainLabels.length > 0 ? grainLabels.join(', ') : 'Not selected yet'}`,
    '',
    'I would love your guidance on balancing my everyday meals.',
  ].join('\n');

  const whatsAppUrl = buildWhatsAppUrl(thaliSummaryMessage);

  return (
    <section id="thali" className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9F491C]">
              Interactive guide
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
              Build Your Thali
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2A3830]">
              Tap ingredients below to picture a simple, balanced Indian plate.
              General example only—not a personal diet plan.
            </p>
          </div>

          <div
            role="group"
            aria-label="Dietary preference"
            className="inline-flex w-fit rounded-xl border border-[#E0D9CA] bg-[#F2EDE2] p-1"
          >
            <button
              type="button"
              aria-pressed={dietMode === 'veg'}
              onClick={() => handleDietModeChange('veg')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] ${
                dietMode === 'veg'
                  ? 'bg-[#1F5C43] text-[#FAF7F0]'
                  : 'text-[#2A3830] hover:text-[#142D22]'
              }`}
            >
              Vegetarian
            </button>
            <button
              type="button"
              aria-pressed={dietMode === 'non-veg'}
              onClick={() => handleDietModeChange('non-veg')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] ${
                dietMode === 'non-veg'
                  ? 'bg-[#9F491C] text-[#FAF7F0]'
                  : 'text-[#2A3830] hover:text-[#142D22]'
              }`}
            >
              Non-veg
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Thali Visual */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[380px] rounded-full border-[10px] border-[#D8D0C0] bg-[#FAF7F0] p-2.5 shadow-sm">
              <div className="grid h-full w-full grid-rows-2 gap-2 overflow-hidden rounded-full border border-[#E0D9CA]">
                {/* Half: Vegetables, Salad & Fruit */}
                <div className="flex flex-col items-center justify-center bg-[#E9F1E2] px-6 pb-2 pt-5 text-center">
                  <span className="text-xs font-semibold text-[#1F5C43]">
                    Half · Veg, salad &amp; fruit
                  </span>
                  <p className="mt-1.5 max-w-[230px] font-display text-sm font-semibold leading-snug text-[#142D22] sm:text-base">
                    {produceLabels.length > 0
                      ? produceLabels.join(', ')
                      : 'Choose items'}
                  </p>
                </div>

                {/* Bottom Half Split into Two Quarters */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Quarter: Protein */}
                  <div className="flex flex-col items-center justify-center bg-[#FBF2DA] pb-6 pl-5 pr-2 pt-2 text-center">
                    <span className="text-[11px] font-semibold text-[#7A5608] sm:text-xs">
                      Quarter · Protein
                    </span>
                    <p className="mt-1 font-display text-xs font-semibold leading-snug text-[#142D22] sm:text-sm">
                      {proteinLabels.length > 0
                        ? proteinLabels.join(', ')
                        : 'Pick protein'}
                    </p>
                  </div>

                  {/* Quarter: Grains & Millets */}
                  <div className="flex flex-col items-center justify-center bg-[#F7E9E0] pb-6 pl-2 pr-5 pt-2 text-center">
                    <span className="text-[11px] font-semibold text-[#9F491C] sm:text-xs">
                      Quarter · Grains
                    </span>
                    <p className="mt-1 font-display text-xs font-semibold leading-snug text-[#142D22] sm:text-sm">
                      {grainLabels.length > 0
                        ? grainLabels.join(', ')
                        : 'Pick grain'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#E3A21A] px-5 py-2.5 text-sm font-semibold text-[#142D22] transition-colors hover:bg-[#CE9112] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Discuss this plate</span>
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#E0D9CA] bg-white px-4 py-2.5 text-sm font-medium text-[#526258] transition-colors hover:border-[#1F5C43] hover:text-[#1F5C43] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43]"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Selection Controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* Half: Produce */}
            <div className="rounded-3xl border border-[#E0D9CA] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#142D22] sm:text-xl">
                  Half: Vegetables, salad &amp; fruit
                </h3>
                <span className="text-xs font-medium text-[#1F5C43]">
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
                      className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] ${
                        active
                          ? 'border-[#1F5C43] bg-[#1F5C43] text-[#FAF7F0]'
                          : 'border-[#E0D9CA] bg-[#FAF7F0] text-[#2A3830] hover:border-[#1F5C43]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quarter: Protein */}
            <div className="rounded-3xl border border-[#E0D9CA] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#142D22] sm:text-xl">
                  Quarter: Protein
                </h3>
                <span className="text-xs font-medium text-[#7A5608]">
                  25% of plate · {dietMode === 'veg' ? 'Vegetarian' : 'Veg + Non-veg'}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {availableProteins.map((item) => {
                  const active = selectedProtein.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleItem(item.id, setSelectedProtein)}
                      className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] ${
                        active
                          ? 'border-[#E3A21A] bg-[#E3A21A] text-[#142D22]'
                          : 'border-[#E0D9CA] bg-[#FAF7F0] text-[#2A3830] hover:border-[#E3A21A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quarter: Grains & Millets */}
            <div className="rounded-3xl border border-[#E0D9CA] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#142D22] sm:text-xl">
                  Quarter: Grains &amp; millets
                </h3>
                <span className="text-xs font-medium text-[#9F491C]">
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
                      className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] ${
                        active
                          ? 'border-[#9F491C] bg-[#9F491C] text-[#FAF7F0]'
                          : 'border-[#E0D9CA] bg-[#FAF7F0] text-[#2A3830] hover:border-[#C4622D]'
                      }`}
                    >
                      {item.label}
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
