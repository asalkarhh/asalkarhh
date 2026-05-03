import { Link } from 'react-router-dom';
import { AtSign, Leaf, MapPin, MessageCircle, Phone } from 'lucide-react';
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from '../../utils/whatsapp';

const footerLinks = [
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Cart', href: '/cart' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-forest text-cream">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.7fr_0.8fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-gold text-forest">
              <Leaf size={22} />
            </span>
            <div>
              <p className="font-display text-2xl font-bold">
                Asalkar Healthy Hub
              </p>
              <p className="marathi text-gold">शुद्धतेचा विश्वास</p>
            </div>
          </div>
          <p className="mt-5 max-w-md leading-7 text-cream/72">
            Pure cold pressed oils crafted for healthy family kitchens, rooted
            in tradition and presented with modern care.
          </p>
          <p className="marathi mt-4 text-lg font-semibold text-gold">
            आरोग्याची सुरुवात शुद्ध तेलापासून.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase text-gold">Explore</p>
          <div className="grid gap-3">
            {footerLinks.map((link) => (
              <Link
                className="text-sm text-cream/72 transition hover:text-gold"
                key={link.href}
                to={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase text-gold">
            Delivery Areas
          </p>
          <div className="grid gap-3 text-sm text-cream/72">
            <span>Vita</span>
            <span>Sangli district</span>
            <span>Nearby Maharashtra locations</span>
            <span>Order confirmation on WhatsApp</span>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase text-gold">Contact</p>
          <div className="grid gap-3 text-sm text-cream/72">
            <a
              className="inline-flex items-center gap-2 transition hover:text-gold"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle size={16} />
              WhatsApp order
            </a>
            <a
              className="inline-flex items-center gap-2 transition hover:text-gold"
              href="tel:+918087818729"
            >
              <Phone size={16} />
              8087818729
            </a>
            <a
              className="inline-flex items-center gap-2 transition hover:text-gold"
              href={INSTAGRAM_URL}
              rel="noreferrer"
              target="_blank"
            >
              <AtSign size={16} />
              Instagram
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} />
              Vita, Maharashtra
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/55">
        Asalkar Healthy Hub. Frontend-only WhatsApp ordering store.
      </div>
    </footer>
  );
}
