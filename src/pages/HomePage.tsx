import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Factory,
  HeartHandshake,
  Leaf,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wheat,
} from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { MotionSection } from '../components/ui/MotionSection';
import { SectionHeader } from '../components/ui/SectionHeader';
import { buttonClassName } from '../components/ui/buttonStyles';
import { KitchenLineArt } from '../components/visuals/KitchenLineArt';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { OilBowlIllustration } from '../components/visuals/OilBowlIllustration';
import { OilDropAnimation } from '../components/visuals/OilDropAnimation';
import { OrganicBlob } from '../components/visuals/OrganicBlob';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { TrustBadge } from '../components/visuals/TrustBadge';
import { featuredProducts, products } from '../data/products';
import { createWhatsAppUrl } from '../utils/whatsapp';

const trustCards = [
  { title: '100% Natural', description: 'seed-based oils', icon: Leaf },
  { title: 'No Chemicals', description: 'clean extraction', icon: ShieldCheck },
  { title: 'Traditional Process', description: 'slow cold pressing', icon: Wheat },
  { title: 'Family Trusted', description: 'daily cooking care', icon: HeartHandshake },
  { title: 'Home Delivery', description: 'WhatsApp ordering', icon: Truck },
];

const heroBadges = [
  'Chemical Free',
  'Cold Pressed',
  'No Refining',
  'Freshly Packed',
];

const bentoItems = [
  {
    title: 'Low temperature extraction',
    description: 'Slow pressing keeps the process gentle and natural.',
    icon: Droplets,
    className: 'md:col-span-2',
  },
  {
    title: 'Natural aroma',
    description: 'Food smells familiar, warm and freshly cooked.',
    icon: Sparkles,
    className: '',
  },
  {
    title: 'Nutrients retained',
    description: 'Less intervention helps the oil stay closer to its source.',
    icon: Leaf,
    className: '',
  },
  {
    title: 'No chemical refining',
    description: 'No bleaching, deodorizing or harsh processing shortcuts.',
    icon: ShieldCheck,
    className: 'md:col-span-2',
  },
];

const refinedPoints = [
  'Chemical refining',
  'High heat processing',
  'Artificial clarity',
  'Lost natural aroma',
];

const coldPressedPoints = [
  'Natural extraction',
  'No chemicals',
  'Real aroma',
  'Traditional purity',
];

const processSteps = [
  { title: 'Quality seed selection', icon: Wheat },
  { title: 'Slow cold pressing', icon: Droplets },
  { title: 'Natural filtering', icon: ShieldCheck },
  { title: 'Fresh packing', icon: PackageCheck },
  { title: 'Healthy cooking', icon: HeartHandshake },
];

const combos = [
  {
    name: 'Healthy Kitchen Starter Pack',
    description: 'Groundnut Oil + Sunflower Oil + Til Oil',
    note: 'For families beginning their cold pressed oil journey.',
    productIndexes: [0, 1, 4],
  },
  {
    name: 'Family Monthly Pack',
    description: 'Groundnut Oil 5 L + Sunflower Oil 5 L',
    note: 'A practical monthly stock for daily family cooking.',
    productIndexes: [0, 1, 2],
  },
  {
    name: 'Traditional Wellness Pack',
    description: 'Til Oil + Coconut Oil + Safflower Oil',
    note: 'For seasonal wellness, massage, rituals and mindful meals.',
    productIndexes: [4, 3, 2],
  },
];

const testimonials = [
  {
    name: 'Priya J.',
    city: 'Vita',
    initials: 'PJ',
    text: 'The oil feels premium and homely at the same time. Our daily food tastes more natural.',
  },
  {
    name: 'Rohit P.',
    city: 'Sangli',
    initials: 'RP',
    text: 'Ordering on WhatsApp was easy, and the cold pressed oil rotation works well for our family.',
  },
  {
    name: 'Meera K.',
    city: 'Kolhapur',
    initials: 'MK',
    text: 'Til oil and coconut oil have become part of our winter kitchen routine.',
  },
];

const faqs = [
  {
    question: 'Are these oils refined?',
    answer:
      'No. The oils are cold pressed and made without chemical refining, bleaching or deodorizing.',
  },
  {
    question: 'How do I place an order?',
    answer:
      'Add products to cart, fill checkout details and the website opens WhatsApp with a clean order message.',
  },
  {
    question: 'Is delivery available?',
    answer:
      'Yes, home delivery is available. Delivery confirmation and payment details are handled on WhatsApp.',
  },
  {
    question: 'Can real product photos be added later?',
    answer:
      'Yes. The current site is image-free by design, but brand-owned photos can be added later without changing the cart flow.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="premium-grain relative isolate overflow-hidden bg-forest text-cream">
        <SeedPatternBackground className="opacity-[0.12]" />
        <OrganicBlob className="-right-20 top-16 h-72 w-72" variant="gold" />
        <OrganicBlob className="-left-28 bottom-20 h-80 w-80" variant="wood" />
        <OilDropAnimation count={7} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(200,169,107,0.22),transparent_30%),linear-gradient(135deg,rgba(31,58,46,0.98),rgba(24,34,29,0.98)_54%,rgba(107,79,58,0.86))]" />

        <div className="page-shell relative z-10 grid min-h-[84svh] items-center gap-12 py-14 sm:py-18 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <p className="mb-5 inline-flex rounded-full border border-gold/35 bg-cream/8 px-4 py-2 text-xs font-extrabold uppercase text-gold backdrop-blur">
              Asalkar Healthy Hub
            </p>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.04] text-cream sm:text-6xl lg:text-7xl">
              Pure Cold Pressed Oils For Healthy Indian Kitchens
            </h1>
            <p className="marathi mt-5 max-w-3xl text-xl font-semibold leading-8 text-gold sm:text-3xl sm:leading-9">
              आरोग्याची सुरुवात शुद्ध, नैसर्गिक आणि केमिकल-फ्री तेलापासून
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/78">
              Traditionally extracted oils made from natural seeds, crafted for
              everyday family cooking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className={buttonClassName({
                  variant: 'gold',
                  size: 'lg',
                  className: 'rounded-full',
                })}
                to="/products"
              >
                Shop Oils
                <ArrowRight size={18} />
              </Link>
              <a
                className={buttonClassName({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'rounded-full',
                })}
                href={createWhatsAppUrl(
                  'Hi Asalkar Healthy Hub, I want to order pure cold pressed oils.',
                )}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle size={18} />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto grid w-full max-w-[620px] place-items-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.12 }}
          >
            <div className="absolute h-[86%] w-[86%] rounded-[42%_58%_48%_52%/52%_40%_60%_48%] bg-gold/20 blur-sm" />
            <div className="absolute h-[72%] w-[72%] rounded-full border border-gold/30 bg-cream/8 backdrop-blur" />
            <div className="absolute inset-x-8 bottom-8 top-12 rounded-[2.5rem] border border-cream/12 bg-cream/8 shadow-premium" />
            <OilBottleIllustration
              marathiName="शुद्ध तेल"
              name="Asalkar Cold Pressed Oil"
              slug="groundnut-oil"
              size="hero"
            />
            <div className="absolute bottom-10 right-4 h-28 w-44 text-gold/70 sm:right-10 sm:h-36 sm:w-56">
              <KitchenLineArt />
            </div>
            <div className="absolute left-2 top-4 grid gap-2 sm:left-8 sm:top-10">
              {heroBadges.slice(0, 2).map((badge) => (
                <span
                  className="rounded-full border border-gold/35 bg-cream px-4 py-2 text-xs font-extrabold uppercase text-forest shadow-soft"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="absolute bottom-4 right-2 grid gap-2 sm:bottom-12 sm:right-6">
              {heroBadges.slice(2).map((badge) => (
                <span
                  className="rounded-full border border-gold/35 bg-cream px-4 py-2 text-xs font-extrabold uppercase text-forest shadow-soft"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <MotionSection className="page-shell -mt-8 relative z-20 pb-14">
        <div className="grid gap-3 rounded-[1.75rem] border border-forest/10 bg-cream/95 p-3 shadow-premium backdrop-blur md:grid-cols-5">
          {trustCards.map((card) => (
            <TrustBadge
              description={card.description}
              icon={card.icon}
              key={card.title}
              title={card.title}
            />
          ))}
        </div>
      </MotionSection>

      <MotionSection className="page-shell py-12 sm:py-16">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            description="Each card uses illustrated premium glass bottles, warm oil colors and organic patterns instead of stock photos."
            eyebrow="Featured Oils"
            title="Five oils for everyday family cooking"
          />
          <Link
            className={buttonClassName({
              variant: 'outline',
              className: 'rounded-full',
            })}
            to="/products"
          >
            View all products
            <ArrowRight size={17} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </MotionSection>

      <MotionSection className="wood-grain bg-beige py-16 sm:py-24">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <SectionHeader
              description="Cold pressed oils are chosen by families who care about taste, trust and a less processed kitchen."
              eyebrow="Why Cold Pressed?"
              title="Natural daily cooking, made premium"
            />
            <div className="mt-8 h-48 max-w-md text-forest/45">
              <KitchenLineArt />
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {bentoItems.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  className={`relative isolate overflow-hidden rounded-[2rem] border border-forest/10 bg-white p-6 shadow-soft ${item.className}`}
                  key={item.title}
                >
                  <SeedPatternBackground className="opacity-[0.08]" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold">
                    <Icon size={22} />
                  </span>
                  <h3 className="relative mt-5 font-display text-2xl font-bold text-forest">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 text-sm leading-6 text-forest/70">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="page-shell py-16 sm:py-24">
        <SectionHeader
          align="center"
          description="A simple comparison that keeps the brand promise clear: less processing, more natural character."
          eyebrow="Cold Pressed vs Refined Oil"
          title="The difference your kitchen can feel"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.8fr_1fr] lg:items-center">
          <article className="rounded-[2rem] border border-wood/15 bg-white p-6 shadow-soft">
            <Factory className="text-wood" size={30} />
            <h3 className="mt-4 font-display text-3xl font-bold text-wood">
              Refined Oil
            </h3>
            <div className="mt-6 grid gap-3">
              {refinedPoints.map((point) => (
                <div
                  className="rounded-2xl bg-beige px-4 py-4 text-sm font-bold text-wood"
                  key={point}
                >
                  {point}
                </div>
              ))}
            </div>
          </article>
          <div className="hidden lg:block">
            <OilBowlIllustration />
          </div>
          <article className="relative overflow-hidden rounded-[2rem] border border-gold/35 bg-forest p-6 text-cream shadow-premium">
            <SeedPatternBackground className="opacity-[0.08]" />
            <Droplets className="relative text-gold" size={30} />
            <h3 className="relative mt-4 font-display text-3xl font-bold text-gold">
              Asalkar Cold Pressed Oil
            </h3>
            <div className="relative mt-6 grid gap-3">
              {coldPressedPoints.map((point) => (
                <div
                  className="flex items-center gap-3 rounded-2xl bg-cream/10 px-4 py-4 text-sm font-bold text-cream/86"
                  key={point}
                >
                  <CheckCircle2 className="text-gold" size={18} />
                  {point}
                </div>
              ))}
            </div>
          </article>
        </div>
      </MotionSection>

      <MotionSection className="relative overflow-hidden bg-forest py-16 text-cream sm:py-24">
        <SeedPatternBackground className="opacity-[0.08]" />
        <OrganicBlob className="left-8 top-20 h-64 w-64" variant="gold" />
        <OrganicBlob className="bottom-10 right-12 h-72 w-72" variant="cream" />
        <div className="page-shell relative">
          <SectionHeader
            align="center"
            className="text-cream [&_h2]:text-cream [&_p]:text-cream/72"
            description="The process is illustrated as a clear journey from natural seed selection to healthy family cooking."
            eyebrow="From Seeds To Kitchen"
            title="A slow, honest path to your daily meals"
          />
          <div className="relative mt-12 grid gap-5 md:grid-cols-5">
            <div className="absolute left-0 right-0 top-12 hidden h-px bg-gold/35 md:block" />
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  className="relative rounded-[1.75rem] border border-cream/12 bg-cream/10 p-5 text-center backdrop-blur"
                  initial={{ opacity: 0, y: 18 }}
                  key={step.title}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-forest shadow-soft">
                    <Icon size={23} />
                  </span>
                  <span className="mt-5 block font-display text-4xl font-bold text-cream/20">
                    {index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold">
                    {step.title}
                  </h3>
                </motion.article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="page-shell py-16 sm:py-24">
        <SectionHeader
          align="center"
          description="Illustrated combo packs help the store feel complete without relying on product photos."
          eyebrow="Combo Packs"
          title="Curated oil routines for Indian families"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {combos.map((combo) => (
            <article
              className="relative overflow-hidden rounded-[2rem] border border-forest/10 bg-white p-6 shadow-soft"
              key={combo.name}
            >
              <SeedPatternBackground className="opacity-[0.08]" />
              <div className="relative flex h-48 items-end justify-center">
                {combo.productIndexes.map((productIndex, index) => {
                  const product = products[productIndex];
                  return (
                    <OilBottleIllustration
                      animate={false}
                      className={index === 1 ? 'z-20 -mx-4' : 'z-10 -mx-5 scale-90'}
                      key={product.id}
                      marathiName={product.marathiName}
                      name={product.name}
                      size="mini"
                      slug={product.slug}
                    />
                  );
                })}
              </div>
              <div className="relative mt-5">
                <h3 className="font-display text-3xl font-bold text-forest">
                  {combo.name}
                </h3>
                <p className="mt-3 font-bold text-gold">
                  {combo.description}
                </p>
                <p className="mt-4 text-sm leading-6 text-forest/70">
                  {combo.note}
                </p>
                <a
                  className={buttonClassName({
                    variant: 'primary',
                    full: true,
                    className: 'mt-6 rounded-full',
                  })}
                  href={createWhatsAppUrl(
                    `Hi Asalkar Healthy Hub, I want to know about ${combo.name}.`,
                  )}
                  rel="noreferrer"
                  target="_blank"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="wood-grain bg-beige py-16 sm:py-24">
        <div className="page-shell">
          <SectionHeader
            align="center"
            description="No stock avatars: just clean premium testimonial cards with warm family-first language."
            eyebrow="Testimonials"
            title="Families cooking with more confidence"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                className="rounded-[1.75rem] border border-forest/10 bg-white p-6 shadow-soft"
                key={testimonial.name}
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-forest font-display text-xl font-bold text-gold">
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="font-bold text-forest">{testimonial.name}</p>
                    <p className="text-sm text-forest/55">
                      {testimonial.city}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star fill="currentColor" key={star} size={16} />
                  ))}
                </div>
                <p className="mt-4 leading-7 text-forest/72">
                  "{testimonial.text}"
                </p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="page-shell py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="FAQ"
            title="Simple answers before you order"
          />
          <div className="grid gap-4">
            {faqs.map((faq) => (
              <details
                className="rounded-3xl border border-forest/10 bg-white p-5 shadow-soft open:bg-beige"
                key={faq.question}
              >
                <summary className="cursor-pointer font-bold text-forest">
                  {faq.question}
                </summary>
                <p className="mt-3 leading-7 text-forest/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </MotionSection>

      <section className="page-shell pb-16 sm:pb-24">
        <div className="premium-grain relative isolate overflow-hidden rounded-[2rem] bg-forest p-8 text-cream shadow-premium sm:p-12">
          <SeedPatternBackground className="opacity-[0.1]" />
          <OilDropAnimation count={5} />
          <OrganicBlob className="-right-12 -top-16 h-64 w-64" variant="gold" />
          <div className="relative max-w-2xl">
            <p className="marathi text-xl font-semibold text-gold">
              शुद्धतेचा विश्वास, आरोग्याची साथ.
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Bring Purity Back To Your Kitchen
            </h2>
            <p className="mt-5 text-lg leading-8 text-cream/76">
              Make every tadka, sabzi and family meal feel a little more honest.
            </p>
            <a
              className={buttonClassName({
                variant: 'gold',
                size: 'lg',
                className: 'mt-7 rounded-full',
              })}
              href={createWhatsAppUrl(
                'Hi Asalkar Healthy Hub, I want to order pure cold pressed oils.',
              )}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
          </div>
          <div className="absolute bottom-0 right-8 hidden w-40 sm:block">
            <OilBottleIllustration
              animate={false}
              marathiName="शुद्ध तेल"
              name="Asalkar Oil"
              size="card"
              slug="til-oil"
            />
          </div>
        </div>
      </section>
    </>
  );
}
