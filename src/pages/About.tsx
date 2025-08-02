import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const About: React.FC = () => {
  const { currentTheme } = useTheme();

  const features = [
    {
      title: 'Multi-Theme Support',
      description: 'Switch between three distinct visual themes with different layouts, fonts, and color schemes.',
      icon: '🎨',
    },
    {
      title: 'Responsive Design',
      description: 'Optimized for all devices - desktop, tablet, and mobile with seamless user experience.',
      icon: '📱',
    },
    {
      title: 'Real-time API Integration',
      description: 'Live product data from FakeStore API with dynamic content loading and error handling.',
      icon: '🔄',
    },
    {
      title: 'Persistent Preferences',
      description: 'Your theme selection is saved locally and restored when you return to the app.',
      icon: '💾',
    },
    {
      title: 'Smooth Animations',
      description: 'Elegant transitions and animations enhance the user experience during theme switches.',
      icon: '✨',
    },
    {
      title: 'Modern Architecture',
      description: 'Built with React, TypeScript, and TailwindCSS following best practices and security standards.',
      icon: '🏗️',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center space-y-6">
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
            ? 'About Our Platform' 
            : currentTheme.layout === 'grid'
            ? 'About Our Awesome App! 🚀'
            : 'About ThemeSwitcher'
          }
        </h1>
        
        <p
          className={`max-w-3xl mx-auto leading-relaxed ${
            currentTheme.layout === 'grid' ? 'text-lg' : 'text-xl'
          }`}
          style={{
            color: currentTheme.colors.textSecondary,
            fontFamily: currentTheme.fonts.secondary,
          }}
        >
          {currentTheme.layout === 'sidebar'
            ? 'A sophisticated multi-theme application demonstrating advanced React architecture, TypeScript integration, and dynamic theming capabilities with real-time API data.'
            : currentTheme.layout === 'grid'
            ? 'This is a super fun and colorful app that lets you switch between different themes! Each theme has its own personality and makes shopping a delightful experience! 🌈'
            : 'ThemeSwitcher is a modern React application that demonstrates the power of dynamic theming, responsive design, and seamless user experience across multiple visual styles.'
          }
        </p>
      </section>

      {/* Features Grid */}
      <section className="space-y-6">
        <h2
          className={`text-center font-bold ${
            currentTheme.layout === 'grid' ? 'text-2xl' : 'text-3xl'
          }`}
          style={{
            color: currentTheme.colors.text,
            fontFamily: currentTheme.fonts.primary,
          }}
        >
          {currentTheme.layout === 'grid' ? 'Cool Features! 🎉' : 'Key Features'}
        </h2>

        <div
          className={`grid gap-6 ${
            currentTheme.layout === 'sidebar'
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg transition-all duration-300 hover:transform hover:scale-105 ${
                currentTheme.layout === 'grid' ? 'hover:rotate-1' : ''
              }`}
              style={{
                backgroundColor: currentTheme.colors.surface,
                border: `1px solid ${currentTheme.colors.border}`,
              }}
            >
              <div className="text-center space-y-4">
                <div className="text-4xl">{feature.icon}</div>
                <h3
                  className="text-xl font-bold"
                  style={{
                    color: currentTheme.colors.primary,
                    fontFamily: currentTheme.fonts.primary,
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{
                    color: currentTheme.colors.textSecondary,
                    fontFamily: currentTheme.fonts.secondary,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section
        className="p-8 rounded-lg"
        style={{
          backgroundColor: currentTheme.colors.surface,
          border: `1px solid ${currentTheme.colors.border}`,
        }}
      >
        <h2
          className={`text-center font-bold mb-6 ${
            currentTheme.layout === 'grid' ? 'text-2xl' : 'text-3xl'
          }`}
          style={{
            color: currentTheme.colors.text,
            fontFamily: currentTheme.fonts.primary,
          }}
        >
          {currentTheme.layout === 'grid' ? 'Built With Love & Tech! 💻' : 'Technology Stack'}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { name: 'React 19', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'TailwindCSS', icon: '🎨' },
            { name: 'Vite', icon: '⚡' },
          ].map((tech, index) => (
            <div key={index} className="space-y-2">
              <div className="text-3xl">{tech.icon}</div>
              <div
                className="font-semibold"
                style={{
                  color: currentTheme.colors.text,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              >
                {tech.name}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-4">
        <h2
          className={`font-bold ${
            currentTheme.layout === 'grid' ? 'text-2xl' : 'text-3xl'
          }`}
          style={{
            color: currentTheme.colors.text,
            fontFamily: currentTheme.fonts.primary,
          }}
        >
          {currentTheme.layout === 'grid' ? 'Try All The Themes! 🎭' : 'Experience the Difference'}
        </h2>
        
        <p
          className="max-w-2xl mx-auto"
          style={{
            color: currentTheme.colors.textSecondary,
            fontFamily: currentTheme.fonts.secondary,
          }}
        >
          {currentTheme.layout === 'grid'
            ? 'Switch between themes using the dropdown in the header and see how each one changes the entire experience!'
            : 'Use the theme switcher in the header to explore how each theme transforms the entire application experience.'
          }
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:transform hover:scale-105"
            style={{
              backgroundColor: currentTheme.colors.primary,
              color: currentTheme.colors.background,
              fontFamily: currentTheme.fonts.secondary,
            }}
          >
            {currentTheme.layout === 'grid' ? 'Go Shopping! 🛍️' : 'Browse Products'}
          </button>
          
          <button
            className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:transform hover:scale-105"
            style={{
              backgroundColor: 'transparent',
              color: currentTheme.colors.primary,
              border: `2px solid ${currentTheme.colors.primary}`,
              fontFamily: currentTheme.fonts.secondary,
            }}
          >
            {currentTheme.layout === 'grid' ? 'Contact Us! 📧' : 'Get in Touch'}
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
