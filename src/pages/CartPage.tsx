import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { OrderSummary } from '../components/cart/OrderSummary';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { buttonClassName } from '../components/ui/buttonStyles';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { OrganicBlob } from '../components/visuals/OrganicBlob';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/format';

export function CartPage() {
  const { items, removeItem, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <section className="page-shell py-16">
        <div className="premium-grain relative isolate mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-forest/10 bg-white p-8 text-center shadow-premium">
          <SeedPatternBackground className="opacity-[0.08]" />
          <OrganicBlob className="-right-16 -top-16 h-56 w-56" variant="gold" />
          <div className="relative">
            <OilBottleIllustration
              animate={false}
              className="mx-auto"
              name="Asalkar Oil"
              size="card"
              slug="groundnut-oil"
            />
            <span className="mx-auto mt-3 grid h-14 w-14 place-items-center rounded-full bg-forest text-gold">
              <ShoppingBag size={25} />
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold text-forest">
              Your cart is empty
            </h1>
            <p className="mx-auto mt-3 max-w-lg leading-7 text-forest/70">
              Add pure cold pressed oils and your WhatsApp order will be ready
              in seconds.
            </p>
            <Link
              className={buttonClassName({
                variant: 'primary',
                size: 'lg',
                className: 'mt-7 rounded-full',
              })}
              to="/products"
            >
              Shop Oils
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell py-12 sm:py-16">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase text-gold">Your Cart</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-forest sm:text-5xl">
          Review your order
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="grid gap-4">
          {items.map((item) => (
            <article
              className="grid gap-4 rounded-[2rem] border border-forest/10 bg-white p-4 shadow-soft sm:grid-cols-[112px_1fr_auto] sm:items-center"
              key={item.key}
            >
              <Link
                className="relative isolate overflow-hidden rounded-3xl bg-beige p-2"
                to={`/products/${item.slug}`}
              >
                <SeedPatternBackground className="opacity-[0.08]" />
                <OilBottleIllustration
                  animate={false}
                  marathiName={item.marathiName}
                  name={item.name}
                  size="mini"
                  slug={item.slug}
                />
              </Link>
              <div>
                <Link to={`/products/${item.slug}`}>
                  <p className="marathi font-semibold text-gold">
                    {item.marathiName}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-forest">
                    {item.name}
                  </h2>
                </Link>
                <p className="mt-1 text-sm font-semibold text-forest/62">
                  {item.size.label} - {formatCurrency(item.size.price)}
                </p>
                <button
                  className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md text-sm font-bold text-wood transition hover:text-forest"
                  onClick={() => removeItem(item.key)}
                  type="button"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>
              <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
                <QuantitySelector
                  value={item.quantity}
                  onChange={(quantity) => updateQuantity(item.key, quantity)}
                />
                <p className="mt-0 text-lg font-extrabold text-forest sm:mt-4">
                  {formatCurrency(item.size.price * item.quantity)}
                </p>
              </div>
            </article>
          ))}
        </div>

        <OrderSummary showCheckoutButton />
      </div>
    </section>
  );
}
