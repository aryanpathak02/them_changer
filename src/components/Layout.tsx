import React from 'react';
import type { ReactNode } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentTheme, isTransitioning } = useTheme();

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        isTransitioning ? 'opacity-90' : 'opacity-100'
      }`}
      style={{
        backgroundColor: currentTheme.colors.background,
        fontFamily: currentTheme.fonts.secondary,
      }}
    >
      <Header />
      
      {/* Main Content Area */}
      <main className="pt-16">
        {currentTheme.layout === 'sidebar' ? (
          <SidebarLayout>{children}</SidebarLayout>
        ) : currentTheme.layout === 'grid' ? (
          <GridLayout>{children}</GridLayout>
        ) : (
          <MinimalLayout>{children}</MinimalLayout>
        )}
      </main>
    </div>
  );
};

// Minimal Layout (Theme 1)
const MinimalLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {children}
      </div>
    </div>
  );
};

// Sidebar Layout (Theme 2)
const SidebarLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentTheme } = useTheme();
  
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className="w-64 flex-shrink-0 hidden lg:block"
        style={{
          backgroundColor: currentTheme.colors.surface,
          borderRight: `1px solid ${currentTheme.colors.border}`,
        }}
      >
        <div className="p-6 space-y-6">
          <div>
            <h3
              className="text-lg font-bold mb-4"
              style={{
                color: currentTheme.colors.text,
                fontFamily: currentTheme.fonts.primary,
              }}
            >
              Navigation
            </h3>
            <nav className="space-y-2">
              {['Featured', 'Electronics', 'Clothing', 'Books', 'Home & Garden'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block px-3 py-2 rounded-md text-sm transition-colors duration-200 hover:opacity-80"
                  style={{
                    color: currentTheme.colors.textSecondary,
                    fontFamily: currentTheme.fonts.secondary,
                  }}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
          
          <div>
            <h3
              className="text-lg font-bold mb-4"
              style={{
                color: currentTheme.colors.text,
                fontFamily: currentTheme.fonts.primary,
              }}
            >
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: currentTheme.colors.background }}
              >
                <div
                  className="text-2xl font-bold"
                  style={{ color: currentTheme.colors.primary }}
                >
                  20+
                </div>
                <div
                  className="text-sm"
                  style={{ color: currentTheme.colors.textSecondary }}
                >
                  Products
                </div>
              </div>
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: currentTheme.colors.background }}
              >
                <div
                  className="text-2xl font-bold"
                  style={{ color: currentTheme.colors.accent }}
                >
                  4.5★
                </div>
                <div
                  className="text-sm"
                  style={{ color: currentTheme.colors.textSecondary }}
                >
                  Avg Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6 lg:p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// Grid Layout (Theme 3)
const GridLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentTheme } = useTheme();
  
  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Decorative Header */}
        <div
          className="text-center mb-8 p-6 rounded-2xl"
          style={{
            background: `linear-gradient(135deg, ${currentTheme.colors.primary}20, ${currentTheme.colors.accent}20)`,
            border: `2px solid ${currentTheme.colors.border}`,
          }}
        >
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              color: currentTheme.colors.primary,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            Welcome to Our Store! 🎉
          </h1>
          <p
            className="text-lg"
            style={{
              color: currentTheme.colors.textSecondary,
              fontFamily: currentTheme.fonts.secondary,
            }}
          >
            Discover amazing products with our colorful, fun interface!
          </p>
        </div>
        
        <div className="space-y-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
