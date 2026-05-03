import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Leaf, ShieldCheck, Sprout, Wheat } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { buttonClassName } from '../components/ui/buttonStyles';
import { KitchenLineArt } from '../components/visuals/KitchenLineArt';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { OrganicBlob } from '../components/visuals/OrganicBlob';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { TrustBadge } from '../components/visuals/TrustBadge';
import { products } from '../data/products';

const values = [
  {
    title: 'Pure by intent',
    description:
      'We keep the promise simple: traditional oils without chemical refining.',
    icon: ShieldCheck,
  },
  {
    title: 'Built for families',
    description:
      'Every oil is chosen for real Indian cooking, wellness routines and daily use.',
    icon: Heart,
  },
  {
    title: 'Rooted in tradition',
    description:
      'The brand honors familiar kitchen wisdom while feeling modern and premium.',
    icon: Sprout,
  },
];

const storySteps = [
  'Natural seeds selected with care',
  'Slow cold pressed extraction',
  'Simple filtering and fresh packing',
  'Delivered for everyday family cooking',
];

export function AboutPage() {
  return (
    <>
      <section className="premium-grain relative isolate overflow-hidden bg-forest py-16 text-cream sm:py-20">
        <SeedPatternBackground className="opacity-[0.1]" />
        <OrganicBlob className="-right-16 top-16 h-72 w-72" variant="gold" />
        <div className="page-shell relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase text-gold">
              Our story
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.08] sm:text-6xl">
              Pure, traditional and chemical-free oils for every family kitchen.
            </h1>
            <p className="marathi mt-6 text-2xl font-semibold text-gold">
              शुद्धतेचा विश्वास, आरोग्याची साथ.
            </p>
            <div className="mt-8 rounded-3xl border border-cream/12 bg-cream/10 p-6 text-lg leading-8 text-cream/78 shadow-premium backdrop-blur">
              Asalkar Healthy Hub is built with a simple mission - to bring
              pure, traditional and chemical-free cold pressed oils to every
              family kitchen. We believe healthy food starts with honest
              ingredients, and oil is one of the most important choices a home
              makes every day.
            </div>
          </div>
          <div className="relative grid min-h-[460px] place-items-center">
            <div className="absolute h-[78%] w-[78%] rounded-[42%_58%_48%_52%/52%_40%_60%_48%] bg-gold/18" />
            <KitchenLineArt className="absolute bottom-10 right-8 h-48 w-72 text-gold/28" />
            <OilBottleIllustration
              marathiName="शुद्ध तेल"
              name="Asalkar Cold Pressed Oil"
              size="hero"
              slug="til-oil"
            />
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeader
            description="This is not a grocery app. It is a focused health brand for people who want fewer compromises in everyday food."
            eyebrow="Brand belief"
            title="A premium D2C oil brand with a familiar heart"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <TrustBadge
                description={value.description}
                icon={value.icon}
                key={value.title}
                title={value.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige py-16">
        <div className="page-shell grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-forest/10 bg-white p-8 shadow-soft">
            <SeedPatternBackground className="opacity-[0.08]" />
            <Wheat className="relative text-gold" size={34} />
            <h2 className="relative mt-5 font-display text-4xl font-bold text-forest">
              Made for the kitchen where health begins quietly.
            </h2>
            <div className="relative mt-7 grid gap-4">
              {storySteps.map((step, index) => (
                <div
                  className="flex items-center gap-4 rounded-3xl bg-beige p-4"
                  key={step}
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-bold text-gold">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-forest/75">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Leaf className="text-gold" size={34} />
            <h2 className="mt-5 font-display text-4xl font-bold text-forest">
              Five purposeful oils, one everyday promise.
            </h2>
            <p className="mt-5 leading-8 text-forest/72">
              We focus on sunflower, groundnut, safflower, coconut and til.
              Each one has a role, from daily cooking to traditional seasonal
              wellness. Together, they help a family cook with more trust and
              less compromise.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {products.map((product) => (
                <span
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-forest shadow-soft"
                  key={product.id}
                >
                  {product.name}
                </span>
              ))}
            </div>
            <Link
              className={buttonClassName({
                variant: 'primary',
                size: 'lg',
                className: 'mt-7 rounded-full',
              })}
              to="/products"
            >
              Explore oils
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
