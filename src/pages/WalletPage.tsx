import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, CreditCard, Gift, Send, Wallet } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';
import { DashboardLayout } from '../components/DashboardLayout';

export const WalletPage: React.FC = () => {
  const { lang, currentUser, transactions, redeemRechargeCode, submitRechargeRequest } = useApp();
  const isRtl = lang === 'ar';

  const [code, setCode] = useState('');
  const [method, setMethod] = useState<'فودافون كاش' | 'اتصالات كاش' | 'إنستاباي'>('إنستاباي');
  const [senderPhone, setSenderPhone] = useState('');
  const [amount, setAmount] = useState('150');
  const [refNum, setRefNum] = useState('');

  const myTx = transactions.filter((t) => !currentUser || t.userId === currentUser.id);

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const res = redeemRechargeCode(code);
    if (!res.ok) {
      toast.error(res.error || 'Error');
      return;
    }
    toast.success(
      isRtl
        ? `تم شحن محفظتك بمبلغ ${res.amount} ج.م بنجاح!`
        : `Wallet topped up by ${res.amount} EGP!`
    );
    setCode('');
  };

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!senderPhone.trim() || !refNum.trim() || !num || num <= 0) {
      toast.error(isRtl ? 'اكمل كل بيانات التحويل بشكل صحيح.' : 'Please complete all transfer details.');
      return;
    }
    submitRechargeRequest({
      method,
      senderPhone,
      amount: num,
      referenceNumber: refNum,
    });
    toast.success(
      isRtl
        ? 'تم إرسال طلب الشحن! سيتم مراجعته وإضافة الرصيد فورًا.'
        : 'Top-up request submitted for review!'
    );
    setSenderPhone('');
    setRefNum('');
  };

  return (
    <DashboardLayout
      title={isRtl ? 'المحفظة الإلكترونية' : 'Wallet'}
      subtitle={
        isRtl
          ? 'اشحن رصيدك بكود سنتر أو تحويل كاش/إنستاباي واشترك في الكورسات فورًا.'
          : 'Top up with a recharge code or cash/InstaPay transfer.'
      }
    >
      {/* Balance Banner */}
      <div className="lp-deep-card mb-6 rounded-[2rem] p-7 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#46d9f8] inline-flex items-center gap-1.5">
            <Wallet className="h-4 w-4" />
            {isRtl ? 'الرصيد المتاح حاليًا' : 'Available Balance'}
          </p>
          <p className="mt-1 lp-num text-4xl sm:text-5xl font-black">
            {currentUser?.walletBalance ?? 0}{' '}
            <span className="text-lg font-bold text-white/80">{isRtl ? 'ج.م' : 'EGP'}</span>
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-3 text-xs backdrop-blur-sm">
          <p className="font-bold text-[#46d9f8]">{isRtl ? 'رقم التحويل الرسمي:' : 'Official Transfer Number:'}</p>
          <p className="mt-0.5 text-base font-black lp-mono" dir="ltr">{BRAND.phoneDisplay}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Redeem Code */}
        <div
          className="rounded-[2rem] border p-6"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <h2 className="flex items-center gap-2 text-lg font-black">
            <Gift className="h-5 w-5" style={{ color: 'var(--lp-accent-ink)' }} />
            {isRtl ? 'اشحن بكود شحن' : 'Redeem Recharge Code'}
          </h2>
          <p className="mt-1 text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl
              ? 'اكتب الكود اللي اشتريته من السنتر أو المكتبة.'
              : 'Enter the code you got from the center or bookshop.'}
          </p>
          <form onSubmit={handleRedeem} className="mt-4 flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="PHY100"
              className="h-11 flex-1 rounded-xl border px-4 text-sm font-bold uppercase outline-none focus:border-[var(--lp-accent)] text-start lp-mono"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <button type="submit" className="lp-btn-primary h-11 px-6 text-sm">
              {isRtl ? 'تفعيل الكود' : 'Redeem'}
            </button>
          </form>

          <div
            className="mt-4 rounded-xl border border-dashed p-3 text-xs"
            style={{ borderColor: 'var(--lp-line)', backgroundColor: 'var(--lp-bg)' }}
          >
            <p className="font-bold mb-1.5" style={{ color: 'var(--lp-ink-soft)' }}>
              {isRtl ? 'أكواد تجريبية شغالة فورًا:' : 'Working demo codes:'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['PHY100', 'PHY200', 'PHY500', 'MUSTAFA150'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCode(c)}
                  className="rounded-full border px-2.5 py-1 text-[11px] font-black lp-mono hover:border-[var(--lp-accent)]"
                  style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-accent-ink)' }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Manual Transfer Request */}
        <div
          className="rounded-[2rem] border p-6"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <h2 className="flex items-center gap-2 text-lg font-black">
            <CreditCard className="h-5 w-5" style={{ color: 'var(--lp-accent-ink)' }} />
            {isRtl ? 'تحويل فودافون / اتصالات كاش / إنستاباي' : 'Cash / InstaPay Transfer'}
          </h2>
          <form onSubmit={handleRequest} className="mt-4 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {(['إنستاباي', 'فودافون كاش', 'اتصالات كاش'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`rounded-xl border py-2 text-xs font-extrabold ${
                    method === m ? 'text-white border-transparent' : ''
                  }`}
                  style={
                    method === m
                      ? { backgroundColor: 'var(--lp-accent)' }
                      : { backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }
                  }
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="tel"
                dir="ltr"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder={isRtl ? 'الرقم المحوّل منه' : 'Sender Phone'}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              />
              <input
                type="number"
                dir="ltr"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={isRtl ? 'المبلغ (ج.م)' : 'Amount (EGP)'}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              />
            </div>
            <input
              type="text"
              dir="ltr"
              value={refNum}
              onChange={(e) => setRefNum(e.target.value)}
              placeholder={isRtl ? 'رقم العملية / المرجع' : 'Reference Number'}
              className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <button type="submit" className="lp-btn-primary inline-flex h-11 w-full items-center justify-center gap-2 text-sm">
              <Send className="h-4 w-4" />
              <span>{isRtl ? 'إرسال طلب الشحن للمراجعة' : 'Submit Top-up Request'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Transaction History */}
      <div
        className="mt-6 rounded-[2rem] border p-6"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        <h2 className="text-lg font-black">{isRtl ? 'سجل المعاملات' : 'Transaction History'}</h2>
        <div className="mt-4 divide-y" style={{ borderColor: 'var(--lp-line)' }}>
          {myTx.length === 0 ? (
            <p className="py-6 text-center text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
              {isRtl ? 'لا توجد معاملات بعد.' : 'No transactions yet.'}
            </p>
          ) : (
            myTx.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between gap-3 py-3.5">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: tx.amount >= 0 ? 'rgba(31,157,107,0.14)' : 'rgba(242,81,58,0.12)',
                      color: tx.amount >= 0 ? 'var(--lp-success)' : '#f2513a',
                    }}
                  >
                    {tx.amount >= 0 ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{isRtl ? tx.descriptionAr : tx.descriptionEn}</p>
                    <p className="text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
                      {tx.method} • {new Date(tx.createdAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')}
                    </p>
                  </div>
                </div>
                <span
                  className="lp-num text-sm font-black"
                  style={{ color: tx.amount >= 0 ? 'var(--lp-success)' : '#f2513a' }}
                >
                  {tx.amount >= 0 ? `+${tx.amount}` : tx.amount} {isRtl ? 'ج.م' : 'EGP'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
