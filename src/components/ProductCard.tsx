import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import type { Product } from '../services/api';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currentTheme } = useTheme();

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div
      className={`rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${
        currentTheme.layout === 'grid' ? 'h-full' : ''
      }`}
      style={{
        backgroundColor: currentTheme.colors.surface,
        border: `1px solid ${currentTheme.colors.border}`,
      }}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
          style={{ backgroundColor: currentTheme.colors.background }}
          loading="lazy"
        />
        
        {/* Category Badge */}
        <div
          className="absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium"
          style={{
            backgroundColor: currentTheme.colors.accent,
            color: currentTheme.colors.background,
          }}
        >
          {product.category}
        </div>

        {/* Rating Badge */}
        <div
          className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
          style={{
            backgroundColor: currentTheme.colors.primary,
            color: currentTheme.colors.background,
          }}
        >
          <span>⭐</span>
          <span>{product.rating.rate}</span>
        </div>
      </div>

      {/* Product Info */}
      <div className={`p-4 ${currentTheme.spacing === 'spacious' ? 'p-6' : currentTheme.spacing === 'compact' ? 'p-3' : 'p-4'}`}>
        <h3
          className={`font-bold mb-2 leading-tight ${
            currentTheme.layout === 'grid' ? 'text-lg' : 'text-base'
          }`}
          style={{
            color: currentTheme.colors.text,
            fontFamily: currentTheme.fonts.primary,
          }}
        >
          {truncateText(product.title, currentTheme.layout === 'grid' ? 50 : 60)}
        </h3>

        <p
          className={`mb-3 leading-relaxed ${
            currentTheme.layout === 'grid' ? 'text-sm' : 'text-sm'
          }`}
          style={{
            color: currentTheme.colors.textSecondary,
            fontFamily: currentTheme.fonts.secondary,
          }}
        >
          {truncateText(product.description, currentTheme.layout === 'grid' ? 100 : 120)}
        </p>

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <span
            className={`font-bold ${
              currentTheme.layout === 'grid' ? 'text-xl' : 'text-lg'
            }`}
            style={{
              color: currentTheme.colors.primary,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            {formatPrice(product.price)}
          </span>

          <button
            className={`px-4 py-2 rounded-md font-medium transition-all duration-200 hover:opacity-90 hover:transform hover:scale-105 ${
              currentTheme.layout === 'grid' ? 'text-sm' : 'text-sm'
            }`}
            style={{
              backgroundColor: currentTheme.colors.accent,
              color: currentTheme.colors.background,
              fontFamily: currentTheme.fonts.secondary,
            }}
          >
            Add to Cart
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <span style={{ color: currentTheme.colors.textSecondary }}>
            {product.rating.count} reviews
          </span>
          <span
            className="px-2 py-1 rounded"
            style={{
              backgroundColor: currentTheme.colors.border,
              color: currentTheme.colors.textSecondary,
            }}
          >
            ID: {product.id}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
