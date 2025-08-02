import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { fetchProducts } from '../services/api';
import type { Product } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const { currentTheme } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error('Error loading products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div
          className="animate-spin rounded-full h-12 w-12 border-b-2"
          style={{ borderColor: currentTheme.colors.primary }}
        ></div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="text-center p-8 rounded-lg"
        style={{
          backgroundColor: currentTheme.colors.surface,
          border: `1px solid ${currentTheme.colors.border}`,
        }}
      >
        <p style={{ color: currentTheme.colors.text }}>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 rounded-md transition-colors duration-200"
          style={{
            backgroundColor: currentTheme.colors.primary,
            color: currentTheme.colors.background,
          }}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1
          className={`font-bold leading-tight ${
            currentTheme.layout === 'grid' ? 'text-3xl md:text-4xl' : 'text-4xl md:text-5xl'
          }`}
          style={{
            color: currentTheme.colors.text,
            fontFamily: currentTheme.fonts.primary,
          }}
        >
          {currentTheme.layout === 'sidebar' 
            ? 'Premium Collection' 
            : currentTheme.layout === 'grid'
            ? 'Amazing Products Await! 🛍️'
            : 'Discover Quality Products'
          }
        </h1>
        
        <p
          className={`max-w-2xl mx-auto leading-relaxed ${
            currentTheme.layout === 'grid' ? 'text-lg' : 'text-xl'
          }`}
          style={{
            color: currentTheme.colors.textSecondary,
            fontFamily: currentTheme.fonts.secondary,
          }}
        >
          {currentTheme.layout === 'sidebar'
            ? 'Explore our curated selection of premium products, carefully chosen for discerning customers.'
            : currentTheme.layout === 'grid'
            ? 'Browse through our colorful collection of fantastic products! Each item is special and waiting for you! ✨'
            : 'Browse our carefully curated collection of high-quality products from trusted brands.'
          }
        </p>

        {/* CTA Button */}
        <button
          className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:transform hover:scale-105 ${
            currentTheme.layout === 'grid' ? 'text-lg' : 'text-base'
          }`}
          style={{
            backgroundColor: currentTheme.colors.accent,
            color: currentTheme.colors.background,
            fontFamily: currentTheme.fonts.secondary,
          }}
        >
          {currentTheme.layout === 'grid' ? 'Start Shopping! 🎉' : 'Shop Now'}
        </button>
      </section>

      {/* Products Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2
            className={`font-bold ${
              currentTheme.layout === 'grid' ? 'text-2xl' : 'text-3xl'
            }`}
            style={{
              color: currentTheme.colors.text,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            {currentTheme.layout === 'sidebar' 
              ? 'Featured Products' 
              : currentTheme.layout === 'grid'
              ? 'Our Amazing Products! 🌟'
              : 'Featured Products'
            }
          </h2>
          
          <span
            className="text-sm px-3 py-1 rounded-full"
            style={{
              backgroundColor: currentTheme.colors.primary,
              color: currentTheme.colors.background,
            }}
          >
            {products.length} items
          </span>
        </div>

        {/* Products Grid */}
        <div
          className={`grid gap-6 ${
            currentTheme.layout === 'sidebar'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2'
              : currentTheme.layout === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      {currentTheme.layout !== 'sidebar' && (
        <section
          className="text-center p-8 rounded-lg"
          style={{
            backgroundColor: currentTheme.colors.surface,
            border: `1px solid ${currentTheme.colors.border}`,
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div
                className="text-3xl font-bold mb-2"
                style={{
                  color: currentTheme.colors.primary,
                  fontFamily: currentTheme.fonts.primary,
                }}
              >
                {products.length}+
              </div>
              <div
                style={{
                  color: currentTheme.colors.textSecondary,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              >
                Quality Products
              </div>
            </div>
            <div>
              <div
                className="text-3xl font-bold mb-2"
                style={{
                  color: currentTheme.colors.accent,
                  fontFamily: currentTheme.fonts.primary,
                }}
              >
                4.5★
              </div>
              <div
                style={{
                  color: currentTheme.colors.textSecondary,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              >
                Average Rating
              </div>
            </div>
            <div>
              <div
                className="text-3xl font-bold mb-2"
                style={{
                  color: currentTheme.colors.primary,
                  fontFamily: currentTheme.fonts.primary,
                }}
              >
                1000+
              </div>
              <div
                style={{
                  color: currentTheme.colors.textSecondary,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              >
                Happy Customers
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
