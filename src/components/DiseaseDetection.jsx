import { useState, useRef, useCallback, useEffect } from 'react';
import { Upload, ImageIcon, Loader2, X, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cropOptions } from '../data/translations';
import { validateImageFile, simulateAnalysis } from '../utils/helpers';
import { getAnalysisResult } from '../data/mockData';
import AnalysisResult from './AnalysisResult';

export default function DiseaseDetection({ onAnalysisComplete }) {
  const { t, lang } = useLanguage();
  const fileInputRef = useRef(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file) => {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        setError(t.detection[validation.error]);
        return;
      }

      setError('');
      setImage(file);
      setResult(null);

      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
    },
    [t.detection]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  };

  const clearImage = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  useEffect(() => {
    if (selectedCrop && result) {
      const updated = getAnalysisResult(selectedCrop, lang);
      setResult(updated);
      if (onAnalysisComplete) {
        onAnalysisComplete(updated);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleAnalyze = async () => {
    if (!image) {
      setError(t.detection.noImage);
      return;
    }
    if (!selectedCrop) {
      setError(t.detection.noCrop);
      return;
    }

    setError('');
    setIsAnalyzing(true);
    setResult(null);

    await simulateAnalysis();

    const analysisResult = getAnalysisResult(selectedCrop, lang);
    setResult(analysisResult);
    setIsAnalyzing(false);

    if (onAnalysisComplete) {
      onAnalysisComplete(analysisResult);
    }
  };

  return (
    <section id="detection" className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-earth-900 mb-3">
            {t.detection.title}
          </h2>
          <p className="text-earth-600 max-w-2xl mx-auto">{t.detection.subtitle}</p>
        </div>

        <div className="bg-earth-50 rounded-2xl p-6 sm:p-8 border border-earth-100 shadow-card">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => !preview && fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer ${
              isDragging
                ? 'border-leaf-500 bg-leaf-50'
                : preview
                  ? 'border-earth-200 bg-white cursor-default'
                  : 'border-earth-300 hover:border-leaf-400 hover:bg-leaf-50/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleInputChange}
              className="hidden"
            />

            {preview ? (
              <div className="relative inline-block">
                <img
                  src={preview}
                  alt="Crop preview"
                  className="max-h-64 rounded-xl shadow-md mx-auto object-contain"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    clearImage();
                  }}
                  className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-md transition-colors"
                  aria-label="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 bg-leaf-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-leaf-600" />
                </div>
                <p className="text-earth-800 font-semibold text-lg mb-2">
                  {t.detection.dragDrop}
                </p>
                <p className="text-earth-500 mb-4">{t.detection.or}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="inline-flex items-center gap-2 bg-white border-2 border-leaf-500 text-leaf-700 font-semibold px-6 py-3 rounded-xl hover:bg-leaf-50 transition-colors"
                >
                  <ImageIcon className="w-5 h-5" />
                  {t.detection.browse}
                </button>
                <p className="text-earth-400 text-sm mt-4">{t.detection.supported}</p>
              </>
            )}
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2">
              <span className="text-red-500">⚠</span>
              {error}
            </div>
          )}

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="crop-select" className="block text-sm font-semibold text-earth-700 mb-2">
                {t.detection.selectCrop}
              </label>
              <select
                id="crop-select"
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-earth-200 bg-white text-earth-800 font-medium focus:outline-none focus:ring-2 focus:ring-leaf-500 focus:border-transparent"
              >
                <option value="">-- {t.detection.selectCrop} --</option>
                {cropOptions.map((crop) => (
                  <option key={crop} value={crop}>
                    {t.crops[crop]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full inline-flex items-center justify-center gap-2 bg-leaf-600 hover:bg-leaf-700 disabled:bg-leaf-400 text-white font-bold px-6 py-3.5 rounded-xl shadow-soft transition-all text-base disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.detection.analyzing}
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    {t.detection.analyze}
                  </>
                )}
              </button>
            </div>
          </div>

          {isAnalyzing && (
            <div className="mt-6 flex flex-col items-center gap-3 py-6">
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-3 h-3 bg-leaf-500 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
              <p className="text-earth-600 font-medium">{t.detection.analyzing}</p>
            </div>
          )}

          <AnalysisResult result={result} />
        </div>
      </div>
    </section>
  );
}
