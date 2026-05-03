import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  HeartPulse,
  Leaf,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wheat,
} from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { SectionHeader } from '../components/ui/SectionHeader';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { OilDropAnimation } from '../components/visuals/OilDropAnimation';
import { OrganicBlob } from '../components/visuals/OrganicBlob';
import { ProductMark } from '../components/visuals/ProductMark';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { TrustBadge } from '../components/visuals/TrustBadge';
import { useCart } from '../context/CartContext';
import { getProductBySlug, products } from '../data/products';
import { formatCurrency } from '../utils/format';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSizeLabel, setSelectedSizeLabel] = useState(
    product?.sizes[0].label ?? '',
  );

  const selectedSize =
    product?.sizes.find((size) => size.label === selectedSizeLabel) ??
    product?.sizes[0];

  const relatedProducts = useMemo(
    () =>
      products
        .filter((item) => item.slug !== product?.slug)
        .slice(0, 3),
    [product?.slug],
  );

  if (!product || !selectedSize) {
    return (
      <section className="page-shell py-16">
        <Link
          className="inline-flex items-center gap-2 text-sm font-bold"
          to="/products"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>
        <div className="mt-8 rounded-[2rem] border border-forest/10 bg-white p-8 shadow-soft">
          <h1 className="font-display text-3xl font-bold">
            Product not found
          </h1>
          <p className="mt-3 text-forest/70">
            This oil may have moved. Please browse all products.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-shell py-10 sm:py-14">
        <Link
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold text-forest/70 transition hover:text-forest"
          to="/products"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="premium-grain relative isolate overflow-hidden rounded-[2rem] bg-forest p-8 text-cream shadow-premium">
            <SeedPatternBackground className="opacity-[0.1]" />
            <OilDropAnimation count={6} />
            <OrganicBlob className="-right-12 -top-12 h-56 w-56" variant="gold" />
            <OrganicBlob className="-left-16 bottom-8 h-48 w-48" variant="cream" />
            <div className="relative grid min-h-[430px] place-items-center sm:min-h-[560px]">
              <OilBottleIllustration
                className="w-52 sm:w-80 lg:w-[23rem]"
                marathiName={product.marathiName}
                name={product.name}
                slug={product.slug}
                size="hero"
              />
              <div className="absolute left-5 top-5 rounded-full border border-gold/35 bg-cream px-4 py-2 text-xs font-extrabold uppercase text-forest shadow-soft">
                {product.badge}
              </div>
              <div className="absolute bottom-5 right-5 rounded-3xl border border-cream/12 bg-cream/10 p-4 backdrop-blur">
                <ProductMark slug={product.slug} className="h-16 w-16" />
              </div>
            </div>
          </div>

          <div>
            <span className="rounded-full bg-forest px-4 py-2 text-xs font-bold uppercase text-gold">
              {product.badge}
            </span>
            <p className="marathi mt-6 text-2xl font-semibold text-gold">
              {product.marathiName}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold text-forest sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 text-lg leading-8 text-forest/72">
              {product.longDescription}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <TrustBadge
                description="no refining"
                icon={ShieldCheck}
                title="Chemical Free"
              />
              <TrustBadge
                description="natural source"
                icon={Wheat}
                title="Seed Based"
              />
              <TrustBadge
                description="small batches"
                icon={PackageCheck}
                title="Fresh Batch"
              />
            </div>

            <div className="mt-7 rounded-[2rem] border border-forest/10 bg-white p-5 shadow-soft">
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block text-sm font-bold text-forest">
                    Select Size
                  </span>
                  <select
                    className="focus-ring h-12 w-full rounded-full border border-forest/15 bg-cream px-4 text-sm font-bold text-forest"
                    onChange={(event) =>
                      setSelectedSizeLabel(event.target.value)
                    }
                    value={selectedSize.label}
                  >
                    {product.sizes.map((size) => (
                      <option key={size.label} value={size.label}>
                        {size.label} - {formatCurrency(size.price)}
                      </option>
                    ))}
                  </select>
                </label>
                <div>
                  <span className="mb-2 block text-sm font-bold text-forest">
                    Quantity
                  </span>
                  <QuantitySelector value={quantity} onChange={setQuantity} />
                </div>
              </div>
              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-forest/10 pt-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm text-forest/60">Selected price</p>
                  <p className="text-2xl font-extrabold text-forest">
                    {formatCurrency(selectedSize.price * quantity)}
                  </p>
                </div>
                <Button
                  buttonSize="lg"
                  className="rounded-full"
                  onClick={() => addItem(product, selectedSize, quantity)}
                >
                  <ShoppingBag size={18} />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-beige py-14">
        <div className="page-shell grid gap-8 lg:grid-cols-3">
          <article className="rounded-[2rem] border border-forest/10 bg-white p-6 shadow-soft">
            <HeartPulse className="text-gold" size={26} />
            <h2 className="mt-4 font-display text-2xl font-bold">Benefits</h2>
            <ul className="mt-4 grid gap-3">
              {product.benefits.map((benefit) => (
                <li
                  className="flex gap-2 text-sm leading-6 text-forest/72"
                  key={benefit}
                >
                  <CheckCircle2 className="mt-1 shrink-0 text-gold" size={16} />
                  {benefit}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-[2rem] border border-forest/10 bg-white p-6 shadow-soft">
            <Sparkles className="text-gold" size={26} />
            <h2 className="mt-4 font-display text-2xl font-bold">Usage</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.usage.map((usage) => (
                <span
                  className="rounded-full bg-cream px-3 py-2 text-sm font-semibold text-forest"
                  key={usage}
                >
                  {usage}
                </span>
              ))}
            </div>
          </article>
          <article className="rounded-[2rem] border border-forest/10 bg-white p-6 shadow-soft">
            <Leaf className="text-gold" size={26} />
            <h2 className="mt-4 font-display text-2xl font-bold">
              Why this oil
            </h2>
            <ul className="mt-4 grid gap-3">
              {product.whyThisOil.map((point) => (
                <li className="text-sm leading-6 text-forest/72" key={point}>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="page-shell py-14">
        <SectionHeader
          eyebrow="Related products"
          title="Continue your healthy oil rotation"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
