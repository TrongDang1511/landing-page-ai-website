import { Component } from 'react';
import { LanguageContext } from '../../context/LanguageContext';
import { APP_CONFIG } from '../../config';
import { Check, ArrowRight, ShieldCheck, Flame, Zap, Sparkles, Lock } from 'lucide-react';

export class PricingTrialSection extends Component {
  static contextType = LanguageContext;
  declare context: React.ContextType<typeof LanguageContext>;

  render() {
    const { t } = this.context;

    const plans = [
      {
        key: 'starter',
        data: t.pricing.starterPlan,
        icon: Sparkles,
        iconColor: 'text-[#6B6960]',
        badgeClass: 'bg-[#FAF9F5] border border-[#E8E6DF] text-[#141413]',
        cardClass: 'bg-white/95 border-[#E8E6DF] hover:border-[#141413]/30 shadow-soft hover:shadow-lifted',
        btnClass: 'bg-[#FAF9F5] hover:bg-[#F2F0E8] text-[#141413] border border-[#E8E6DF]',
        highlighted: false,
      },
      {
        key: 'creator',
        data: t.pricing.creatorPlan,
        icon: Zap,
        iconColor: 'text-amber-600',
        badgeClass: 'bg-amber-500/10 border border-amber-500/30 text-amber-900',
        cardClass: 'bg-white/95 border-[#E8E6DF] hover:border-[#141413]/50 shadow-soft hover:shadow-lifted',
        btnClass: 'bg-[#141413] hover:bg-[#2A2A28] text-[#FAF9F5]',
        highlighted: false,
      },
      {
        key: 'pro',
        data: t.pricing.proPlan,
        icon: Flame,
        iconColor: 'text-amber-500 fill-amber-500/20',
        badgeClass: 'bg-[#0B192C] text-[#D4AF37] border border-[#D4AF37]/50 shadow-xs',
        cardClass: 'bg-gradient-to-b from-amber-500/[0.04] via-white to-white border-2 border-amber-500/60 shadow-lifted ring-1 ring-amber-500/30 hover:shadow-window',
        btnClass: 'bg-[#0B192C] hover:bg-[#1E3E62] text-white border border-[#D4AF37]/60 shadow-xs',
        highlighted: true,
      },
    ];

    return (
      <section id="pricing" className="py-24 border-t border-[#E8E6DF]/80 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header with reveal */}
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-item">
            <span className="text-xs font-mono font-medium text-[#6B6960] tracking-wide uppercase">
              {t.pricing.sectionTag}
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141413] font-normal tracking-tight">
              {t.pricing.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#6B6960] leading-relaxed max-w-2xl mx-auto">
              {t.pricing.subtitle}
            </p>
          </div>

          {/* 3-Column Pricing Grid with reveal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch reveal-item">
            {plans.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.key}
                  className={`relative p-6 sm:p-8 rounded-3xl backdrop-blur-sm transition-all duration-300 flex flex-col justify-between ${p.cardClass}`}
                >
                  {/* Top Badge */}
                  {p.data.badge && (
                    <div className="mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-3 py-1 rounded-full ${p.badgeClass}`}
                      >
                        {p.highlighted && <Flame className="w-3 h-3 fill-current text-amber-400" />}
                        <span>{p.data.badge}</span>
                      </span>
                    </div>
                  )}

                  <div>
                    {/* Plan Header */}
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-1.5 rounded-xl bg-[#FAF9F5] border border-[#E8E6DF] shrink-0">
                        <Icon className={`w-4 h-4 stroke-[2] ${p.iconColor}`} />
                      </div>
                      <h3 className="font-serif text-2xl text-[#141413] font-normal">
                        {p.data.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#6B6960] leading-relaxed mb-6 min-h-[40px]">
                      {p.data.desc}
                    </p>

                    {/* Price Block */}
                    <div className="p-4 rounded-2xl bg-[#FAF9F5]/80 border border-[#E8E6DF] mb-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-1">
                          <span className="font-serif text-3xl sm:text-4xl font-normal text-[#141413]">
                            {p.data.price}
                          </span>
                          <span className="text-xs font-mono text-[#6B6960]">
                            {p.data.suffix}
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="font-mono font-bold text-xs sm:text-sm text-amber-600 block">
                            {p.data.credits}
                          </span>
                          {p.data.unitPrice && (
                            <span className="text-[10px] font-mono text-[#8C8A81]">
                              {p.data.unitPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-3 mb-8">
                      {p.data.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="p-0.5 rounded-full bg-[#FAF9F5] border border-[#E8E6DF] text-emerald-600 shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                          <span className="text-xs sm:text-sm text-[#141413] leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4 border-t border-[#E8E6DF]">
                    <a
                      href={APP_CONFIG.authUrl}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold active:scale-98 transition-all shadow-soft group cursor-pointer ${p.btnClass}`}
                    >
                      <span>{p.data.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2] transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Trust & Guarantee Footer below cards */}
          <div className="mt-12 pt-8 border-t border-[#E8E6DF]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6B6960] reveal-item">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 stroke-[1.75]" />
              <span>{t.pricing.disclaimer}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[#6B6960]">
              <Lock className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>{t.pricing.guarantee}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
