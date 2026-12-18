import { useState, useMemo, useRef } from 'react';
import { Eye, MessageCircle, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { getWhatsAppUrl } from '../data/brand';
import ImageWithFallback from './ImageWithFallback';
import ProductModal from './ProductModal';

export default function ProductsSection({ onEnquireProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedVariants, setSelectedVariants] = useState({});
  const productsSliderRef = useRef(null);

  const slideProducts = (direction) => {
    if (!productsSliderRef.current) return;
    const amount = productsSliderRef.current.clientWidth * 0.85;
    productsSliderRef.current.scrollBy({
      left: direction * amount,
      behavior: 'smooth',
    });
  };

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const getActiveVariant = (product) => {
    const variants = product.variants?.length
      ? product.variants
      : [{ label: product.packSize, price: product.price }];
    const idx = selectedVariants[product.id] ?? 0;
    return variants[idx] || variants[0];
  };

  return (
    <section id="products" className="py-20 bg-sandalwood">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-turmeric-dark">
            <Sparkles className="w-3.5 h-3.5" />
            Therapeutic Divisions &amp; Formulations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
            Specialized Ayurvedic Products
          </h2>
          <p className="text-charcoal-muted text-sm sm:text-base">
            Explore our complete range across Diabetic Care, Gut &amp; Liver Detox, Men&apos;s
            Vitality, Women&apos;s Hormonal Care, Herbal Skin Care, and Thyroid Balance.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2.5 mb-12"
          role="tablist"
          aria-label="Product categories"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-forest text-sandalwood shadow-md'
                    : 'bg-white text-charcoal border border-turmeric/30 hover:border-forest hover:text-forest'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Desktop Carousel Controls */}
        <div className="hidden lg:flex justify-end gap-3 mb-5">
          <button
            type="button"
            onClick={() => slideProducts(-1)}
            aria-label="Previous products"
            className="w-11 h-11 rounded-full border border-forest/30 text-forest hover:bg-forest hover:text-white transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => slideProducts(1)}
            aria-label="Next products"
            className="w-11 h-11 rounded-full border border-forest/30 text-forest hover:bg-forest hover:text-white transition-colors flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Grid / Desktop Horizontal Carousel */}
        <div
          ref={productsSliderRef}
          className="grid sm:grid-cols-2 lg:flex lg:overflow-x-auto lg:snap-x lg:snap-mandatory lg:scroll-smooth lg:gap-8 lg:pb-5 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden gap-8"
        >
          {filteredProducts.map((product) => {
            const variants = product.variants?.length
              ? product.variants
              : [{ label: product.packSize, price: product.price }];
            const activeVariantIdx = selectedVariants[product.id] ?? 0;
            const activeVariant = getActiveVariant(product);

            const whatsappUrl = getWhatsAppUrl(
              `Hello Vedas Ananda, I would like to enquire about ${product.name} (${activeVariant.label}${activeVariant.price != null ? ` - MRP ₹${activeVariant.price}` : ''}).`
            );

            return (
              <article
                key={product.id}
                className="group flex flex-col rounded-3xl bg-white border border-turmeric/25 overflow-hidden shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 lg:flex-none lg:w-[calc((100%-4rem)/3)] lg:snap-start"
              >
                {/* Image Wrapper */}
                <div className="relative aspect-square overflow-hidden bg-[#F4EFE6]">
                  <ImageWithFallback
                    src={product.image}
                    fallbackSrc={product.fallbackImage}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={product.name}
                  />
                  {product.badge && (
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-forest/95 text-turmeric text-xs font-semibold shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-sandalwood/95 text-forest text-xs font-semibold shadow-sm">
                    {activeVariant.label}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex-1 flex flex-col p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-turmeric-dark">
                    {product.division || product.category}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-forest mt-1">
                    {product.name}
                  </h3>
                  <p className="text-xs font-medium text-charcoal-muted mt-0.5">
                    {product.subtitle}
                  </p>

                  <p className="text-sm text-charcoal-muted leading-relaxed mt-3 line-clamp-2">
                    {product.shortDescription}
                  </p>

                  {/* Pack Variant Switcher (when multiple SKUs exist like Capsules / Powder) */}
                  {variants.length > 1 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {variants.map((variant, idx) => (
                        <button
                          key={variant.label}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({ ...prev, [product.id]: idx }))
                          }
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition-colors ${
                            idx === activeVariantIdx
                              ? 'bg-forest text-sandalwood'
                              : 'bg-sandalwood text-forest border border-turmeric/35 hover:border-forest'
                          }`}
                        >
                          {variant.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Key Herbs Chips */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {product.keyHerbs.slice(0, 3).map((herb) => (
                      <span
                        key={herb}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-sandalwood text-forest border border-turmeric/25"
                      >
                        {herb}
                      </span>
                    ))}
                  </div>

                  {/* Price & Actions */}
                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-turmeric/20">
                      <div className="flex items-baseline gap-2">
                        {activeVariant.price != null ? (
                          <>
                            <span className="text-xs font-semibold text-charcoal-muted">MRP</span>
                            <span className="text-2xl font-bold text-forest">
                              ₹{activeVariant.price.toLocaleString('en-IN')}
                            </span>
                          </>
                        ) : (
                          <span className="text-lg font-bold text-forest">Price on Request</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onEnquireProduct(`${product.name} (${activeVariant.label})`)
                        }
                        className="text-xs font-semibold text-turmeric-dark hover:text-forest underline underline-offset-4"
                      >
                        Enquire Form
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-forest/30 text-forest text-xs sm:text-sm font-semibold hover:bg-forest/5 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-forest text-sandalwood text-xs sm:text-sm font-semibold hover:bg-forest-light transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-turmeric" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onEnquireProduct={onEnquireProduct}
      />
    </section>
  );
}
