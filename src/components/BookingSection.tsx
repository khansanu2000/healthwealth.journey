import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, MessageCircle } from 'lucide-react';
import { GOAL_OPTIONS } from '../data/content';
import { SITE_CONFIG, WHATSAPP_NUMBER, buildWhatsAppUrl } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface BookingSectionProps {
  selectedGoal: string;
  onGoalChange: (goal: string) => void;
}

interface PreparedMessage {
  text: string;
  url: string;
}

export function BookingSection({
  selectedGoal,
  onGoalChange,
}: BookingSectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const [name, setName] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedMessage | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your name so Selwyn knows who is reaching out.');
      return;
    }

    setError(null);

    const lines = [
      `Hi ${SITE_CONFIG.practitionerName}, I'd like to book a nutrition consultation with ${SITE_CONFIG.brandName}.`,
      '',
      `Name: ${trimmedName}`,
      `Goal: ${selectedGoal}`,
      `Preferred time: ${preferredTime.trim() || 'Flexible'}`,
    ];

    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }

    const formattedText = lines.join('\n');
    const url = buildWhatsAppUrl(formattedText);

    setPrepared({ text: formattedText, url });

    // Open WhatsApp safely via a transient anchor click instead of window.open
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    if (!prepared) {
      return;
    }
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="book" className="bg-[#FBF8F2] py-16 sm:py-20 lg:py-24">
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#9B4A28]">
              Book a consultation
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#152922]">
              Start with a simple WhatsApp message
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#304039]">
              Fill in your details and submit to open WhatsApp with your message
              ready to send. Nothing you enter here is saved on this website.
            </p>

            <a
              href={buildWhatsAppUrl(
                `Hi ${SITE_CONFIG.practitionerName}, I'd like to book a nutrition consultation with ${SITE_CONFIG.brandName}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1B4D3E] underline decoration-[#DDA23B] underline-offset-4 transition-colors hover:text-[#9B4A28] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
            </a>

            <div className="mt-8 border-t border-[#E3DDD0] pt-6">
              <p className="text-sm font-semibold text-[#152922]">
                Prefer Instagram?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5D6B63]">
                Send a direct message anytime and follow along for practical
                daily nutrition reminders.
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1B4D3E]/30 px-4 py-2.5 text-sm font-semibold text-[#1B4D3E] transition-colors hover:border-[#1B4D3E] hover:bg-[#EBF1EC]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.instagramHandle}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#E3DDD0] bg-[#FFFEFB] p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-[#152922]"
                  >
                    Name <span className="text-[#B84A27]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (error) {
                        setError(null);
                      }
                    }}
                    placeholder="Your name"
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-4 text-base text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-goal"
                      className="block text-sm font-semibold text-[#152922]"
                    >
                      Goal
                    </label>
                    <select
                      id="booking-goal"
                      name="goal"
                      value={selectedGoal}
                      onChange={(event) => onGoalChange(event.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-4 text-base text-[#152922] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                    >
                      {GOAL_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-sm font-semibold text-[#152922]"
                    >
                      Preferred time
                    </label>
                    <input
                      id="booking-time"
                      name="preferredTime"
                      type="text"
                      value={preferredTime}
                      onChange={(event) => setPreferredTime(event.target.value)}
                      placeholder="e.g. Weekday evenings"
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-4 text-base text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-sm font-semibold text-[#152922]"
                  >
                    Message
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share a quick note about your routine, food preferences, or questions..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#CFC8B8] bg-[#FBF8F2] px-4 py-3 text-base text-[#152922] placeholder:text-[#78857C] focus:border-[#1B4D3E] focus:outline-2 focus:outline-offset-0 focus:outline-[#1B4D3E]/30"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#9E381A]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#DDA23B] px-6 py-3 text-base font-semibold text-[#152922] transition-colors duration-150 hover:bg-[#CA902C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Continue to WhatsApp</span>
                  </button>

                  <p className="text-xs text-[#5D6B63] tabular-nums">
                    Opens{' '}
                    <span className="font-medium text-[#1B4D3E]">
                      wa.me/{WHATSAPP_NUMBER.replace(/\D/g, '')}
                    </span>{' '}
                    pre-filled. No data is stored.
                  </p>
                </div>
              </div>

              {prepared && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#7C9E74]/45 bg-[#EBF1EC]/70 p-5"
                >
                  <p className="text-sm font-semibold text-[#152922]">
                    Your WhatsApp message is ready
                  </p>
                  <p className="mt-1 text-sm text-[#304039]">
                    If WhatsApp did not open automatically, use the button below
                    to send your details directly.
                  </p>

                  <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-[#FFFEFB]/80 p-3 font-sans text-xs leading-relaxed text-[#304039]">
                    {prepared.text}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={prepared.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#1B4D3E] px-4 py-2 text-sm font-semibold text-[#FBF8F2] transition-colors hover:bg-[#13362B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#1B4D3E]/30 bg-[#FFFEFB] px-4 py-2 text-sm font-semibold text-[#1B4D3E] transition-colors hover:border-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
