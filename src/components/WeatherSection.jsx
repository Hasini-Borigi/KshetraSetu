import { useState } from 'react';
import {
  CloudSun,
  Droplets,
  Thermometer,
  Wind,
  CloudRain,
  MapPin,
  RefreshCw,
  Sun,
  Cloud,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { mockWeatherData } from '../data/mockData';

const conditionIcons = {
  Sunny: Sun,
  Rainy: CloudRain,
  'Heavy Rain': CloudRain,
  Cloudy: Cloud,
  'Partly Cloudy': CloudSun,
};

export default function WeatherSection({ onWeatherUpdate }) {
  const { t, lang } = useLanguage();
  const [location, setLocation] = useState(mockWeatherData.defaultLocation);
  const [weather, setWeather] = useState(mockWeatherData);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const updated = {
      ...mockWeatherData,
      defaultLocation: location || mockWeatherData.defaultLocation,
      current: {
        ...mockWeatherData.current,
        temp: 28 + Math.floor(Math.random() * 8),
        humidity: 55 + Math.floor(Math.random() * 25),
        rainProbability: 20 + Math.floor(Math.random() * 60),
      },
    };

    setWeather(updated);
    setLoading(false);

    if (onWeatherUpdate) {
      onWeatherUpdate(updated);
    }
  };

  const CurrentIcon = conditionIcons[weather.current.condition] || CloudSun;

  return (
    <section id="weather" className="py-16 sm:py-20 bg-gradient-to-b from-earth-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-earth-900 mb-3">
            {t.weather.title}
          </h2>
          <p className="text-earth-600 max-w-2xl mx-auto">{t.weather.subtitle}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-soft border border-earth-100 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t.weather.locationPlaceholder}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-earth-200 focus:outline-none focus:ring-2 focus:ring-leaf-500 text-earth-800"
              />
            </div>
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-leaf-600 hover:bg-leaf-700 disabled:bg-leaf-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              {t.weather.update}
            </button>
          </div>

          <p className="text-sm text-earth-500 mb-6 flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            {weather.defaultLocation}
          </p>

          <h3 className="font-bold text-earth-800 mb-4">{t.weather.current}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
            <WeatherCard
              icon={<Thermometer className="w-6 h-6 text-orange-500" />}
              label={t.weather.temp}
              value={`${weather.current.temp}°C`}
              large
            />
            <WeatherCard
              icon={<Droplets className="w-6 h-6 text-blue-500" />}
              label={t.weather.humidity}
              value={`${weather.current.humidity}%`}
            />
            <WeatherCard
              icon={<CloudRain className="w-6 h-6 text-indigo-500" />}
              label={t.weather.rain}
              value={`${weather.current.rainProbability}%`}
            />
            <WeatherCard
              icon={<Wind className="w-6 h-6 text-teal-500" />}
              label={t.weather.wind}
              value={`${weather.current.windSpeed} km/h`}
            />
            <WeatherCard
              icon={<CurrentIcon className="w-6 h-6 text-leaf-600" />}
              label={t.weather.condition}
              value={
                lang === 'te' ? weather.current.conditionTe : weather.current.condition
              }
            />
          </div>

          <h3 className="font-bold text-earth-800 mb-4">{t.weather.forecast}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {weather.forecast.map((day, i) => {
              const DayIcon = conditionIcons[day.condition] || CloudSun;
              return (
                <div
                  key={i}
                  className="bg-earth-50 rounded-xl p-4 text-center border border-earth-100 hover:shadow-card transition-shadow"
                >
                  <p className="font-bold text-earth-800 mb-2">
                    {lang === 'te' ? day.dayTe : day.day}
                  </p>
                  <DayIcon className="w-8 h-8 mx-auto mb-2 text-leaf-600" />
                  <p className="text-xs text-earth-500 mb-2">
                    {lang === 'te' ? day.conditionTe : day.condition}
                  </p>
                  <p className="text-sm font-semibold text-earth-800">
                    {day.high}° / {day.low}°
                  </p>
                  <p className="text-xs text-blue-600 mt-1 flex items-center justify-center gap-1">
                    <Droplets className="w-3 h-3" />
                    {day.rain}%
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function WeatherCard({ icon, label, value, large }) {
  return (
    <div className="bg-earth-50 rounded-xl p-5 border border-earth-100 text-center">
      <div className="flex justify-center mb-2">{icon}</div>
      <p className="text-xs text-earth-500 font-medium mb-1">{label}</p>
      <p className={`font-bold text-earth-900 ${large ? 'text-2xl' : 'text-lg'}`}>{value}</p>
    </div>
  );
}
