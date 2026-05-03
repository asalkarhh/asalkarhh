import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';
import { OilBottleIllustration } from '../visuals/OilBottleIllustration';
import { ProductMark } from '../visuals/ProductMark';
import { SeedPatternBackground } from '../visuals/SeedPatternBackground';
import { Button } from '../ui/Button';
import { buttonClassName } from '../ui/buttonStyles';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const { addItem } = useCart();

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-soft"
      transition={{ duration: 0.28 }}
      whileHover={{ y: -7 }}
    >
      <div className="relative isolate min-h-[280px] overflow-hidden bg-beige p-5">
        <SeedPatternBackground />
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/24 blur-2xl" />
        <div className="absolute bottom-3 left-3 h-24 w-24 rounded-full bg-forest/10 blur-xl" />
        <span className="absolute left-4 top-4 rounded-full border border-gold/35 bg-forest px-3 py-1 text-xs font-extrabold uppercase text-gold shadow-soft">
          {product.badge}
        </span>
        <div className="absolute right-4 top-4 rounded-2xl bg-cream/80 p-2 text-wood shadow-soft backdrop-blur">
          <ProductMark slug={product.slug} className="h-11 w-11" />
        </div>
        <Link
          className="relative z-10 mt-7 block"
          to={`/products/${product.slug}`}
        >
          <OilBottleIllustration
            marathiName={product.marathiName}
            name={product.name}
            slug={product.slug}
            size="card"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/products/${product.slug}`}>
          <p className="marathi text-lg font-semibold text-gold">
            {product.marathiName}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-forest">
            {product.name}
          </h3>
        </Link>
        <p className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold uppercase text-forest/70">
          <Sparkles size={15} className="text-gold" />
          Chemical-free daily oil
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-forest/68">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {product.benefits.slice(0, 2).map((benefit) => (
            <span
              className="rounded-full bg-beige px-3 py-1.5 text-[0.72rem] font-bold text-forest/76"
              key={benefit}
            >
              {benefit}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-3 border-t border-forest/10 pt-4">
          <label className="sr-only" htmlFor={`${product.id}-size`}>
            Select size
          </label>
          <select
            className="focus-ring h-11 rounded-full border border-forest/15 bg-cream px-4 text-sm font-semibold text-forest"
            id={`${product.id}-size`}
            onChange={(event) => {
              const nextSize = product.sizes.find(
                (size) => size.label === event.target.value,
              );
              if (nextSize) {
                setSelectedSize(nextSize);
              }
            }}
            value={selectedSize.label}
          >
            {product.sizes.map((size) => (
              <option key={size.label} value={size.label}>
                {size.label}
              </option>
            ))}
          </select>
          <p className="font-extrabold text-forest">
            {formatCurrency(selectedSize.price)}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Link
            className={buttonClassName({
              variant: 'outline',
              size: 'sm',
              className: 'h-11 rounded-full',
            })}
            to={`/products/${product.slug}`}
          >
            <Eye size={16} />
            Details
          </Link>
          <Button
            buttonSize="sm"
            className="h-11 rounded-full"
            onClick={() => addItem(product, selectedSize)}
          >
            <ShoppingBag size={16} />
            Add
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
