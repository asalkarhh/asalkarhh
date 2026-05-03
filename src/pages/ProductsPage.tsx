import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { KitchenLineArt } from '../components/visuals/KitchenLineArt';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { OrganicBlob } from '../components/visuals/OrganicBlob';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { products } from '../data/products';

const filters = [
  'All',
  'Daily Cooking',
  'Wellness',
  'Traditional',
  'Hair & Skin',
  'Winter Use',
];

export function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        [product.name, product.marathiName, product.shortDescription, product.badge]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesFilter =
        activeFilter === 'All' ||
        product.category === activeFilter ||
        product.usage.some((usage) =>
          usage
            .toLowerCase()
            .includes(activeFilter.toLowerCase().replace(' & ', ' ')),
        ) ||
        (activeFilter === 'Hair & Skin' &&
          product.usage.some((usage) =>
            ['hair', 'skincare'].some((word) =>
              usage.toLowerCase().includes(word),
            ),
          ));

      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, searchTerm]);

  return (
    <section className="page-shell py-12 sm:py-16">
      <div className="premium-grain relative isolate overflow-hidden rounded-[2rem] bg-forest p-6 text-cream shadow-premium sm:p-8">
        <SeedPatternBackground className="opacity-[0.1]" />
        <OrganicBlob className="-right-12 -top-16 h-56 w-56" variant="gold" />
        <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            className="[&_h2]:text-cream [&_p]:text-cream/72"
            description="Browse pure cold pressed oils by cooking style, wellness need and family routine."
            eyebrow="Shop Oils"
            title="Choose your daily oil ritual"
          />
          <div className="relative hidden min-h-56 items-end justify-end lg:flex">
            <KitchenLineArt className="absolute inset-y-0 left-0 w-72 text-gold/22" />
            {products.slice(0, 3).map((product, index) => (
              <OilBottleIllustration
                animate={index === 1}
                className={index === 1 ? 'z-20 -mx-4' : 'z-10 -mx-5 scale-90'}
                key={product.id}
                marathiName={product.marathiName}
                name={product.name}
                size="card"
                slug={product.slug}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest/45"
            size={18}
          />
          <input
            className="focus-ring h-12 w-full rounded-full border border-forest/15 bg-white pl-11 pr-4 text-sm font-medium text-forest placeholder:text-forest/40"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search sunflower, til, cooking..."
            type="search"
            value={searchTerm}
          />
        </label>
        <div className="flex items-center gap-2 rounded-full border border-forest/15 bg-white px-4">
          <SlidersHorizontal size={18} />
          <select
            className="focus-ring h-12 bg-transparent text-sm font-bold text-forest"
            onChange={(event) => setActiveFilter(event.target.value)}
            value={activeFilter}
          >
            {filters.map((filter) => (
              <option key={filter} value={filter}>
                {filter}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-[2rem] border border-forest/10 bg-white p-8 text-center shadow-soft">
          <OilBottleIllustration
            animate={false}
            className="mx-auto"
            name="Cold Pressed Oil"
            size="mini"
            slug="groundnut-oil"
          />
          <p className="mt-4 font-display text-2xl font-bold text-forest">
            No oils found
          </p>
          <p className="mt-2 text-forest/65">
            Try another search or filter. The kitchen shelf is small but mighty.
          </p>
        </div>
      ) : null}
    </section>
  );
}
