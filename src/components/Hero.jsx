import { Sprout, CloudSun, ArrowRight } from 'lucide-react';
import { useLanguage, scrollToSection } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-leaf-50 via-white to-earth-50"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 right-10 w-72 h-72 bg-leaf-200 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-earth-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-leaf-100 text-leaf-800 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Sprout className="w-4 h-4" />
              {t.appName}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-earth-900 leading-tight mb-6">
              {t.hero.title}
            </h1>

            <p className="text-lg text-earth-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('detection')}
                className="inline-flex items-center justify-center gap-2 bg-leaf-600 hover:bg-leaf-700 text-white font-semibold px-8 py-4 rounded-xl shadow-soft hover:shadow-lg transition-all text-base"
              >
                {t.hero.checkCrop}
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('weather')}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-earth-50 text-earth-800 font-semibold px-8 py-4 rounded-xl border-2 border-earth-200 transition-all text-base"
              >
                <CloudSun className="w-5 h-5 text-leaf-600" />
                {t.hero.viewWeather}
              </button>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white rounded-3xl shadow-soft p-8 border border-earth-100">
                <div className="grid grid-cols-2 gap-4">
                  <StatCard icon="🌱" label="Crops Supported" value="6+" />
                  <StatCard icon="🔍" label="Disease Detection" value="AI" />
                  <StatCard icon="🌤️" label="Weather Forecast" value="5 Days" />
                  <StatCard icon="💡" label="Smart Tips" value="Daily" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-leaf-600 text-white px-5 py-3 rounded-2xl shadow-lg text-sm font-semibold">
                🌾 Farmer Friendly
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-earth-50 rounded-2xl p-4 text-center">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-xl font-bold text-earth-900">{value}</div>
      <div className="text-xs text-earth-500 mt-1">{label}</div>
    </div>
  );
}
