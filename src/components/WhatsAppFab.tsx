import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND, t } from '../data/i18n';
import { useApp } from '../context/AppContext';

export const WhatsAppFab: React.FC = () => {
  const { lang } = useApp();
  const copy = t(lang);

  return (
    <div className="lp-fab-anim fixed bottom-5 end-5 z-40">
      <span
        className="lp-anim-ring pointer-events-none absolute inset-0 rounded-full"
        style={{ backgroundColor: 'var(--lp-whatsapp)' }}
        aria-hidden="true"
      />
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.whatsappFab}
        title={copy.whatsappFab}
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95"
        style={{ backgroundColor: 'var(--lp-whatsapp)' }}
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
};
