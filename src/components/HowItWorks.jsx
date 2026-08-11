import { Upload, Brain, ClipboardCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const steps = [
  { key: 'step1', icon: Upload, color: 'bg-leaf-100 text-leaf-700' },
  { key: 'step2', icon: Brain, color: 'bg-earth-100 text-earth-700' },
  { key: 'step3', icon: ClipboardCheck, color: 'bg-amber-100 text-amber-700' },
];

export default function HowItWorks() {
  const { t } = useLanguage();

  const stepData = {
    step1: { title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc },
    step2: { title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc },
    step3: { title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc },
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-earth-900 mb-3">
            {t.howItWorks.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-earth-200" />

          {steps.map(({ key, icon: Icon, color }, index) => (
            <div key={key} className="relative text-center">
              <div
                className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center mx-auto mb-5 relative z-10 shadow-card`}
              >
                <Icon className="w-7 h-7" />
              </div>
              <span className="inline-block bg-leaf-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                Step {index + 1}
              </span>
              <h3 className="text-lg font-bold text-earth-900 mb-2">
                {stepData[key].title}
              </h3>
              <p className="text-earth-600 text-sm leading-relaxed max-w-xs mx-auto">
                {stepData[key].desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
