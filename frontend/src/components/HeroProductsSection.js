import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInUp, SectionLabel, AccentLine } from './AnimationWrappers';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORIES = ['All', 'Technical Outerwear', 'Activewear & Performance', 'Sustainable Childrenswear', 'High Fashion'];

const complexityToWidth = { 'Low': 20, 'Medium': 40, 'Moderate': 50, 'High': 65, 'Very High': 82, 'Highest': 100 };

const HeroProductsSection = () => {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (e) { console.error('Failed to fetch products', e); }
    finally { setLoading(false); }
  };

  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  const currentProduct = filtered[currentIndex];
  const total = filtered.length;

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % total);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => { setCurrentIndex(0); }, [activeCategory]);

  if (loading) return null;

  return (
    <section id="products" data-testid="products-section" className="relative overflow-hidden" style={{ background: '#F5F0EB', padding: '70px 0 50px' }}>
      <div className="container-main">
        <SectionLabel number="05" title="Hero Products" />
        <FadeInUp>
          <AccentLine />
          <h2 className="font-display mb-3" style={{ fontSize: '2.8rem', fontWeight: 700, color: '#1C1C1E' }}>
            Engineering Under the <span style={{ color: '#C8102E' }}>Seams.</span>
          </h2>
          <p className="font-body mb-10" style={{ fontSize: '1.1rem', color: '#6B6B6F', maxWidth: '580px' }}>
            Every garment is an engineering problem solved. Browse by category — from military-spec outerwear to laser-cut activewear.
          </p>
        </FadeInUp>

        {/* Category tabs - 2x2 grid style */}
        <FadeInUp delay={0.1}>
          <div className="grid grid-cols-2 gap-3 mb-10" style={{ maxWidth: '600px' }}>
            {CATEGORIES.filter(c => c !== 'All').map((cat) => {
              const count = products.filter(p => p.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`product-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                  className="flex items-center justify-between px-5 py-4 rounded-lg transition-all duration-300"
                  style={{
                    background: isActive ? '#1C1C1E' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#1C1C1E',
                    border: `1px solid ${isActive ? '#1C1C1E' : '#D4CFC7'}`,
                  }}
                >
                  <span className="font-body text-sm font-medium text-left">{cat}</span>
                  <div className="flex items-center gap-2">
                    {count > 0 && <span className="font-mono text-xs" style={{ color: isActive ? 'rgba(255,255,255,0.5)' : '#C8102E' }}>{count}</span>}
                    <ArrowRight size={14} style={{ color: isActive ? '#C8102E' : '#D4CFC7' }} />
                  </div>
                </button>
              );
            })}
          </div>
        </FadeInUp>

        {/* Product Carousel */}
        {currentProduct && (
          <FadeInUp delay={0.2}>
            <div className="relative card-light overflow-hidden" data-testid="product-carousel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProduct.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-[38%_62%]"
                >
                  {/* Left: Content */}
                  <div className="p-8 lg:p-10 flex flex-col justify-center">
                    <span className="font-mono block mb-3" style={{ fontSize: '0.65rem', color: '#C8102E', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                      {currentProduct.category} / {currentProduct.subcategory}
                    </span>

                    <h3 className="font-display mb-4" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1C1C1E', lineHeight: 1.2 }}>
                      {currentProduct.name}
                    </h3>
                    <p className="font-body mb-6" style={{ fontSize: '0.82rem', color: '#3A3A3C', lineHeight: 1.7 }}>
                      {currentProduct.description}
                    </p>

                    {/* Tech specs grid */}
                    {currentProduct.specs && Object.keys(currentProduct.specs).length > 0 && (
                      <div className="grid grid-cols-2 gap-px mb-5 rounded-lg overflow-hidden" style={{ background: '#D4CFC7' }} data-testid="product-specs-grid">
                        {Object.entries(currentProduct.specs).map(([key, val], i) => (
                          <div key={i} style={{ background: '#FAF8F5', padding: '10px 12px' }}>
                            <span className="font-mono block" style={{ fontSize: '0.52rem', color: '#6B6B6F', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>{key}</span>
                            <span className="font-body" style={{ fontSize: '0.75rem', color: '#1C1C1E', fontWeight: 500, lineHeight: 1.4 }}>{val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tags */}
                    {currentProduct.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5" data-testid="product-tags">
                        {currentProduct.tags.map((tag, i) => (
                          <span key={i} className="font-mono" style={{
                            fontSize: '0.52rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                            padding: '4px 10px', borderRadius: '3px',
                            background: i < 2 ? '#C8102E' : 'transparent',
                            color: i < 2 ? '#FFFFFF' : '#3A3A3C',
                            border: i < 2 ? 'none' : '1px solid #D4CFC7',
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Complexity meter */}
                    <div className="flex items-center gap-3" data-testid="product-complexity">
                      <span className="font-mono" style={{ fontSize: '0.6rem', color: '#6B6B6F', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Complexity</span>
                      <div className="flex-1 max-w-[160px] h-2 rounded-full overflow-hidden" style={{ background: '#E8E0D5' }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: '#C8102E' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${complexityToWidth[currentProduct.complexity] || 50}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                      <span className="font-mono" style={{ fontSize: '0.65rem', color: '#C8102E', fontWeight: 600 }}>{currentProduct.complexity}</span>
                    </div>
                  </div>

                  {/* Right: Image */}
                  <div className="relative bg-[#F5F0EB] flex items-center justify-center overflow-hidden" style={{ minHeight: '400px' }}>
                    <img src={currentProduct.image_url} alt={currentProduct.name} className="w-full h-full object-cover" data-testid="product-image" />
                    {/* Badge */}
                    {currentProduct.tags?.[0] && (
                      <span className="absolute top-4 right-4 font-mono text-white px-3 py-1.5 rounded" style={{ background: '#C8102E', fontSize: '0.52rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        {currentProduct.tags[0]}
                      </span>
                    )}
                    {/* Large number */}
                    <span className="absolute bottom-4 right-6 font-display leading-none" style={{ fontSize: '7rem', fontWeight: 300, color: 'rgba(28,28,30,0.06)' }}>
                      {String(currentIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              {total > 1 && (
                <>
                  <button onClick={goPrev} data-testid="product-prev" className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors" style={{ background: '#FFFFFF', border: '1px solid #D4CFC7' }}>
                    <ChevronLeft size={16} color="#1C1C1E" />
                  </button>
                  <button onClick={goNext} data-testid="product-next" className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors" style={{ background: '#FFFFFF', border: '1px solid #D4CFC7' }}>
                    <ChevronRight size={16} color="#1C1C1E" />
                  </button>
                </>
              )}
            </div>

            {/* Pagination dots + counter */}
            {total > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6" data-testid="product-pagination">
                <div className="flex gap-1.5">
                  {filtered.map((_, i) => (
                    <button key={i} onClick={() => setCurrentIndex(i)} className={`carousel-dot ${i === currentIndex ? 'active' : 'inactive'}`} />
                  ))}
                </div>
                <span className="font-mono ml-3" style={{ fontSize: '0.7rem', color: '#6B6B6F' }}>
                  <span style={{ color: '#C8102E', fontWeight: 600 }}>{String(currentIndex + 1).padStart(2, '0')}</span>
                  {' / '}{String(total).padStart(2, '0')}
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
