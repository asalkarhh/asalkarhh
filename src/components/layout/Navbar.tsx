import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, Menu, ShoppingBag, X } from 'lucide-react';
import clsx from 'clsx';
import { useCart } from '../../context/CartContext';
import { buttonClassName } from '../ui/buttonStyles';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/80 shadow-[0_14px_45px_rgba(31,58,46,0.08)] backdrop-blur-2xl">
      <nav className="page-shell flex h-20 items-center justify-between gap-4">
        <Link
          className="focus-ring flex items-center gap-3 rounded-md"
          to="/"
          onClick={() => setIsOpen(false)}
        >
          <span className="grid h-11 w-11 place-items-center rounded-md bg-forest text-gold shadow-soft">
            <Leaf size={22} />
          </span>
          <span>
            <span className="block font-display text-[1.35rem] font-bold leading-5 text-forest">
              Asalkar
            </span>
            <span className="block text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-wood">
              Healthy Hub
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 rounded-full border border-forest/10 bg-white/62 px-5 py-3 shadow-soft lg:flex">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                clsx(
                  'focus-ring rounded-md text-sm font-semibold text-forest/70 transition hover:text-forest',
                  isActive && 'text-forest',
                )
              }
              key={item.href}
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            aria-label={`Cart with ${itemCount} items`}
            className="focus-ring relative grid h-11 w-11 place-items-center rounded-md border border-forest/15 bg-white text-forest transition hover:border-gold"
            to="/cart"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 ? (
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-md bg-gold px-1 text-xs font-extrabold text-forest">
                {itemCount}
              </span>
            ) : null}
          </Link>
          <Link
            className={buttonClassName({
              variant: 'primary',
              size: 'sm',
              className: 'hidden sm:inline-flex',
            })}
            to="/products"
          >
            Shop Oils
          </Link>
          <button
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="focus-ring grid h-11 w-11 place-items-center rounded-md border border-forest/15 bg-white text-forest lg:hidden"
            onClick={() => setIsOpen((current) => !current)}
            type="button"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen ? (
        <div className="border-t border-forest/10 bg-cream lg:hidden">
          <div className="page-shell grid gap-2 py-4">
            {navItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  clsx(
                    'rounded-md px-3 py-3 text-sm font-semibold text-forest/75',
                    isActive ? 'bg-forest text-cream' : 'bg-white',
                  )
                }
                key={item.href}
                onClick={() => setIsOpen(false)}
                to={item.href}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
