import { AtSign, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { buttonClassName } from '../components/ui/buttonStyles';
import { KitchenLineArt } from '../components/visuals/KitchenLineArt';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { OrganicBlob } from '../components/visuals/OrganicBlob';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from '../utils/whatsapp';

const contactCards = [
  {
    label: 'WhatsApp',
    value: 'Order and confirm directly',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: MessageCircle,
  },
  {
    label: 'Phone',
    value: '8087818729',
    href: 'tel:+918087818729',
    icon: Phone,
  },
  {
    label: 'Instagram',
    value: '@asalkarhealthyhub',
    href: INSTAGRAM_URL,
    icon: AtSign,
  },
];

export function ContactPage() {
  return (
    <>
      <section className="page-shell py-12 sm:py-16">
        <div className="premium-grain relative isolate overflow-hidden rounded-[2rem] bg-forest p-6 text-cream shadow-premium sm:p-8">
          <SeedPatternBackground className="opacity-[0.1]" />
          <OrganicBlob className="-right-16 -top-16 h-56 w-56" variant="gold" />
          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeader
              className="[&_h2]:text-cream [&_p]:text-cream/72"
              description="Questions, bulk orders and delivery confirmation are handled directly through WhatsApp."
              eyebrow="Contact"
              title="Talk to Asalkar Healthy Hub"
            />
            <div className="relative hidden min-h-60 items-center justify-end sm:flex">
              <KitchenLineArt className="absolute left-0 h-44 w-72 text-gold/24" />
              <OilBottleIllustration
                name="Asalkar Cold Pressed Oil"
                size="card"
                slug="groundnut-oil"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-forest p-6 text-cream shadow-premium">
          <p className="marathi text-xl font-semibold text-gold">
            शुद्धतेचा विश्वास, आरोग्याची साथ.
          </p>
          <p className="mt-3 leading-7 text-cream/74">
            Asalkar Healthy Hub, Vita, Maharashtra
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                className="rounded-3xl border border-forest/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-gold"
                href={card.href}
                key={card.label}
                rel="noreferrer"
                target={card.label === 'Phone' ? undefined : '_blank'}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-beige text-forest">
                  <Icon size={22} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold">
                  {card.label}
                </h2>
                <p className="mt-2 text-forest/70">{card.value}</p>
              </a>
            );
          })}
        </div>
      </section>

      <section className="bg-beige py-16">
        <div className="page-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-stretch">
          <div className="rounded-3xl border border-forest/10 bg-white p-6 shadow-soft">
            <MapPin className="text-gold" size={30} />
            <h2 className="mt-5 font-display text-3xl font-bold text-forest">
              Visit or locate us
            </h2>
            <p className="mt-4 leading-7 text-forest/70">
              Address placeholder: Asalkar Healthy Hub, Vita, Maharashtra.
            </p>
            <a
              className={buttonClassName({
                variant: 'primary',
                full: true,
                className: 'mt-7 rounded-full',
              })}
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
          </div>
          <div className="relative isolate min-h-[360px] overflow-hidden rounded-3xl border border-forest/10 bg-forest text-gold shadow-soft">
            <SeedPatternBackground className="opacity-[0.12]" />
            <OrganicBlob className="-right-20 -top-20 h-72 w-72" variant="gold" />
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <MapPin className="mx-auto text-gold" size={42} />
              <h3 className="mt-5 font-display text-4xl font-bold text-cream">
                Vita, Maharashtra
              </h3>
              <p className="mt-3 max-w-md text-cream/70">
                Map placeholder for the store location. Replace with a live map
                later if required.
              </p>
              <div className="mt-6 h-24 w-64 text-gold/35">
                <KitchenLineArt />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
