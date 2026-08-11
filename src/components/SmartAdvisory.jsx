import { Lightbulb, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { generateAdvisory } from '../data/mockData';

export default function SmartAdvisory({ analysisResult, weather }) {
  const { t, lang } = useLanguage();
  const tips = generateAdvisory(analysisResult, weather, lang);

  return (
    <section id="advisory" className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-earth-900 mb-3">
            {t.advisory.title}
          </h2>
          <p className="text-earth-600 max-w-2xl mx-auto">{t.advisory.subtitle}</p>
        </div>

        <div className="bg-gradient-to-br from-leaf-50 to-earth-50 rounded-2xl border border-leaf-100 shadow-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-leaf-600 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-earth-900">{t.advisory.title}</h3>
          </div>

          {!analysisResult ? (
            <p className="text-earth-600 text-center py-6">{t.advisory.noData}</p>
          ) : (
            <ul className="space-y-4">
              {tips.map((tip, i) => (
                <li
                  key={i}
                  className="flex gap-3 bg-white rounded-xl p-4 border border-earth-100 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-leaf-600 flex-shrink-0 mt-0.5" />
                  <span className="text-earth-700 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
