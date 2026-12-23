import { useState } from 'react';
import { Droplets, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';

const ML_PER_KG = 35;
const GLASS_SIZE_ML = 250;
const MIN_WEIGHT_KG = 20;
const MAX_WEIGHT_KG = 250;

export function WaterCalculator() {
  const [weightInput, setWeightInput] = useState<string>('65');

  const parsedWeight = Number(weightInput);
  const isEmpty = weightInput.trim() === '';
  const isValid =
    !isEmpty &&
    Number.isFinite(parsedWeight) &&
    parsedWeight >= MIN_WEIGHT_KG &&
    parsedWeight <= MAX_WEIGHT_KG;

  const estimatedMl = isValid ? Math.round(parsedWeight * ML_PER_KG) : 0;
  const estimatedLitres = isValid ? (estimatedMl / 1000).toFixed(2) : '0.00';
  const approxGlasses = isValid ? Math.round(estimatedMl / GLASS_SIZE_ML) : 0;

  const discussUrl = buildWhatsAppUrl(
    isValid
      ? `Hi ${SITE_CONFIG.practitionerName}, I tried the water guide on ${SITE_CONFIG.brandName}. For my weight of ${parsedWeight} kg, the general estimate is about ${estimatedLitres} L (${estimatedMl.toLocaleString('en-IN')} ml) per day. I'd love to discuss my hydration and daily nutrition habits.`
      : `Hi ${SITE_CONFIG.practitionerName}, I'd like to discuss my daily hydration and nutrition habits.`
  );

  return (
    <div className="flex h-full flex-col rounded-3xl border border-[#E0D9CA] bg-[#FAF7F0] p-6 sm:p-8">
      <div>
        <p className="inline-flex items-center gap-2 text-sm font-medium text-[#1F5C43]">
          <Droplets className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Daily water guide</span>
        </p>

        <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#142D22] sm:text-[1.75rem]">
          Estimate daily water intake
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#526258]">
          Enter your weight in kilograms to see a simple baseline at{' '}
          <span className="font-semibold text-[#142D22]">35 ml per kg</span>.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-[#E0D9CA] bg-white p-5">
        <label
          htmlFor="weight-kg"
          className="block text-sm font-semibold text-[#142D22]"
        >
          Your weight (kg)
        </label>

        <div className="mt-1.5 flex items-center gap-3">
          <input
            id="weight-kg"
            type="number"
            inputMode="decimal"
            min={MIN_WEIGHT_KG}
            max={MAX_WEIGHT_KG}
            step="0.5"
            value={weightInput}
            onChange={(event) => setWeightInput(event.target.value)}
            placeholder="e.g. 65"
            aria-describedby="weight-helper"
            className="min-h-[46px] w-full max-w-[180px] rounded-xl border border-[#C9C2B2] bg-[#FAF7F0] px-3.5 text-base font-semibold tabular-nums text-[#142D22] placeholder:text-[#78857C] focus:border-[#1F5C43] focus:outline-2 focus:outline-offset-0 focus:outline-[#1F5C43]/30"
          />
          <span className="text-sm font-medium text-[#526258]">kilograms</span>
        </div>

        <input
          type="range"
          min={35}
          max={140}
          step={1}
          value={isValid ? Math.min(140, Math.max(35, Math.round(parsedWeight))) : 65}
          onChange={(event) => setWeightInput(event.target.value)}
          aria-label="Adjust weight in kilograms"
          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E0D9CA] accent-[#1F5C43]"
        />

        <p id="weight-helper" className="mt-2 text-xs text-[#526258]">
          {isValid
            ? 'General guide for healthy adults (35 ml × weight)'
            : `Enter a weight between ${MIN_WEIGHT_KG} kg and ${MAX_WEIGHT_KG} kg to calculate.`}
        </p>

        <div aria-live="polite" className="mt-6 border-t border-[#E0D9CA] pt-5">
          <p className="text-xs font-medium text-[#526258]">
            Estimated daily water
          </p>
          {isValid ? (
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold tabular-nums text-[#1F5C43]">
                {estimatedLitres} L
              </span>
              <span className="text-sm text-[#526258] tabular-nums">/ day</span>
            </div>
          ) : (
            <p className="mt-0.5 font-display text-3xl font-semibold text-[#78857C]">
              — L
            </p>
          )}
          {isValid && (
            <p className="mt-1 text-xs text-[#526258] tabular-nums">
              {estimatedMl.toLocaleString('en-IN')} ml total
              <span className="mx-2 text-[#C4622D]" aria-hidden="true">
                ·
              </span>
              about {approxGlasses} glasses (250 ml each)
            </p>
          )}

          <p className="mt-4 text-xs leading-relaxed text-[#526258]">
            General guide for healthy adults. Needs vary with Mumbai weather,
            exercise, and diet.{' '}
            <span className="font-medium text-[#2A3830]">
              People with kidney, heart, or other medical conditions, or who are
              pregnant, should ask their doctor.
            </span>
          </p>
        </div>
      </div>

      <div className="mt-auto pt-5">
        <a
          href={discussUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#E3A21A] px-5 py-2.5 text-sm font-semibold text-[#142D22] transition-colors duration-150 hover:bg-[#CE9112] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Discuss on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
