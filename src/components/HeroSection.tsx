import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.practitionerName}, I'd like to book a nutrition consultation with ${SITE_CONFIG.brandName}.`
  );

  return (
    <section
      id="top"
      className="bg-[#FAF7F0] pb-12 pt-6 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-[#9F491C]">
              {SITE_CONFIG.practitionerName}, {SITE_CONFIG.practitionerRole}
              <span className="mx-2 text-[#E3A21A]" aria-hidden="true">
                ·
              </span>
              {SITE_CONFIG.location}
            </p>

            <h1 className="max-w-xl font-display text-[clamp(2.35rem,4.7vw,3.85rem)] font-semibold leading-[1.07] tracking-tight text-[#142D22]">
              Eat Indian. Eat balanced. Feel better.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#2A3830] sm:text-lg">
              Personalised, sustainable nutrition coaching built around home-style
              Indian meals—so you can lose fat, gain muscle, or build steady
              habits without extreme diets.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E3A21A] px-6 py-3 text-sm font-semibold text-[#142D22] transition-colors duration-150 hover:bg-[#CE9112] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] sm:text-base"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#1F5C43]/35 bg-transparent px-6 py-3 text-sm font-semibold text-[#1F5C43] transition-colors duration-150 hover:border-[#1F5C43] hover:bg-[#E9F1E2]/70 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C43] sm:text-base"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Follow on Instagram</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 border-t border-[#E0D9CA] pt-5">
              <p className="text-sm text-[#526258]">
                Home-cooked Indian food
                <span className="mx-2 text-[#C4622D]" aria-hidden="true">
                  ·
                </span>
                Veg &amp; non-veg options
                <span className="mx-2 text-[#C4622D]" aria-hidden="true">
                  ·
                </span>
                No crash dieting
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-3xl border border-[#E0D9CA] bg-[#F2EDE2]">
              <ResilientImage
                src={SITE_CONFIG.images.hero}
                alt="Overhead view of a balanced home-style Indian thali with bhindi, palak, cucumber-tomato salad, guava slices, dal tadka, curd, paneer, two phulkas, and steamed rice"
                fallbackLabel="Balanced Indian thali"
                priority
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[440px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
