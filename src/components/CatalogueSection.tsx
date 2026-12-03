import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  FURNITURE_CATEGORIES,
  TAJ_BUSINESS,
  TAJ_CATALOGUE,
  type FurnitureCategory,
  type FurnitureProduct,
} from '../data/tajBusiness';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  filterCatalogueItems,
} from '../utils/furnitureCatalog';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CatalogueSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FurnitureCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<FurnitureProduct | null>(null);
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  const filteredProducts = useMemo(
    () => filterCatalogueItems(TAJ_CATALOGUE, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  useEffect(() => {
    if (activeProduct) {
      setSelectedFinish(activeProduct.finishes[0] ?? '');
    }
  }, [activeProduct]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="catalogue" className="py-20 sm:py-28 bg-[#F6F3EC] border-b border-[#1C1713]/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5E5245]">
              Furniture Catalogue
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#1C1713] text-balance">
              Crafted pieces for every room.
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#4A3F35] max-w-md leading-relaxed">
            Each piece is available in custom dimensions and wood finishes. Enquire directly on WhatsApp for showroom availability and bespoke sizing.
          </p>
        </div>

        {/* Category Filter Tabs + Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#1C1713]/12">
          <div
            role="tablist"
            aria-label="Filter furniture by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FURNITURE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C1713] ${
                    isSelected
                      ? 'bg-[#1C1713] text-[#F6F3EC]'
                      : 'bg-[#EAE4D7]/70 text-[#4A3F35] hover:bg-[#EAE4D7] hover:text-[#1C1713]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-64">
              <label htmlFor="catalogue-search" className="sr-only">
                Search furniture catalogue
              </label>
              <Search
                className="w-4 h-4 text-[#6E6254] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, teak, wardrobes..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/80 border border-[#1C1713]/15 text-sm text-[#1C1713] placeholder:text-[#7B6F61] focus:outline-none focus:border-[#1C1713]"
              />
            </div>

            <span
              className="hidden sm:inline text-xs text-[#6E6254] tabular-nums whitespace-nowrap shrink-0"
              aria-live="polite"
            >
              {filteredProducts.length} of {TAJ_CATALOGUE.length}
            </span>
          </div>
        </div>

        {/* Catalogue Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#EAE4D7]/40 mt-10 border border-[#1C1713]/10 px-6">
            <p className="text-lg font-semibold text-[#1C1713]">
              No matching pieces found
            </p>
            <p className="mt-2 text-sm text-[#4A3F35]">
              Try clearing your filter or message us on WhatsApp for custom-built furniture.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 bg-[#1C1713] text-[#F6F3EC] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#3E4234] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="catalogue-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((product, index) => {
              const whatsappUrl = buildWhatsAppUrl(
                TAJ_BUSINESS.whatsappDigits,
                buildProductEnquiryMessage(product.name, product.category)
              );

              return (
                <motion.article
                  key={product.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group bg-white border border-[#1C1713]/10 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4D7]">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          product.imageFocusClass ?? 'object-center'
                        }`}
                      />
                    </div>

                    <div className="p-6">
                      <p className="text-xs text-[#6E6254]">
                        <span>{product.category}</span>{' '}
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>{' '}
                        <span>Custom Sizing Available</span>
                      </p>

                      <h3 className="mt-2 text-lg font-semibold text-[#1C1713] tracking-[-0.01em]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#4A3F35]">
                        {product.summary}
                      </p>

                      <p className="mt-3 text-xs text-[#6E6254]">{product.materials}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#1C1713]/8 flex items-center justify-between gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1C1713] text-[#F6F3EC] hover:bg-[#3E4234] text-xs font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="inline-flex items-center gap-1 px-3 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#4A3F35] hover:text-[#1C1713] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Product Detail Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1713]/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveProduct(null);
            }
          }}
        >
          <div className="relative w-full max-w-3xl bg-[#F6F3EC] border border-[#1C1713]/15 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label={`Close ${activeProduct.name} details`}
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#1C1713]/85 text-white flex items-center justify-center hover:bg-[#1C1713] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-6 aspect-[4/3] md:aspect-auto bg-[#EAE4D7]">
              <SafeImage
                src={activeProduct.image}
                alt={activeProduct.imageAlt}
                fallbackTitle={activeProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#6E6254] uppercase tracking-[0.14em]">
                  {activeProduct.category}
                </p>

                <h3
                  id="product-modal-title"
                  className="mt-2 text-2xl font-semibold text-[#1C1713] tracking-[-0.01em]"
                >
                  {activeProduct.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4A3F35]">
                  {activeProduct.summary}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5E5245]">
                  {activeProduct.craftsmanshipNote}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1713]">
                    Select Preferred Finish
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProduct.finishes.map((finish) => {
                      const active = selectedFinish === finish;
                      return (
                        <button
                          key={finish}
                          type="button"
                          onClick={() => setSelectedFinish(finish)}
                          className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1C1713] text-[#F6F3EC] border-[#1C1713]'
                              : 'bg-white text-[#4A3F35] border-[#1C1713]/20 hover:border-[#1C1713]'
                          }`}
                        >
                          {finish}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#1C1713]/12 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    TAJ_BUSINESS.whatsappDigits,
                    buildProductEnquiryMessage(
                      activeProduct.name,
                      activeProduct.category,
                      selectedFinish
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#1C1713] text-[#F6F3EC] hover:bg-[#3E4234] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={TAJ_BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center w-full py-2.5 px-5 text-xs font-medium text-[#4A3F35] hover:text-[#1C1713]"
                >
                  Or call showroom: {TAJ_BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
