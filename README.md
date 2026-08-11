# 🌱 Vriksha Vaidya – AI Crop & Climate Advisor

> **An AI-powered agriculture assistant that helps farmers identify crop diseases, understand weather conditions, and receive actionable farming recommendations.**

**Vriksha Vaidya** is a modern, responsive web application built as part of **KshetraSetu**, designed to bridge the gap between real-world field conditions and accessible agricultural guidance.

The platform allows farmers to upload crop or leaf images, select their crop type, analyze possible diseases, view weather information, and receive smart advisories based on crop health and climate conditions.

---

## 🚜 Problem Statement

Farmers often face challenges in identifying crop diseases at an early stage and deciding the appropriate action to take. Changing weather conditions such as rainfall, temperature, and humidity can further increase crop risks.

Many farmers may not have immediate access to agricultural experts or easily understandable digital resources.

**Vriksha Vaidya** addresses this challenge by providing a simple, farmer-friendly interface that brings crop health analysis, weather information, alerts, and actionable recommendations together in one platform.

---

## 💡 Our Solution

Vriksha Vaidya acts as a digital crop and climate advisor.

The application combines:

* 🌿 Crop disease analysis
* 🌦️ Weather information
* 🤖 AI-based advisory
* 🚨 Farmer alerts
* 💧 Irrigation recommendations
* 🐛 Pest and disease risk information
* 🌐 English and Telugu language support

The goal is to convert complex agricultural information into **simple and actionable guidance for farmers**.

---

## ✨ Key Features

### 🌿 Crop Disease Detection

* Upload crop or leaf images
* Drag-and-drop image upload
* Supports JPG, PNG, and WEBP
* Maximum file size of 5MB
* Crop type selection
* AI-based crop disease analysis

### 🔬 Detailed Crop Analysis

The analysis interface provides:

* Disease name
* Confidence score
* Symptoms
* Possible causes
* Recommended treatment
* Prevention methods
* Immediate action steps

### 🌦️ Weather Information

Farmers can access:

* Current weather conditions
* Temperature
* Humidity
* Rainfall information
* Weather conditions
* 5-day forecast

Weather information can be used to make better decisions regarding irrigation, spraying, and crop protection.

### 🧠 Smart Advisory

The platform provides recommendations based on crop health and weather conditions.

Examples include:

* Irrigation suggestions
* Rain-related precautions
* Disease management
* Pest prevention
* Crop protection recommendations
* Suitable farming actions

### 🚨 Farmer Alerts

Important agricultural alerts can include:

* 🌧️ Rain warnings
* 🌿 Disease risk
* 💧 Irrigation alerts
* 🐛 Pest alerts
* 🌡️ Weather-related crop risks

### 🌐 Bilingual Support

The application supports:

* 🇬🇧 English
* 🇮🇳 Telugu

This helps make the platform more accessible to local farmers.

### 📱 Responsive Design

Vriksha Vaidya is designed to work across:

* 📱 Mobile
* 📲 Tablet
* 💻 Desktop

---

## 🔄 How It Works

```text
          Farmer
             │
             ▼
      Upload Crop Image
             │
             ▼
      Select Crop Type
             │
             ▼
       Crop Analysis
             │
             ▼
    Disease Identification
             │
             ▼
       Weather Data
             │
             ▼
       Smart Advisory
             │
             ▼
    Actionable Guidance
```

---

## 🏗️ Application Flow

### Step 1 – Upload Crop Image

The farmer uploads a photo of the affected crop or leaf.

### Step 2 – Select Crop

The farmer selects the relevant crop type.

### Step 3 – Analyze Crop

The application processes the submitted information and provides crop health analysis.

### Step 4 – View Results

The farmer can view:

* Detected disease
* Confidence
* Symptoms
* Treatment
* Prevention
* Recommended actions

### Step 5 – Check Weather

Weather conditions and forecast information are displayed to help the farmer understand climate-related risks.

### Step 6 – Follow Smart Advisory

The platform combines crop and climate information to provide practical farming recommendations.

---


## 🛠️ Tech Stack

| Technology   | Purpose                    |
| ------------ | -------------------------- |
| React 18     | Frontend framework         |
| Vite         | Development and build tool |
| JavaScript   | Application logic          |
| Tailwind CSS | Styling and responsive UI  |
| Lucide React | Icons                      |
| HTML5        | Application structure      |
| CSS3         | Custom styling             |

---

## 📁 Project Structure

```text
vriksha-vaidya/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Reusable UI components
│   │
│   ├── context/
│   │   └── Language context provider
│   │
│   ├── data/
│   │   ├── translations
│   │   └── mock data
│   │
│   ├── utils/
│   │   └── Helper functions
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js 18 or higher
* npm
* Git

---

### Installation

Clone the repository:

```bash
git clone https://github.com/Hasini-Borigi/KshetraSetu.git
```

Navigate to the project directory:

```bash
cd KshetraSetu
```

If the application is inside the `vriksha-vaidya` folder:

```bash
cd vriksha-vaidya
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Run the Application

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

Open the URL in your browser.

---

## 📦 Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## 📸 Supported Image Formats

The crop analysis interface supports:

```text
JPG
PNG
WEBP
```

Maximum image size:

```text
5 MB
```

---

## 🌍 Language Support

Vriksha Vaidya currently supports:

| Language | Support |
| -------- | ------- |
| English  | ✅       |
| Telugu   | ✅       |

The language selector allows users to switch between supported languages.

---

## 🎯 Target Users

Vriksha Vaidya is primarily designed for:

* 👨‍🌾 Farmers
* 🌾 Agricultural workers
* 🌱 Small and medium-scale growers
* 🧑‍🌾 Rural communities
* 👩‍🔬 Agricultural advisors
* 🎓 Agriculture-focused organizations

---

## 🌟 Key Benefits

### For Farmers

* Easy-to-use interface
* Faster crop disease identification
* Simple farming recommendations
* Weather-aware decisions
* Telugu language accessibility

### For Agriculture

* Early identification of crop risks
* Better awareness of weather conditions
* Improved crop management
* Technology-assisted decision making

---

## 🚀 Future Enhancements

The project can be extended with:

* 🤖 Real-time machine learning crop disease detection
* 🌦️ Live weather API integration
* 🎤 Telugu voice-based farmer assistance
* 📍 GPS-based location detection
* 🌱 Soil health analysis
* 📊 Crop yield prediction
* 🛰️ Satellite-based crop monitoring
* 🐛 Pest outbreak prediction
* 📱 Progressive Web App support
* 🔔 Real-time farmer notifications
* 🏛️ Integration with agricultural government schemes
* 📡 IoT-based soil and field monitoring
* 🧑‍🌾 Connection with agricultural experts

---

## 🔮 Vision

Our vision is to build a reliable digital agricultural ecosystem where farmers can easily access the information they need to make better decisions about their crops.

**Vriksha Vaidya aims to transform raw field conditions into simple, understandable, and actionable agricultural guidance.**

---

## 🌱 About KshetraSetu

**KshetraSetu** represents a technology-driven bridge between farmers, field conditions, and agricultural knowledge.

Vriksha Vaidya is one of the core solutions developed under this vision, focusing on:

> **Crop Health + Climate Intelligence + Farmer-Centric Advisory**

---

## ⚠️ Disclaimer

Vriksha Vaidya is designed as an educational and decision-support application.

The recommendations provided by the application should not be considered a substitute for professional agricultural consultation. Farmers should consult qualified agricultural experts or local agricultural authorities before taking major treatment or crop-management decisions.

---

## 🤝 Contribution

Contributions and suggestions are welcome.

To contribute:

```bash
git fork
```

Create a new branch:

```bash
git checkout -b feature/your-feature
```

Make your changes and commit:

```bash
git add .
git commit -m "Add new feature"
```

Push your branch:

```bash
git push origin feature/your-feature
```

Then create a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👩‍💻 Project

### Vriksha Vaidya – AI Crop & Climate Advisor

**Built for KshetraSetu**

🌱 **Empowering Farmers Through Technology**

---
