import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Contact: React.FC = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      title: 'Email',
      value: 'hello@themeswitcher.com',
      icon: '📧',
    },
    {
      title: 'Phone',
      value: '+1 (555) 123-4567',
      icon: '📞',
    },
    {
      title: 'Address',
      value: '123 Theme Street, Design City, DC 12345',
      icon: '📍',
    },
    {
      title: 'Hours',
      value: 'Mon-Fri: 9AM-6PM EST',
      icon: '🕒',
    },
  ];

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div
          className="text-center p-8 rounded-lg max-w-md"
          style={{
            backgroundColor: currentTheme.colors.surface,
            border: `1px solid ${currentTheme.colors.border}`,
          }}
        >
          <div className="text-6xl mb-4">
            {currentTheme.layout === 'grid' ? '🎉' : '✅'}
          </div>
          <h2
            className="text-2xl font-bold mb-4"
            style={{
              color: currentTheme.colors.primary,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            {currentTheme.layout === 'grid' ? 'Message Sent! 🚀' : 'Thank You!'}
          </h2>
          <p
            style={{
              color: currentTheme.colors.textSecondary,
              fontFamily: currentTheme.fonts.secondary,
            }}
          >
            {currentTheme.layout === 'grid'
              ? 'Your awesome message has been sent! We\'ll get back to you super soon! ✨'
              : 'Your message has been sent successfully. We\'ll get back to you soon!'
            }
          </p>
        </div>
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
            ? 'Get in Touch' 
            : currentTheme.layout === 'grid'
            ? 'Let\'s Chat! 💬'
            : 'Contact Us'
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
            ? 'We value your feedback and inquiries. Reach out to us through any of the channels below.'
            : currentTheme.layout === 'grid'
            ? 'We love hearing from you! Drop us a message and we\'ll get back to you with a smile! 😊'
            : 'Have questions about our themes or need support? We\'re here to help!'
          }
        </p>
      </section>

      <div
        className={`grid gap-8 ${
          currentTheme.layout === 'sidebar' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
        }`}
      >
        {/* Contact Form */}
        <section
          className="p-6 rounded-lg"
          style={{
            backgroundColor: currentTheme.colors.surface,
            border: `1px solid ${currentTheme.colors.border}`,
          }}
        >
          <h2
            className={`font-bold mb-6 ${
              currentTheme.layout === 'grid' ? 'text-2xl' : 'text-3xl'
            }`}
            style={{
              color: currentTheme.colors.text,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            {currentTheme.layout === 'grid' ? 'Send us a Message! ✉️' : 'Send us a Message'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: currentTheme.colors.text,
                    fontFamily: currentTheme.fonts.secondary,
                  }}
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200"
                  style={{
                    backgroundColor: currentTheme.colors.background,
                    color: currentTheme.colors.text,
                    borderColor: currentTheme.colors.border,
                    fontFamily: currentTheme.fonts.secondary,
                  }}
                />
              </div>
              
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: currentTheme.colors.text,
                    fontFamily: currentTheme.fonts.secondary,
                  }}
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200"
                  style={{
                    backgroundColor: currentTheme.colors.background,
                    color: currentTheme.colors.text,
                    borderColor: currentTheme.colors.border,
                    fontFamily: currentTheme.fonts.secondary,
                  }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2"
                style={{
                  color: currentTheme.colors.text,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              >
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200"
                style={{
                  backgroundColor: currentTheme.colors.background,
                  color: currentTheme.colors.text,
                  borderColor: currentTheme.colors.border,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
                style={{
                  color: currentTheme.colors.text,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200 resize-vertical"
                style={{
                  backgroundColor: currentTheme.colors.background,
                  color: currentTheme.colors.text,
                  borderColor: currentTheme.colors.border,
                  fontFamily: currentTheme.fonts.secondary,
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:transform hover:scale-105"
              style={{
                backgroundColor: currentTheme.colors.primary,
                color: currentTheme.colors.background,
                fontFamily: currentTheme.fonts.secondary,
              }}
            >
              {currentTheme.layout === 'grid' ? 'Send Message! 🚀' : 'Send Message'}
            </button>
          </form>
        </section>

        {/* Contact Information */}
        <section className="space-y-6">
          <h2
            className={`font-bold ${
              currentTheme.layout === 'grid' ? 'text-2xl' : 'text-3xl'
            }`}
            style={{
              color: currentTheme.colors.text,
              fontFamily: currentTheme.fonts.primary,
            }}
          >
            {currentTheme.layout === 'grid' ? 'Find Us Here! 📍' : 'Contact Information'}
          </h2>

          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-4 rounded-lg transition-all duration-300 hover:transform hover:scale-105"
                style={{
                  backgroundColor: currentTheme.colors.surface,
                  border: `1px solid ${currentTheme.colors.border}`,
                }}
              >
                <div className="text-2xl">{info.icon}</div>
                <div>
                  <h3
                    className="font-semibold mb-1"
                    style={{
                      color: currentTheme.colors.primary,
                      fontFamily: currentTheme.fonts.primary,
                    }}
                  >
                    {info.title}
                  </h3>
                  <p
                    style={{
                      color: currentTheme.colors.textSecondary,
                      fontFamily: currentTheme.fonts.secondary,
                    }}
                  >
                    {info.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div
            className="p-6 rounded-lg text-center"
            style={{
              backgroundColor: currentTheme.colors.surface,
              border: `1px solid ${currentTheme.colors.border}`,
            }}
          >
            <h3
              className="font-bold mb-4"
              style={{
                color: currentTheme.colors.text,
                fontFamily: currentTheme.fonts.primary,
              }}
            >
              {currentTheme.layout === 'grid' ? 'Follow Us! 🌟' : 'Follow Us'}
            </h3>
            <div className="flex justify-center space-x-4">
              {['🐦', '📘', '📷', '💼'].map((icon, index) => (
                <button
                  key={index}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-200 hover:transform hover:scale-110"
                  style={{
                    backgroundColor: currentTheme.colors.primary,
                    color: currentTheme.colors.background,
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
