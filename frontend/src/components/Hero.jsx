import { ArrowRight, MessageCircle, ShieldCheck, Leaf, Sparkles, HeartHandshake } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/brand';
import ImageWithFallback from './ImageWithFallback';

const TRUST_BADGES = [
  { icon: Leaf, label: '100% Plant-Based' },
  { icon: ShieldCheck, label: 'GMP & FSSAI Lic.' },
  { icon: Sparkles, label: 'Reg. UP-29-0208454' },
  { icon: HeartHandshake, label: 'Pure Ayurvedic' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-sandalwood via-sandalwood to-sandalwood-dark ayurveda-pattern"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-turmeric/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-forest/10 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest/10 border border-forest/15 text-forest text-xs sm:text-sm font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-turmeric-dark" />
              <span>{BRAND.subtitleTagline}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-forest leading-[1.15] tracking-tight">
              Rediscover Holistic Healing with{' '}
              <span className="text-turmeric-dark italic font-semibold">
                Authentic Ayurveda
              </span>
            </h1>

            <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed max-w-xl">
              <em>{BRAND.sealTagline}.</em>{' '}
              <strong className="text-forest font-semibold">Vedas Ananda</strong> delivers
              targeted plant-based formulations across diabetic care, gut &amp; liver detox,
              men&apos;s vitality, women&apos;s hormonal balance, thyroid wellness, and natural skin care.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-forest text-sandalwood font-semibold text-base shadow-soft hover:bg-forest-light transition-all hover:-translate-y-0.5"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 text-turmeric" />
              </a>

              <a
                href={getWhatsAppUrl(
                  'Hello Vedas Ananda, I would like to chat about your authentic Ayurvedic formulations.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-forest/25 bg-white/70 text-forest font-semibold text-base hover:border-forest hover:bg-white transition-all"
              >
                <MessageCircle className="w-5 h-5 text-emerald-700" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 bg-white/80 backdrop-blur-sm border border-turmeric/25 rounded-xl px-3 py-2.5 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-forest/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-forest" />
                  </div>
                  <span className="text-xs font-semibold text-charcoal leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Visual Showcase featuring the official logo & flagship products */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              {/* Main Vertical Showcase: V-Detox Agni */}
              <div className="col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#F4EFE6] aspect-[3/4]">
                <ImageWithFallback
                  src="/images/v-detox-agni.jpg"
                  fallbackSrc={BRAND.heroFallback}
                  alt="V-Detox Agni Herbal Detox and Immunity Blend by Vedas Ananda"
                  className="w-full h-full object-cover"
                  fallbackLabel="V-Detox Agni"
                />
              </div>

              {/* Stacked Flagship Duo: Ojas Supreme + Aanand Ved Shakti Oil */}
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#F4EFE6]">
                  <ImageWithFallback
                    src="/images/ojes-supreme.jpg"
                    fallbackSrc={BRAND.heroFallback}
                    alt="Ojas Supreme Capsules for Men's Vitality and Strength"
                    className="w-full h-full object-cover"
                    fallbackLabel="Ojas Supreme"
                  />
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 text-center px-2.5 py-1 rounded-full bg-forest/90 text-sandalwood text-[11px] font-semibold backdrop-blur-sm">
                    Ojas Supreme
                  </span>
                </div>

                <div className="flex-1 relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#F4EFE6]">
                  <ImageWithFallback
                    src="/images/aanand-ved-shakti-oil.jpg"
                    fallbackSrc={BRAND.heroFallback}
                    alt="Aanand Ved Shakti Oil Pure Herbal Muscle Tonic"
                    className="w-full h-full object-cover"
                    fallbackLabel="Aanand Ved Shakti Oil"
                  />
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 text-center px-2.5 py-1 rounded-full bg-forest/90 text-sandalwood text-[11px] font-semibold backdrop-blur-sm">
                    Aanand Ved Shakti Oil
                  </span>
                </div>
              </div>
            </div>

            {/* Official Golden Logo Seal Badge */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-sandalwood/95 backdrop-blur-md border border-turmeric/50 rounded-2xl p-3 shadow-xl">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-turmeric bg-white shrink-0">
                <img
                  src={BRAND.logo}
                  alt="Vedas Ananda Official Logo"
                  className="w-full h-full object-cover scale-[1.06]"
                />
              </div>
              <div className="pr-2">
                <p className="font-serif text-sm font-bold text-forest">{BRAND.name}</p>
                <p className="text-[11px] text-turmeric-dark font-semibold">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
