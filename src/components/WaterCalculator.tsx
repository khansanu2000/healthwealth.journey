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
    <div className="flex h-full flex-col rounded-3xl border border-[#E3DDD0] bg-[#FBF8F2] p-6 sm:p-8">
      <div>
        <p className="inline-flex items-center gap-2 text-sm font-medium text-[#1B4D3E]">
          <Droplets className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Daily water guide</span>
        </p>

        <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#152922] sm:text-[1.75rem]">
          Estimate daily water intake
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#5D6B63]">
          Enter your weight in kilograms to see a simple baseline at{' '}
          <span className="font-semibold text-[#152922]">35 ml per kg</span>.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-[#E3DDD0] bg-[#FFFEFB] p-5">
        <label
          htmlFor="weight-kg"
          className="block text-sm font-semibold text-[#152922]"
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
            className="min-h-[46px] w-full max-w-[180px] rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-3.5 text-base font-semibold tabular-nums text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
          />
          <span className="text-sm font-medium text-[#5D6B63]">kilograms</span>
        </div>

        <input
          type="range"
          min={35}
          max={140}
          step={1}
          value={isValid ? Math.min(140, Math.max(35, Math.round(parsedWeight))) : 65}
          onChange={(event) => setWeightInput(event.target.value)}
          aria-label="Adjust weight in kilograms"
          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E3DDD0] accent-[#1B4D3E]"
        />

        <p id="weight-helper" className="mt-2 text-xs text-[#5D6B63]">
          {isValid
            ? 'General guide for healthy adults (35 ml × weight)'
            : `Enter a weight between ${MIN_WEIGHT_KG} kg and ${MAX_WEIGHT_KG} kg to calculate.`}
        </p>

        <div aria-live="polite" className="mt-6 border-t border-[#E3DDD0] pt-5">
          <p className="text-xs font-medium text-[#5D6B63]">
            Estimated daily water
          </p>
          {isValid ? (
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold tabular-nums text-[#1B4D3E]">
                {estimatedLitres} L
              </span>
              <span className="text-sm text-[#5D6B63] tabular-nums">/ day</span>
            </div>
          ) : (
            <p className="mt-0.5 font-display text-3xl font-semibold text-[#78857C]">
              — L
            </p>
          )}
          {isValid && (
            <p className="mt-1 text-xs text-[#5D6B63] tabular-nums">
              {estimatedMl.toLocaleString('en-IN')} ml total
              <span className="mx-2 text-[#B95E38]" aria-hidden="true">
                ·
              </span>
              about {approxGlasses} glasses (250 ml each)
            </p>
          )}

          <p className="mt-4 text-xs leading-relaxed text-[#5D6B63]">
            General guide for healthy adults. Needs vary with Mumbai weather,
            exercise, and diet.{' '}
            <span className="font-medium text-[#304039]">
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
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#DDA23B] px-5 py-2.5 text-sm font-semibold text-[#152922] transition-colors duration-150 hover:bg-[#CA902C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Discuss on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
