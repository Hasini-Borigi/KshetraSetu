import {
  AlertTriangle,
  CheckCircle2,
  Shield,
  Stethoscope,
  Activity,
  ClipboardList,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const severityStyles = {
  low: { bg: 'bg-leaf-100', text: 'text-leaf-800', border: 'border-leaf-200' },
  moderate: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' },
  high: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  critical: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
};

export default function AnalysisResult({ result }) {
  const { t } = useLanguage();

  if (!result) return null;

  const severityStyle = severityStyles[result.severity] || severityStyles.moderate;

  return (
    <div className="mt-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-soft border border-earth-100 overflow-hidden">
        <div className="bg-gradient-to-r from-leaf-600 to-leaf-700 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">{t.result.title}</h3>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <InfoCard
              label={t.result.crop}
              value={t.crops[result.crop]}
              icon={<Activity className="w-4 h-4" />}
            />
            <InfoCard
              label={t.result.disease}
              value={result.disease}
              icon={<AlertTriangle className="w-4 h-4 text-amber-500" />}
              highlight
            />
            <InfoCard
              label={t.result.confidence}
              value={`${result.confidence}%`}
              icon={<CheckCircle2 className="w-4 h-4 text-leaf-500" />}
            />
            <div className="bg-earth-50 rounded-xl p-4 border border-earth-100">
              <div className="flex items-center gap-2 text-earth-500 text-xs font-medium mb-1">
                <Shield className="w-4 h-4" />
                {t.result.severity}
              </div>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${severityStyle.bg} ${severityStyle.text} border ${severityStyle.border}`}
              >
                {t.severity[result.severity]}
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ListSection title={t.result.symptoms} items={result.symptoms} />
            <ListSection title={t.result.causes} items={result.causes} />
            <ListSection title={t.result.treatment} items={result.treatment} variant="treatment" />
            <ListSection title={t.result.prevention} items={result.prevention} variant="prevention" />
          </div>

          <div className="bg-leaf-50 border-2 border-leaf-200 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <ClipboardList className="w-5 h-5 text-leaf-700" />
              <h4 className="text-lg font-bold text-leaf-900">{t.result.actionNow}</h4>
            </div>
            <ol className="space-y-3">
              {result.actionNow.map((item, i) => (
                <li key={i} className="flex gap-3 text-earth-700">
                  <span className="flex-shrink-0 w-7 h-7 bg-leaf-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value, icon, highlight }) {
  return (
    <div
      className={`rounded-xl p-4 border ${
        highlight ? 'bg-amber-50 border-amber-100' : 'bg-earth-50 border-earth-100'
      }`}
    >
      <div className="flex items-center gap-2 text-earth-500 text-xs font-medium mb-1">
        {icon}
        {label}
      </div>
      <p className="font-bold text-earth-900 text-sm leading-snug">{value}</p>
    </div>
  );
}

function ListSection({ title, items, variant }) {
  const dotColor =
    variant === 'treatment'
      ? 'bg-leaf-500'
      : variant === 'prevention'
        ? 'bg-earth-500'
        : 'bg-amber-400';

  return (
    <div className="bg-earth-50/50 rounded-xl p-5 border border-earth-100">
      <h4 className="font-bold text-earth-900 mb-3">{title}</h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-earth-700 leading-relaxed">
            <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${dotColor} mt-2`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
