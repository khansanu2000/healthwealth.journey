import { SITE_CONFIG } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="bg-[#F2EDE2] py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
            <p className="text-sm font-medium text-[#9F491C]">
              About {SITE_CONFIG.practitionerName}
              <span className="mx-2 text-[#E3A21A]" aria-hidden="true">
                ·
              </span>
              {SITE_CONFIG.location}
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#142D22]">
              Practical nutrition built for real schedules
            </h2>

            <blockquote className="mt-7 rounded-2xl bg-[#FAF7F0] p-6 sm:p-8">
              <p className="font-display text-xl font-medium leading-snug text-[#1F5C43] sm:text-2xl">
                &ldquo;My goal isn&apos;t a perfect diet, it&apos;s healthy
                habits that last.&rdquo;
              </p>
              <footer className="mt-3 text-sm font-medium text-[#526258]">
                — {SITE_CONFIG.practitionerName}, {SITE_CONFIG.practitionerRole}
              </footer>
            </blockquote>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#2A3830]">
              <p>
                Most people do not need another strict food chart that falls
                apart after two busy weeks. They need clear, calm guidance on
                how to build balanced meals with the ingredients already in
                their kitchen.
              </p>
              <p>
                Through {SITE_CONFIG.brandName}, Selwyn works with adults in
                Mumbai and beyond to simplify everyday eating—focusing on
                sensible portions, consistent protein, hydration, movement, and
                realistic routines that fit alongside work, family, and social
                life.
              </p>
            </div>

            <div className="mt-8 grid gap-5 border-t border-[#E0D9CA] pt-6 sm:grid-cols-3">
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#142D22]">
                  Everyday foods
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#526258]">
                  Shaped around regular Indian home cooking and simple swaps.
                </p>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#142D22]">
                  No extremes
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#526258]">
                  Steady progress over crash rules or harsh restrictions.
                </p>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#142D22]">
                  Human support
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#526258]">
                  Direct check-ins via WhatsApp when routines shift.
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="h-full overflow-hidden rounded-3xl bg-[#E9F1E2]">
              <ResilientImage
                src={SITE_CONFIG.images.about}
                alt="Warm sunlit wooden consultation table with an open linen notebook, fresh seasonal fruits, almonds, glass carafe of water, and herbal tea"
                fallbackLabel="Selwyn Dias · Nutritionist"
                className="aspect-[4/3] h-full w-full object-cover sm:aspect-[3/4] lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
