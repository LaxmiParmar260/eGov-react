import { useState, useEffect, useRef } from 'react';
import { latestItems, categories } from '../data/mockData';
import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';

export default function LatestSection() {
  const [activeCategory, setActiveCategory] = useState("What's New");
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [displayedItems, setDisplayedItems] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  // Simulate API fetch
  useEffect(() => {
    setLoading(true);
    setShowAll(false);

    const timer = setTimeout(() => {
      let filtered = latestItems;
      if (activeCategory !== "What's New") {
        filtered = latestItems.filter(
          (item) => item.category === activeCategory
        );
      }
      setDisplayedItems(filtered);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [activeCategory]);

  // 🔥 FULL SECTION ANIMATION (main)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || loading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
            item.classList.add('visible');
          });
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [displayedItems, loading]);

  const filteredBySearch = displayedItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.chips?.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const visibleItems = showAll ? filteredBySearch : filteredBySearch.slice(0, 3);

  return (
    <section className="bg-white py-14 px-4">
      <div ref={sectionRef} className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="reveal text-[#0e165d] font-light text-4xl mb-6">
          Latest at <strong className="font-extrabold text-5xl">eGov</strong>
        </h2>

        {/* Search */}
        <div className="reveal relative mb-6 max-w-md">
          <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7a99] text-sm" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or tag..."
            className="w-full pl-10 pr-4 py-3 border border-[#d0d8e8] rounded-full text-sm text-[#0e165d] bg-[#f8fafc] focus:outline-none focus:ring-2 focus:ring-[#1577bd]/30 font-sans"
          />
        </div>

        {/* Tabs Row 1 */}
        <div className="reveal flex flex-wrap gap-2 mb-2">
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSearchQuery(''); }}
              className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tabs Row 2 */}
        <div className="reveal flex flex-wrap gap-2 mb-8">
          {categories.slice(6).map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSearchQuery(''); }}
              className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* NO DATA */}
        {!loading && filteredBySearch.length === 0 && (
          <div className="reveal flex flex-col items-center justify-center py-20 text-center">
            <h3 className="text-[#0e165d] text-xl font-bold mb-2">No results found</h3>
          </div>
        )}

        {/* CARDS */}
        {!loading && filteredBySearch.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((item, index) => (
                <div key={item.id} className="reveal">
                  <ProductCard item={item} />
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="mt-8 reveal">
              {!showAll && filteredBySearch.length > 3 ? (
                <button
                  // onClick={() => setShowAll(true)}
                  className="bg-[#4bb5c3] text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-[#3aa3b1] transition-colors"
                >
                  See all ({filteredBySearch.length})
                </button>
              ) : (
                showAll && (
                  <button
                    onClick={() => setShowAll(false)}
                    className="bg-[#4bb5c3] text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-[#3aa3b1] transition-colors"
                  >
                    Show less
                  </button>
                )
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}