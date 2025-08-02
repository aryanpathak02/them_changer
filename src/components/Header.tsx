import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { themes } from '../contexts/ThemeContext';
import type { ThemeType } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const { currentTheme, setTheme, isTransitioning } = useTheme();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false); // ✅ Toggle for mobile nav

  const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = event.target.value as ThemeType;
    setTheme(newTheme);
  };

  const isActive = (path: string) => location.pathname === path;

  const handleMobileNavClick = () => setMenuOpen(!menuOpen);
  const handleNavLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransitioning ? 'opacity-75' : 'opacity-100'
      }`}
      style={{
        backgroundColor: currentTheme.colors.surface,
        borderBottom: `1px solid ${currentTheme.colors.border}`,
        fontFamily: currentTheme.fonts.secondary,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 text-xl font-bold transition-colors duration-200"
            style={{
              color: currentTheme.colors.primary,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: currentTheme.colors.primary }}
            >
              <span className="text-white font-bold">T</span>
            </div>
            <span>ThemeSwitcher</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { path: '/', label: 'Home' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' },
            ].map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive(path) ? 'font-bold' : 'hover:opacity-80'
                }`}
                style={{
                  color: isActive(path)
                    ? currentTheme.colors.primary
                    : currentTheme.colors.textSecondary,
                }}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Desktop Theme Switcher */}
            <select
              id="theme-select"
              value={currentTheme.id}
              onChange={handleThemeChange}
              className="hidden md:block px-3 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200"
              style={{
                backgroundColor: currentTheme.colors.background,
                color: currentTheme.colors.text,
                borderColor: currentTheme.colors.border,
                fontFamily: currentTheme.fonts.secondary,
              }}
            >
              {Object.values(themes).map((theme) => (
                <option key={theme.id} value={theme.id}>
                  {theme.name}
                </option>
              ))}
            </select>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md"
              style={{ color: currentTheme.colors.text }}
              aria-label="Toggle mobile menu"
              onClick={handleMobileNavClick}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            className="md:hidden border-t px-4 py-3 space-y-3"
            style={{ borderColor: currentTheme.colors.border }}
          >
            {[
              { path: '/', label: 'Home' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' },
            ].map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={handleNavLinkClick}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                  isActive(path) ? 'font-bold' : ''
                }`}
                style={{
                  color: isActive(path)
                    ? currentTheme.colors.primary
                    : currentTheme.colors.textSecondary,
                }}
              >
                {label}
              </Link>
            ))}

            {/* Mobile Theme Switcher as block */}
            <select
              id="mobile-theme-select"
              value={currentTheme.id}
              onChange={handleThemeChange}
              className="block w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200"
              style={{
                backgroundColor: currentTheme.colors.background,
                color: currentTheme.colors.text,
                borderColor: currentTheme.colors.border,
                fontFamily: currentTheme.fonts.secondary,
              }}
            >
              {Object.values(themes).map((theme) => (
                <option key={theme.id} value={theme.id}>
                  {theme.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
