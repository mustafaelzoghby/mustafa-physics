import React, { useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppFab } from '../components/WhatsAppFab';

export const LocationsPage: React.FC = () => {
  const { lang, locations } = useApp();
  const isRtl = lang === 'ar';
  const [filter, setFilter] = useState<'all' | 'center' | 'bookshop'>('all');

  const items = locations.filter((l) => filter === 'all' || l.type === filter);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--lp-bg)' }}>
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <div className="lp-wrap">
          <div className="max-w-2xl">
            <span
              className="inline-flex rounded-full px-3 py-1 text-xs font-extrabold"
              style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
            >
              {isRtl ? 'مواعيد السنتر والمكتبات' : 'Centers & Bookshops'}
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-black">
              {isRtl ? 'هتلاقينا فين' : 'Where to Find Us'}
            </h1>
            <p className="mt-3 text-base" style={{ color: 'var(--lp-ink-soft)' }}>
              {isRtl
                ? 'مواعيد مجموعات السنتر وأقرب مكتبة معتمدة لشراء الملازم وأكواد شحن المحفظة.'
                : 'Live center schedules and authorized bookshops for printed notes and recharge codes.'}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {[
              { id: 'all', label: isRtl ? 'الكل' : 'All' },
              { id: 'center', label: isRtl ? 'السناتر' : 'Centers' },
              { id: 'bookshop', label: isRtl ? 'المكتبات والأكواد' : 'Bookshops & Codes' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`rounded-full px-5 py-2 text-sm font-extrabold border transition-colors ${
                  filter === tab.id ? 'text-white border-transparent' : ''
                }`}
                style={
                  filter === tab.id
                    ? { backgroundColor: 'var(--lp-accent)' }
                    : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {items.map((loc) => (
              <div
                key={loc.id}
                className="rounded-[1.75rem] border p-6 shadow-sm flex flex-col justify-between"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{
                      backgroundColor: loc.type === 'center' ? 'var(--lp-accent-soft)' : 'var(--lp-second-tint)',
                      color: loc.type === 'center' ? 'var(--lp-accent-ink)' : 'var(--lp-ink)',
                    }}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {loc.type === 'center'
                      ? isRtl ? 'سنتر دراسي' : 'Study Center'
                      : isRtl ? 'مكتبة / أكواد شحن' : 'Bookshop / Codes'}
                  </span>
                  <h2 className="mt-4 text-xl font-black">{isRtl ? loc.nameAr : loc.nameEn}</h2>
                  <p className="mt-1 text-sm font-bold" style={{ color: 'var(--lp-accent-ink)' }}>
                    {isRtl ? loc.cityAr : loc.cityEn}
                  </p>
                  <p className="mt-2 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
                    {isRtl ? loc.addressAr : loc.addressEn}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t pt-4 text-sm" style={{ borderColor: 'var(--lp-line)' }}>
                  <p className="flex items-center gap-2 font-semibold" style={{ color: 'var(--lp-ink)' }}>
                    <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--lp-accent-ink)' }} />
                    <span>{isRtl ? loc.scheduleAr : loc.scheduleEn}</span>
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={`tel:${loc.phone}`}
                      className="inline-flex items-center gap-2 font-bold hover:text-[var(--lp-accent-ink)]"
                      style={{ color: 'var(--lp-ink-soft)' }}
                    >
                      <Phone className="h-4 w-4" />
                      <span dir="ltr">{loc.phone}</span>
                    </a>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#128c7e] hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{isRtl ? 'استفسر واتساب' : 'WhatsApp'}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
};
