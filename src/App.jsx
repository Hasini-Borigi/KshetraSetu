import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import DiseaseDetection from './components/DiseaseDetection';
import WeatherSection from './components/WeatherSection';
import SmartAdvisory from './components/SmartAdvisory';
import FarmerAlerts from './components/FarmerAlerts';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import { mockWeatherData } from './data/mockData';

export default function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [weather, setWeather] = useState(mockWeatherData);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <DiseaseDetection onAnalysisComplete={setAnalysisResult} />
          <WeatherSection onWeatherUpdate={setWeather} />
          <SmartAdvisory analysisResult={analysisResult} weather={weather} />
          <FarmerAlerts />
          <HowItWorks />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
