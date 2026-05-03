import { Link } from 'react-router-dom';
import { ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';
import { buttonClassName } from '../ui/buttonStyles';

type OrderSummaryProps = {
  showCheckoutButton?: boolean;
};

export function OrderSummary({ showCheckoutButton = false }: OrderSummaryProps) {
  const { subtotal, delivery, total, itemCount } = useCart();

  return (
    <aside className="rounded-[2rem] border border-forest/10 bg-white p-5 shadow-soft">
      <h2 className="font-display text-2xl font-bold text-forest">
        Order Summary
      </h2>
      <div className="mt-5 grid gap-3 text-sm">
        <div className="flex items-center justify-between text-forest/70">
          <span>Items</span>
          <span>{itemCount}</span>
        </div>
        <div className="flex items-center justify-between text-forest/70">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-forest/70">
          <span>Delivery</span>
          <span>{delivery === 0 ? 'Free' : formatCurrency(delivery)}</span>
        </div>
        <div className="border-t border-forest/10 pt-4">
          <div className="flex items-center justify-between text-lg font-extrabold text-forest">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 rounded-3xl bg-beige p-4 text-sm text-forest/72">
        <div className="flex gap-2">
          <Truck className="mt-0.5 shrink-0 text-gold" size={17} />
          <span>Home delivery available. Free delivery above ₹1,499.</span>
        </div>
        <div className="flex gap-2">
          <ShieldCheck className="mt-0.5 shrink-0 text-gold" size={17} />
          <span>Order confirmation happens directly on WhatsApp.</span>
        </div>
      </div>

      {showCheckoutButton ? (
        <Link
          className={buttonClassName({
            variant: 'primary',
            full: true,
            className: 'mt-5 rounded-full',
          })}
          to="/checkout"
        >
          Proceed to Checkout
        </Link>
      ) : null}
    </aside>
  );
}
