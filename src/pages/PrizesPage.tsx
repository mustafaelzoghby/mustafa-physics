import React from 'react';
import { Award, Gift, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/DashboardLayout';

export const PrizesPage: React.FC = () => {
  const { lang, prizes, redemptions, currentUser, redeemPrize } = useApp();
  const isRtl = lang === 'ar';

  const myRedemptions = redemptions.filter((r) => !currentUser || r.userId === currentUser.id);

  const handleRedeem = (prizeId: string) => {
    const res = redeemPrize(prizeId);
    if (!res.ok) {
      toast.error(res.error || 'Error');
      return;
    }
    toast.success(
      isRtl
        ? `مبروك! تم استبدال الجائزة. كود الاستلام: ${res.redemption?.code}`
        : `Prize redeemed! Code: ${res.redemption?.code}`
    );
  };

  return (
    <DashboardLayout
      title={isRtl ? 'متجر الجوائز' : 'Prizes Store'}
      subtitle={
        isRtl
          ? 'بدّل نقطك بأكواد شحن، ملازم مطبوعة، وجلسات مراجعة خاصة مع المستر!'
          : 'Redeem your points for wallet credit, printed books, and private review sessions!'
      }
    >
      {/* Points Banner */}
      <div className="lp-deep-card mb-6 rounded-[2rem] p-6 text-white shadow-xl flex items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#46d9f8]">
            <Sparkles className="h-4 w-4" />
            {isRtl ? 'رصيد نقطك الحالي' : 'Your Points Balance'}
          </p>
          <p className="mt-1 lp-num text-4xl font-black">
            {(currentUser?.points ?? 0).toLocaleString()}{' '}
            <span className="text-base font-bold text-white/80">{isRtl ? 'نقطة' : 'pts'}</span>
          </p>
        </div>
        <Gift className="h-14 w-14 text-[#46d9f8]/80 hidden sm:block" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {prizes.map((p) => {
          const canAfford = (currentUser?.points ?? 0) >= p.costPoints;
          return (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-[2rem] border p-6 shadow-sm"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{ backgroundColor: 'var(--lp-second-tint)', color: 'var(--lp-ink)' }}
                  >
                    {isRtl ? p.badgeAr : p.badgeEn}
                  </span>
                  <span className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                    {isRtl ? `متبقي: ${p.stock}` : `Stock: ${p.stock}`}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-black">{isRtl ? p.titleAr : p.titleEn}</h2>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                  {isRtl ? p.descriptionAr : p.descriptionEn}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--lp-line)' }}>
                <span className="inline-flex items-center gap-1 lp-num text-base font-black" style={{ color: 'var(--lp-accent-ink)' }}>
                  <Award className="h-4 w-4" />
                  {p.costPoints.toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() => handleRedeem(p.id)}
                  disabled={!canAfford || p.stock <= 0}
                  className="rounded-full px-4 py-2 text-xs font-extrabold text-white transition-opacity disabled:opacity-40"
                  style={{ backgroundColor: 'var(--lp-accent)' }}
                >
                  {isRtl ? 'استبدل الآن' : 'Redeem'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {myRedemptions.length > 0 && (
        <div
          className="mt-8 rounded-[2rem] border p-6"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <h2 className="text-lg font-black">{isRtl ? 'جوائزي السابقة' : 'My Redeemed Prizes'}</h2>
          <div className="mt-4 space-y-2.5">
            {myRedemptions.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              >
                <span className="font-extrabold">{r.prizeTitle}</span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-black lp-mono"
                  style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                >
                  {r.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
