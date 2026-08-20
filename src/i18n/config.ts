import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "dashboard.today": "Today",
      "dashboard.week": "Week",
      "dashboard.overview": "Today's Overview",
      "weather.wind": "Wind",
      "highlights.aqi": "Air Quality Index",
      "highlights.uv": "UV Index",
      "highlights.pressure": "Pressure (hpa)",
      "highlights.sunrise_sunset": "Sunrise & Sunset",
      "highlights.precipitation": "Precipitation"
    }
  },
  ta: {
    translation: {
      "dashboard.today": "இன்று",
      "dashboard.week": "வாரம்",
      "dashboard.overview": "இன்றைய கண்ணோட்டம்",
      "weather.wind": "காற்று",
      "highlights.aqi": "காற்றின் தரம்",
      "highlights.uv": "புறஊதா குறியீடு",
      "highlights.pressure": "அழுத்தம் (hpa)",
      "highlights.sunrise_sunset": "சூரியோதயம் & அஸ்தமனம்",
      "highlights.precipitation": "மழைப்பொழிவு"
    }
  },
  si: {
    translation: {
      "dashboard.today": "අද",
      "dashboard.week": "සතිය",
      "dashboard.overview": "අද දළ විශ්ලේෂණය",
      "weather.wind": "සුළඟ",
      "highlights.aqi": "වායු ගුණාත්මක දර්ශකය",
      "highlights.uv": "පාරජම්බුල දර්ශකය",
      "highlights.pressure": "පීඩනය (hpa)",
      "highlights.sunrise_sunset": "හිරු උදාව සහ හිරු බැසීම",
      "highlights.precipitation": "වර්ෂාපතනය"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already protects against XSS
    },
  });

export default i18n;
