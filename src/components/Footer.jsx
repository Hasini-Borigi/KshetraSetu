import { Leaf, Mail } from 'lucide-react';
import { useLanguage, scrollToSection } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { label: t.nav.home, section: 'home' },
    { label: t.nav.disease, section: 'detection' },
    { label: t.nav.weather, section: 'weather' },
    { label: t.nav.advisory, section: 'advisory' },
  ];

  return (
    <footer className="bg-earth-900 text-earth-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-leaf-600 rounded-xl flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-white text-lg">{t.brand}</span>
                <p className="text-xs text-earth-400">{t.appName}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-earth-400">{t.footer.purpose}</p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">{t.footer.links}</h4>
            <ul className="space-y-2">
              {links.map(({ label, section }) => (
                <li key={section}>
                  <button
                    onClick={() => scrollToSection(section)}
                    className="text-sm text-earth-400 hover:text-leaf-400 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">{t.footer.contact}</h4>
            <a
              href={`mailto:${t.footer.email}`}
              className="inline-flex items-center gap-2 text-sm text-earth-400 hover:text-leaf-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {t.footer.email}
            </a>
          </div>
        </div>

        <div className="border-t border-earth-800 mt-10 pt-6 text-center text-sm text-earth-500">
          © {new Date().getFullYear()} {t.brand} — {t.appName}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
