# Vriksha Vaidya – AI Crop & Climate Advisor

A modern, responsive agriculture web application that helps farmers identify crop diseases and receive actionable farming advice using AI-based analysis, weather data, and smart advisories.

Built for **KshetraSetu** — empowering farmers with technology.

## Features

- **Crop Disease Detection** — Upload crop/leaf images with drag-and-drop support and AI-powered analysis
- **Detailed Analysis Results** — Disease name, confidence, symptoms, treatment, prevention, and action steps
- **Weather Information** — Current conditions and 5-day forecast with location input
- **Smart Advisory** — Personalized recommendations based on disease + weather
- **Farmer Alerts** — Rain warnings, disease risk, irrigation, and pest alerts
- **Bilingual Support** — English and Telugu language switching
- **Fully Responsive** — Mobile, tablet, and desktop layouts

## Tech Stack

- React 18 + Vite
- JavaScript
- Tailwind CSS
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
cd vriksha-vaidya
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── context/          # Language context provider
├── data/             # Translations and mock data
├── utils/            # Helper functions
├── App.jsx           # Main application
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Usage

1. Upload a crop image (JPG, PNG, WEBP — max 5MB)
2. Select the crop type from the dropdown
3. Click **Analyze Crop** to receive AI-powered disease detection
4. View weather information and smart advisories
5. Switch between English and Telugu using the language selector

## License

MIT
