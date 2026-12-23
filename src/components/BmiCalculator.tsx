import { useState } from 'react';
import { MessageCircle, Scale } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';

type HeightUnit = 'cm' | 'ft';

interface BmiCategory {
  label: string;
  barColor: string;
  textColor: string;
}

function getBmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) {
    return {
      label: 'Below typical adult range (Underweight)',
      barColor: '#DDA23B',
      textColor: '#765214',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Within standard adult range',
      barColor: '#1B4D3E',
      textColor: '#1B4D3E',
    };
  }
  if (bmi < 30) {
    return {
      label: 'Above standard adult range (Overweight)',
      barColor: '#DDA23B',
      textColor: '#765214',
    };
  }
  return {
    label: 'Higher adult range (Obese category)',
    barColor: '#B95E38',
    textColor: '#9B4A28',
  };
}

export function BmiCalculator() {
  const [unit, setUnit] = useState<HeightUnit>('cm');
  const [weightInput, setWeightInput] = useState<string>('65');
  const [heightCmInput, setHeightCmInput] = useState<string>('170');
  const [feetInput, setFeetInput] = useState<string>('5');
  const [inchesInput, setInchesInput] = useState<string>('7');

  const weightKg = Number(weightInput);
  const weightValid =
    weightInput.trim() !== '' &&
    Number.isFinite(weightKg) &&
    weightKg >= 20 &&
    weightKg <= 250;

  let heightMeters = 0;
  let heightDisplay = '';
  let heightValid = false;

  if (unit === 'cm') {
    const cm = Number(heightCmInput);
    if (heightCmInput.trim() !== '' && Number.isFinite(cm) && cm >= 100 && cm <= 240) {
      heightMeters = cm / 100;
      heightDisplay = `${cm} cm`;
      heightValid = true;
    }
  } else {
    const feet = Number(feetInput);
    const inches = Number(inchesInput || '0');
    if (
      feetInput.trim() !== '' &&
      Number.isFinite(feet) &&
      Number.isFinite(inches) &&
      feet >= 3 &&
      feet <= 8 &&
      inches >= 0 &&
      inches < 12
    ) {
      const totalInches = feet * 12 + inches;
      heightMeters = totalInches * 0.0254;
      heightDisplay = `${feet} ft ${inches} in`;
      heightValid = true;
    }
  }

  const isValid = weightValid && heightValid && heightMeters > 0;
  const bmi = isValid ? weightKg / (heightMeters * heightMeters) : 0;
  const bmiRounded = isValid ? bmi.toFixed(1) : '—';
  const category = isValid ? getBmiCategory(bmi) : null;

  // Position marker along 15 to 40 scale
  const markerPercent = isValid
    ? Math.min(98, Math.max(2, ((bmi - 15) / (40 - 15)) * 100))
    : 50;

  const discussUrl = buildWhatsAppUrl(
    isValid
      ? `Hi ${SITE_CONFIG.practitionerName}, I checked the BMI calculator on ${SITE_CONFIG.brandName}. Weight: ${weightKg} kg, Height: ${heightDisplay}, BMI: ${bmiRounded} (${category?.label ?? ''}). I'd like to discuss practical nutrition habits.`
      : `Hi ${SITE_CONFIG.practitionerName}, I'd like to discuss my nutrition goals and daily eating habits.`
  );

  return (
    <div
      id="bmi-calculator"
      className="flex h-full flex-col rounded-3xl border border-[#E3DDD0] bg-[#FBF8F2] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#9B4A28]">
            <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>BMI calculator</span>
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#152922] sm:text-[1.75rem]">
            Quick adult BMI estimate
          </h3>
        </div>

        <div
          role="group"
          aria-label="Height unit"
          className="inline-flex rounded-lg border border-[#E3DDD0] bg-[#F3EEE4] p-0.5"
        >
          <button
            type="button"
            aria-pressed={unit === 'cm'}
            onClick={() => setUnit('cm')}
            className={`min-h-[34px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
              unit === 'cm'
                ? 'bg-[#1B4D3E] text-[#FBF8F2]'
                : 'text-[#304039] hover:text-[#152922]'
            }`}
          >
            cm
          </button>
          <button
            type="button"
            aria-pressed={unit === 'ft'}
            onClick={() => setUnit('ft')}
            className={`min-h-[34px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
              unit === 'ft'
                ? 'bg-[#1B4D3E] text-[#FBF8F2]'
                : 'text-[#304039] hover:text-[#152922]'
            }`}
          >
            ft / in
          </button>
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[#5D6B63]">
        A simple height-to-weight screening estimate for healthy adults—not a
        diagnosis or measure of muscle mass.
      </p>

      <div className="mt-6 rounded-2xl border border-[#E3DDD0] bg-[#FFFEFB] p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bmi-weight-kg"
              className="block text-sm font-semibold text-[#152922]"
            >
              Weight (kg)
            </label>
            <input
              id="bmi-weight-kg"
              type="number"
              inputMode="decimal"
              min={20}
              max={250}
              step="0.5"
              value={weightInput}
              onChange={(event) => setWeightInput(event.target.value)}
              placeholder="e.g. 65"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-3.5 text-base font-semibold tabular-nums text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
            />
          </div>

          {unit === 'cm' ? (
            <div>
              <label
                htmlFor="bmi-height-cm"
                className="block text-sm font-semibold text-[#152922]"
              >
                Height (cm)
              </label>
              <input
                id="bmi-height-cm"
                type="number"
                inputMode="decimal"
                min={100}
                max={240}
                step="0.5"
                value={heightCmInput}
                onChange={(event) => setHeightCmInput(event.target.value)}
                placeholder="e.g. 170"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-3.5 text-base font-semibold tabular-nums text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="bmi-height-ft"
                  className="block text-sm font-semibold text-[#152922]"
                >
                  Feet
                </label>
                <input
                  id="bmi-height-ft"
                  type="number"
                  inputMode="numeric"
                  min={3}
                  max={8}
                  step="1"
                  value={feetInput}
                  onChange={(event) => setFeetInput(event.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-3 text-base font-semibold tabular-nums text-[#152922] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                />
              </div>
              <div>
                <label
                  htmlFor="bmi-height-in"
                  className="block text-sm font-semibold text-[#152922]"
                >
                  Inches
                </label>
                <input
                  id="bmi-height-in"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={11.5}
                  step="0.5"
                  value={inchesInput}
                  onChange={(event) => setInchesInput(event.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-3 text-base font-semibold tabular-nums text-[#152922] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                />
              </div>
            </div>
          )}
        </div>

        <div aria-live="polite" className="mt-6 border-t border-[#E3DDD0] pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[#5D6B63]">
                Estimated BMI
              </p>
              <p className="mt-0.5 font-display text-4xl font-semibold tabular-nums text-[#152922]">
                {bmiRounded}
              </p>
            </div>
            {category && (
              <p
                className="text-sm font-semibold"
                style={{ color: category.textColor }}
              >
                {category.label}
              </p>
            )}
          </div>

          <div className="mt-4">
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[#E3DDD0]">
              <div className="flex h-full w-full">
                <div className="h-full w-[14%] bg-[#DDA23B]/80" />
                <div className="h-full w-[26%] bg-[#1B4D3E]" />
                <div className="h-full w-[20%] bg-[#DDA23B]" />
                <div className="h-full w-[40%] bg-[#B95E38]" />
              </div>
              {isValid && (
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 h-4 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#152922] ring-2 ring-white"
                  style={{ left: `${markerPercent}%` }}
                />
              )}
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#5D6B63]">
              <span>15</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>40</span>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#5D6B63]">
            Based on standard adult WHO ranges. Doctors in India sometimes
            consider lower thresholds for South Asian adults. If you are
            pregnant, athletic, or have a medical condition, please ask your
            doctor.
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
