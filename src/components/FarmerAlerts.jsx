import { Bell, CloudRain, Bug, Droplets, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { farmerAlerts } from '../data/mockData';

const alertIcons = {
  rain: CloudRain,
  disease: AlertTriangle,
  irrigation: Droplets,
  pest: Bug,
};

const severityStyles = {
  warning: 'border-amber-200 bg-amber-50',
  danger: 'border-red-200 bg-red-50',
  info: 'border-blue-200 bg-blue-50',
};

const iconColors = {
  warning: 'text-amber-600 bg-amber-100',
  danger: 'text-red-600 bg-red-100',
  info: 'text-blue-600 bg-blue-100',
};

export default function FarmerAlerts() {
  const { t, lang } = useLanguage();
  const alerts = farmerAlerts[lang];

  return (
    <section className="py-16 sm:py-20 bg-earth-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Bell className="w-4 h-4" />
            {t.alerts.title}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-earth-900 mb-3">
            {t.alerts.title}
          </h2>
          <p className="text-earth-600">{t.alerts.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {alerts.map((alert) => {
            const Icon = alertIcons[alert.type] || Bell;
            return (
              <div
                key={alert.id}
                className={`rounded-2xl border p-5 shadow-sm ${severityStyles[alert.severity]}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${iconColors[alert.severity]}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-earth-900 mb-2">{alert.title}</h3>
                <p className="text-sm text-earth-600 leading-relaxed">{alert.message}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
