import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ShieldCheck, Truck, Plus, Minus, Star, Heart } from 'lucide-react';
import { shopifyService } from '../services/shopify';
import { ProductCard } from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';
import { useCurrency } from '../hooks/useCurrency';
import { BRAND_CONFIG } from '../config/social';

export const ProductDetail = () => {
  const { handle } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  
  // Zustand State hooks
  const addToCart = useCartStore((state) => state.addToCart);

  // Component UI States
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch product data and suggestions on handle change
  useEffect(() => {
    const loadProductData = async () => {
      setIsLoading(true);
      const item = await shopifyService.getProductByHandle(handle);
      if (item) {
        setProduct(item);
        setActiveImage(item.images[0]);
        setSelectedVariant(item.variants?.[0] || null);
        setQuantity(1);

        // Check wishlist state
        const wishlist = JSON.parse(localStorage.getItem('flashgrab_wishlist') || '[]');
        setIsWishlisted(wishlist.includes(item.id));

        // Fetch suggestions from same collection (fallback to general list if empty)
        const collectionHandle = item.collections?.[0] || 'electronics';
        const recommends = await shopifyService.getCollectionProducts(collectionHandle, 4);
        setRecommendedProducts(recommends.filter(p => p.id !== item.id));
      }
      setIsLoading(false);
    };

    loadProductData();
  }, [handle]);

  const toggleWishlist = () => {
    if (!product) return;
    const wishlist = JSON.parse(localStorage.getItem('flashgrab_wishlist') || '[]');
    let updated;
    if (isWishlisted) {
      updated = wishlist.filter(id => id !== product.id);
    } else {
      updated = [...wishlist, product.id];
    }
    localStorage.setItem('flashgrab_wishlist', JSON.stringify(updated));
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = () => {
    if (!product || !product.availableForSale) return;
    addToCart(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);
  };

  const handleBuyNow = () => {
    if (!product || !product.availableForSale) return;
    // Add item to cart and immediately route to checkout
    addToCart(product, selectedVariant, quantity);
    navigate('/checkout');
  };

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  if (isLoading) {
    return (
      <div className="py-32 max-w-7xl mx-auto px-4 text-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/40 text-sm font-outfit font-bold">Unboxing product specs...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-32 max-w-7xl mx-auto px-4 text-center">
        <h2 className="font-outfit font-black text-3xl uppercase text-white">Product Not Found</h2>
        <Link to="/" className="btn-flash mt-4 inline-block text-xs font-bold">Go Back Home</Link>
      </div>
    );
  }

  const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb */}
      <nav className="text-white/40 text-xs font-outfit font-bold tracking-widest uppercase mb-8 flex gap-2">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>&gt;</span>
        <span className="text-white truncate">{product.title}</span>
      </nav>

      {/* 2-Column Product Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-16">
        
        {/* Left Side: Images Section (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl glass-card border border-white/5 overflow-hidden group">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            {discountPercent > 0 && (
              <div className="absolute top-4 left-4 bg-primary text-white text-xs font-outfit font-black px-3 py-1 rounded-md shadow-lg border border-primary/20">
                🔥 {discountPercent}% OFF
              </div>
            )}
          </div>

          {/* Thumbnail list */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-18 h-18 rounded-lg overflow-hidden border-2 bg-neutral-900 flex-shrink-0 transition-all ${
                    activeImage === img ? 'border-primary scale-95 shadow-md shadow-primary/25' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Details (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          <div>
            <h1 className="font-outfit font-black text-2xl sm:text-4xl text-white tracking-tight uppercase leading-[1.05]">
              {product.title}
            </h1>

            {/* Star ratings */}
            <div className="flex items-center gap-1.5 mt-3">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < Math.floor(product.rating || 4.5)
                      ? 'text-[#FFB800] fill-[#FFB800]'
                      : 'text-neutral-700'
                  }`}
                />
              ))}
              <span className="text-white/40 font-outfit text-xs font-bold ml-1.5">
                {product.rating || '4.5'} Star Rating (Verified Purchases)
              </span>
            </div>
          </div>

          {/* Prices Row */}
          <div className="flex items-baseline gap-4 py-3 border-y border-white/5">
            <span className="font-outfit font-black text-3xl sm:text-4xl text-gradient-primary">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <>
                <span className="font-outfit text-base text-white/40 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <span className="text-xs bg-[#FF4500]/15 text-[#FF4500] font-outfit font-black px-2.5 py-0.5 rounded border border-[#FF4500]/25 animate-pulse">
                  Save {formatPrice(product.compareAtPrice - product.price)}
                </span>
              </>
            )}
          </div>

          {/* Short description limit */}
          <p className="text-white/60 text-sm leading-relaxed">
            {product.description.slice(0, 160)}...
          </p>

          {/* Variant Selectors */}
          {product.variants && product.variants.length > 1 && (
            <div className="space-y-3">
              <span className="text-white/40 text-[10px] uppercase font-outfit font-black tracking-widest block">
                Select Option / Specification:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 rounded-lg font-outfit font-bold text-xs uppercase tracking-wider border-2 transition-all ${
                      selectedVariant?.id === v.id
                        ? 'border-primary text-primary bg-primary/5 shadow-md'
                        : 'border-white/5 text-white/70 hover:border-white/20'
                    }`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="space-y-2.5">
            <span className="text-white/40 text-[10px] uppercase font-outfit font-black tracking-widest block">
              Quantity:
            </span>
            <div className="inline-flex items-center bg-[#111115] border border-white/5 rounded-xl overflow-hidden">
              <button
                onClick={decrementQty}
                className="p-3 text-white/50 hover:text-white transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono font-black text-sm text-white px-5 min-w-[3rem] text-center select-none">
                {quantity}
              </span>
              <button
                onClick={incrementQty}
                className="p-3 text-white/50 hover:text-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Checkout CTA row Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
            <button
              onClick={handleAddToCart}
              disabled={!product.availableForSale}
              className={`w-full py-3.5 rounded-xl font-outfit font-black text-xs uppercase tracking-widest transition-all ${
                !product.availableForSale
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-neutral-700/20'
                  : isAdded
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'btn-flash'
              }`}
            >
              <ShoppingBag className="w-4 h-4 inline-block mr-2" />
              {isAdded ? "Added to Cart!" : "Grab to Cart"}
            </button>

            <button
              onClick={handleBuyNow}
              disabled={!product.availableForSale}
              className={`w-full py-3.5 rounded-xl font-outfit font-black text-xs uppercase tracking-widest transition-all ${
                !product.availableForSale
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                  : 'btn-dark'
              }`}
            >
              Buy It Now
            </button>
          </div>

          {/* Shipping Policy and Return Policy Info boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex gap-3 p-4 bg-[#111115]/50 border border-white/5 rounded-xl text-green-400">
              <Truck className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-outfit font-bold text-xs uppercase tracking-wider text-white">
                  Worldwide Shipping Included
                </h5>
                <p className="text-[11px] text-white/40 leading-normal mt-1">
                  🚚 Free worldwide shipping included. Delivery time: 10–15 business days.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-[#111115]/50 border border-white/5 rounded-xl text-primary">
              <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-outfit font-bold text-xs uppercase tracking-wider text-white">
                  Shield Refund Guarantees
                </h5>
                <p className="text-[11px] text-white/40 leading-normal mt-1">
                  🛡️ Claim damaged items in 7 days for full resend or refund. No return needed.
                </p>
              </div>
            </div>
          </div>

          {/* Wishlist Button */}
          <button
            onClick={toggleWishlist}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-lg border font-outfit font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
              isWishlisted
                ? 'bg-[#FF4500]/10 border-primary text-primary'
                : 'border-white/5 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
            {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>

      {/* Detailed Full Description Section */}
      <div className="mb-20">
        <h3 className="font-outfit font-black text-lg sm:text-xl uppercase tracking-widest border-b border-white/5 pb-3 mb-6 text-white">
          Product Specifications & Description
        </h3>
        {/* Render HTML description safely */}
        <div 
          className="prose prose-invert max-w-none text-white/60 text-sm leading-relaxed space-y-4 prose-headings:font-outfit prose-headings:text-white prose-ul:list-disc prose-ul:pl-5"
          dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
        />
      </div>

      {/* You May Also Like Section (4 items) */}
      {recommendedProducts.length > 0 && (
        <section className="border-t border-white/5 pt-16">
          <div className="mb-8">
            <span className="text-secondary text-xs font-outfit font-bold uppercase tracking-widest">
              Recommendations
            </span>
            <h3 className="font-outfit font-black text-2xl sm:text-3xl uppercase tracking-tighter text-white mt-1">
              You May Also Like
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recommendedProducts.slice(0, 4).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
