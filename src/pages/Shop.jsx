import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Search } from 'lucide-react';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const cat = searchParams.get('category');
    const search = searchParams.get('search');
    if (cat) setActiveCategory(cat);
    if (search) setSearchQuery(search);
  }, [searchParams]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container">
        <div style={styles.header}>
          <h1 style={{ fontSize: '3rem' }}>Our <span className="text-gradient">Rentals</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Browse our premium selection of party supplies.</p>
        </div>

        <div style={styles.filtersWrapper} className="glass">
          <div style={styles.categories}>
            {categories.map(cat => (
              <button
                key={cat}
                style={{
                  ...styles.catBtn,
                  background: activeCategory === cat ? 'var(--primary)' : 'transparent',
                  color: activeCategory === cat ? 'white' : 'var(--text-main)',
                }}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchParams({ category: cat });
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div style={styles.searchBox}>
            <Search size={20} color="var(--text-muted)" />
            <input 
              type="text"
              placeholder="Search items..."
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchParams(e.target.value ? { search: e.target.value } : {});
              }}
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div style={styles.grid}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={styles.noResults}>
            <h3>No products found</h3>
            <p>Try adjusting your search or category filter.</p>
            <button className="btn btn-outline mt-3" onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
              setSearchParams({});
            }}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  filtersWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderRadius: 'var(--radius-lg)',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '24px',
  },
  categories: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  catBtn: {
    padding: '8px 20px',
    borderRadius: 'var(--radius-full)',
    fontWeight: '500',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    background: 'white',
    padding: '10px 16px',
    borderRadius: 'var(--radius-full)',
    gap: '12px',
    minWidth: '250px',
    border: '1px solid #E2E8F0',
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    background: 'transparent',
    fontFamily: 'Inter',
    fontSize: '0.95rem',
    width: '100%',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '32px',
  },
  noResults: {
    textAlign: 'center',
    padding: '64px 0',
    color: 'var(--text-muted)',
  }
};
