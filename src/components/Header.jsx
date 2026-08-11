import { useState } from 'react';
import { Menu, X, Leaf, Globe } from 'lucide-react';
import { useLanguage, scrollToSection } from '../context/LanguageContext';

const navItems = [
  { key: 'home', section: 'home' },
  { key: 'disease', section: 'detection' },
  { key: 'weather', section: 'weather' },
  { key: 'advisory', section: 'advisory' },
];

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section) => {
    scrollToSection(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-earth-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 group"
            aria-label="Go to home"
          >
            <div className="w-9 h-9 bg-leaf-600 rounded-xl flex items-center justify-center shadow-card group-hover:bg-leaf-700 transition-colors">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <span className="font-bold text-earth-900 text-lg leading-tight block">
                {t.brand}
              </span>
              <span className="text-xs text-earth-500 hidden sm:block">{t.tagline}</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ key, section }) => (
              <button
                key={key}
                onClick={() => handleNav(section)}
                className="px-4 py-2 text-sm font-medium text-earth-700 hover:text-leaf-700 hover:bg-leaf-50 rounded-lg transition-colors"
              >
                {t.nav[key]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-earth-50 rounded-lg p-0.5 border border-earth-100">
              <Globe className="w-4 h-4 text-earth-400 ml-2 hidden sm:block" />
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  lang === 'en'
                    ? 'bg-leaf-600 text-white shadow-sm'
                    : 'text-earth-600 hover:text-earth-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('te')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  lang === 'te'
                    ? 'bg-leaf-600 text-white shadow-sm'
                    : 'text-earth-600 hover:text-earth-900'
                }`}
              >
                TE
              </button>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-earth-700 hover:bg-earth-50"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pb-4 border-t border-earth-100 pt-3 space-y-1">
            {navItems.map(({ key, section }) => (
              <button
                key={key}
                onClick={() => handleNav(section)}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-earth-700 hover:text-leaf-700 hover:bg-leaf-50 rounded-lg transition-colors"
              >
                {t.nav[key]}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
