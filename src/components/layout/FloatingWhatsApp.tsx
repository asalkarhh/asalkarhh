import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import clsx from 'clsx';
import { WHATSAPP_NUMBER } from '../../utils/whatsapp';

export function FloatingWhatsApp() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setHasScrolled(window.scrollY > 520);

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <a
      aria-label="Order on WhatsApp"
      className={clsx(
        'focus-ring fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1FAF5A] px-4 py-3 text-sm font-bold text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-[#168B48]',
        !hasScrolled &&
          'pointer-events-none translate-y-4 opacity-0 sm:pointer-events-auto sm:translate-y-0 sm:opacity-100',
      )}
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle size={19} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
