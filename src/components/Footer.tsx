import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#13362B] text-[#EBF1EC]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-8 border-b border-[#FBF8F2]/15 pb-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-xl font-semibold text-[#FBF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDA23B]"
            >
              <img
                src={SITE_CONFIG.images.logoLight}
                alt="Health & Wealth Journey logo"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span>{SITE_CONFIG.brandName}</span>
            </a>
            <p className="mt-2 text-sm text-[#EBF1EC]/85">
              {SITE_CONFIG.practitionerName}, {SITE_CONFIG.practitionerRole}
              <span className="mx-2 text-[#7C9E74]" aria-hidden="true">
                ·
              </span>
              {SITE_CONFIG.location}
            </p>
            <div className="mt-4 flex flex-col items-start gap-2">
              <a
                href={buildWhatsAppUrl(
                  `Hi ${SITE_CONFIG.practitionerName}, I'd like to book a nutrition consultation with ${SITE_CONFIG.brandName}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-[#FBF8F2] underline decoration-[#DDA23B] underline-offset-4 transition-colors hover:text-[#DDA23B] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDA23B]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-[#FBF8F2] underline decoration-[#DDA23B] underline-offset-4 transition-colors hover:text-[#DDA23B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDA23B]"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-sm font-medium text-[#EBF1EC]/85 transition-colors hover:text-[#FBF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDA23B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#calculator"
              className="py-1 text-sm font-medium text-[#EBF1EC]/85 transition-colors hover:text-[#FBF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDA23B]"
            >
              Calculators
            </a>
            <a
              href="#book"
              className="py-1 text-sm font-medium text-[#DDA23B] transition-colors hover:text-[#FBF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDA23B]"
            >
              Book Consultation
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs leading-relaxed text-[#EBF1EC]/80 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-3xl">
            <span className="font-semibold text-[#FBF8F2]">Disclaimer:</span>{' '}
            The content on this website—including the thali guide, food ideas,
            water intake estimate, BMI calculator, Indian food calorie
            estimator, and nutrition tips—is provided as general information
            only, not a personal diet plan or medical advice, diagnosis, or
            treatment. Always consult a qualified doctor or healthcare provider
            if you have kidney, heart, or other medical conditions, or are
            pregnant.
          </p>
          <p className="shrink-0 text-[#EBF1EC]/70">
            © {year} {SITE_CONFIG.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}
