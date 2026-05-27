import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { shopifyService } from '../services/shopify';
import { ProductCard } from '../components/ProductCard';

export const Category = () => {
  const { handle } = useParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCategoryProducts = async () => {
      setIsLoading(true);
      // Fetch 12 items from the selected collection handle
      const items = await shopifyService.getCollectionProducts(handle, 12);
      setProducts(items);
      setIsLoading(false);
    };

    loadCategoryProducts();
  }, [handle]);

  // Map collection handle to friendly names
  const categoryNames = {
    electronics: 'Electronics',
    'home-kitchen': 'Home & Kitchen',
    fashion: 'Fashion',
    'beauty-personal-care': 'Beauty & Personal Care',
    gaming: 'Gaming',
    'sports-fitness': 'Sports & Fitness',
    'toys-kids': 'Toys & Kids'
  };

  const title = categoryNames[handle] || (handle ? handle.replace(/-/g, ' ') : 'Products');

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh]">
      
      {/* Breadcrumb */}
      <nav className="text-white/40 text-xs font-outfit font-bold tracking-widest uppercase mb-6 flex gap-2">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>&gt;</span>
        <span className="text-white">{title}</span>
      </nav>

      {/* Header */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-[#FF4500] text-xs font-outfit font-bold uppercase tracking-widest">
            Collection Catalog
          </span>
          <h1 className="font-outfit font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white mt-1">
            {title}
          </h1>
        </div>
        <div className="text-white/40 font-outfit text-xs font-bold bg-[#111115] border border-white/5 px-3 py-1.5 rounded-full">
          {products.length} Products Found
        </div>
      </div>

      {/* Product Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-[3/4] rounded-xl bg-white/5 animate-pulse border border-white/5" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-[#111115]/30 rounded-2xl border border-white/5">
          <p className="text-white/40 text-sm font-outfit font-bold">No products found in this category.</p>
          <Link to="/" className="btn-flash mt-4 inline-block text-xs">Back to Home</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
