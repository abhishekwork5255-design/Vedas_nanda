import { Sprout, ScrollText, HeartPulse, Award, Building2, UserCheck, Calendar, Shield } from 'lucide-react';
import { BRAND } from '../data/brand';

const PILLARS = [
  {
    icon: Sprout,
    title: 'Pure Plant-Based Herbs',
    description:
      'Authentic botanicals across 6 therapeutic divisions—from Gudmar and Moringa to Ashwagandha, Shilajit, Guggul, and Turmeric.',
  },
  {
    icon: ScrollText,
    title: 'Traditional Formulations',
    description:
      'Rooted in classical Vedic texts to support metabolic wellness, gut detoxification, men’s vitality, and women’s hormonal care.',
  },
  {
    icon: HeartPulse,
    title: 'Holistic Wellness Divisions',
    description:
      'Targeted remedies for Diabetic Care (Sug Kawach), Detox (V-Detox Agni), Vitality (Ojas Supreme), PCOD (Ova Care), Skin & Thyroid.',
  },
  {
    icon: Award,
    title: 'Certified Manufacturing',
    description: `Formulated in partnership with ${BRAND.manufacturingPartner} (Mfg. Lic. No. ${BRAND.manufacturingLicense}) under strict GMP & FSSAI quality controls.`,
  },
];

const CORPORATE_PARTICULARS = [
  { icon: UserCheck, label: 'Founder', value: BRAND.founder },
  { icon: UserCheck, label: 'Director', value: BRAND.director },
  { icon: Calendar, label: 'Established On', value: BRAND.establishedDate },
  { icon: Shield, label: 'Registration Number', value: BRAND.registrationNumber },
  { icon: Building2, label: 'Team & Manufacturing', value: `${BRAND.teamStrength} • ${BRAND.manufacturingPartner}` },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Brand Story & Corporate Profile */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-turmeric-dark">
              Corporate Profile &amp; Heritage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
              Ancient Botanical Wisdom, Crafted for Modern Wellness
            </h2>
            <p className="text-charcoal-muted leading-relaxed">
              Founded in <strong className="text-forest">{BRAND.establishedDate}</strong> under
              the leadership of Founder <strong className="text-forest">Mr. Narendra Rana </strong> 
              Founder and Director & <strong className="text-forest">Mr. Ankur</strong> Director,
              <strong className="text-forest"> {BRAND.name}</strong> is an Ayurvedic and herbal
              healthcare organization dedicated to delivering authentic, plant-based formulations.
            </p>
            <p className="text-charcoal-muted leading-relaxed">
              Based in <strong className="text-forest">Lucknow, Uttar Pradesh</strong>, and backed
              by a dedicated team of 10 professionals, our formulations address metabolic wellness,
              gut detoxification, men&apos;s vitality, women&apos;s hormonal balance, thyroid health,
              and natural skin care.
            </p>
            <p className="text-charcoal-muted leading-relaxed">
              At Vedas Ananda, we draw inspiration from India's traditional botanical knowledge
              while focusing on thoughtful product development, quality-conscious manufacturing
              partnerships, and transparent product information. Our aim is to make Ayurvedic
              and herbal wellness formulations accessible to modern lifestyles.
            </p>
            <p className="text-charcoal-muted leading-relaxed">
              We believe wellness begins with informed choices. We encourage customers to review
              product information and seek qualified professional guidance when needed.
            </p>

            {/* Official Particulars Box */}
            <div className="rounded-2xl bg-sandalwood border border-turmeric/30 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-forest border-b border-turmeric/25 pb-2">
                Official Particulars
              </p>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {CORPORATE_PARTICULARS.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 text-turmeric-dark shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] text-charcoal-muted">{label}</p>
                      <p className="text-xs font-bold text-forest leading-snug">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Core Pillar Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-2xl bg-sandalwood border border-turmeric/25 p-6 shadow-card hover:shadow-soft hover:border-turmeric transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-forest text-turmeric flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-forest mb-2">{title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
