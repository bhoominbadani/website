import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInUp, SlideInLeft, SectionLabel } from './AnimationWrappers';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORIES = ['All', 'Technical Outerwear', 'Activewear & Performance', 'Sustainable Childrenswear', 'High Fashion'];

const complexityToWidth = {
  'Low': 20,
  'Medium': 40,
  'Moderate': 50,
  'High': 65,
  'Very High': 82,
  'Highest': 100,
};

const HeroProductsSection = () => {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (e) {
      console.error('Failed to fetch products', e);
    } finally {
      setLoading(false);
    }
  };

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  const currentProduct = filtered[currentIndex];
  const total = filtered.length;

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % total);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  if (loading) return null;

  return (
    <section id="products" data-testid="products-section" className="section-light relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SlideInLeft>
          <SectionLabel number="05" title="Hero Products" light />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold text-[#18181b] leading-tight mb-4">
            Engineering Under the <span className="text-[#C41E3A] italic">Seams.</span>
          </h2>
          <p className="text-[#18181b]/50 text-base max-w-xl mb-10">
            Every garment is an engineering problem solved. Browse by category — from military-spec outerwear to laser-cut activewear to sustainable children's collections.
          </p>
        </FadeInUp>

        {/* Category filters */}
        <FadeInUp delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat) => {
              const count = cat === 'All' ? products.length : products.filter(p => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`product-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                  className={`flex items-center gap-3 px-5 py-3 border transition-all duration-300 ${
                    activeCategory === cat
                      ? 'border-[#C41E3A] bg-[#C41E3A]/5 text-[#18181b]'
                      : 'border-[#18181b]/10 text-[#18181b]/50 hover:border-[#18181b]/30'
                  }`}
                >
                  <span className="text-sm">{cat}</span>
                  {count > 0 && <span className="font-mono text-xs text-[#C41E3A]">{count}</span>}
                  <ChevronRight size={14} className="text-[#18181b]/30" />
                </button>
              );
            })}
          </div>
        </FadeInUp>

        {/* Product Carousel */}
        {currentProduct && (
          <FadeInUp delay={0.2}>
            <div className="relative bg-white border border-[#18181b]/5 overflow-hidden" data-testid="product-carousel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProduct.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 lg:grid-cols-2"
                >
                  {/* Left: Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    {/* Breadcrumb */}
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C41E3A] mb-4 block">
                      {currentProduct.category} / {currentProduct.subcategory}
                    </span>

                    <h3 className="font-heading text-2xl md:text-4xl font-semibold text-[#18181b] mb-4 leading-tight">
                      {currentProduct.name}
                    </h3>
                    <p className="text-[#18181b]/60 text-sm leading-relaxed mb-8">
                      {currentProduct.description}
                    </p>

                    {/* Tech specs grid */}
                    {currentProduct.specs && Object.keys(currentProduct.specs).length > 0 && (
                      <div className="grid grid-cols-2 gap-px bg-[#18181b]/5 mb-6" data-testid="product-specs-grid">
                        {Object.entries(currentProduct.specs).map(([key, val], i) => (
                          <div key={i} className="bg-[#f4f4f5] p-4">
                            <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-[#18181b]/30 block mb-1">{key}</span>
                            <span className="text-[#18181b] text-xs font-medium leading-snug">{val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tags */}
                    {currentProduct.tags && currentProduct.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6" data-testid="product-tags">
                        {currentProduct.tags.map((tag, i) => (
                          <span
                            key={i}
                            className={`font-mono text-[9px] tracking-[0.08em] uppercase px-3 py-1.5 ${
                              i < 2
                                ? 'bg-[#C41E3A] text-white'
                                : 'border border-[#18181b]/15 text-[#18181b]/60'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Complexity */}
                    <div className="flex items-center gap-4" data-testid="product-complexity">
                      <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#18181b]/40">Complexity</span>
                      <div className="flex-1 max-w-[200px] h-1.5 rounded-full bg-[#18181b]/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-[#C41E3A]"
                          initial={{ width: 0 }}
                          animate={{ width: `${complexityToWidth[currentProduct.complexity] || 50}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                      <span className="font-mono text-xs text-[#C41E3A] font-medium">{currentProduct.complexity}</span>
                    </div>
                  </div>

                  {/* Right: Image */}
                  <div className="relative aspect-square lg:aspect-auto bg-[#f0ece8] flex items-center justify-center overflow-hidden">
                    <img
                      src={currentProduct.image_url}
                      alt={currentProduct.name}
                      className="w-full h-full object-cover"
                      data-testid="product-image"
                    />
                    {/* Top-right badges */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {currentProduct.tags && currentProduct.tags[0] && (
                        <span className="bg-[#C41E3A] text-white font-mono text-[9px] tracking-[0.1em] uppercase px-3 py-1.5">
                          {currentProduct.tags[0]}
                        </span>
                      )}
                    </div>
                    {/* Large number */}
                    <span className="absolute bottom-4 right-6 font-heading text-[8rem] font-light text-[#18181b]/5 leading-none">
                      {String(currentIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              {total > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    data-testid="product-prev"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur border border-[#18181b]/10 flex items-center justify-center hover:bg-white transition-colors z-10"
                  >
                    <ChevronLeft size={18} className="text-[#18181b]" />
                  </button>
                  <button
                    onClick={goNext}
                    data-testid="product-next"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur border border-[#18181b]/10 flex items-center justify-center hover:bg-white transition-colors z-10"
                  >
                    <ChevronRight size={18} className="text-[#18181b]" />
                  </button>
                </>
              )}
            </div>

            {/* Pagination */}
            {total > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6" data-testid="product-pagination">
                <div className="flex gap-1.5">
                  {filtered.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIndex(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === currentIndex ? 'w-8 bg-[#C41E3A]' : 'w-1.5 bg-[#18181b]/15'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-[#18181b]/40 ml-4">
                  <span className="text-[#C41E3A] font-medium">{String(currentIndex + 1).padStart(2, '0')}</span>
                  {' / '}
                  {String(total).padStart(2, '0')}
                </span>
              </div>
            )}
          </FadeInUp>
        )}
      </div>
      <div className="section-number">05</div>
    </section>
  );
};

export default HeroProductsSection;
