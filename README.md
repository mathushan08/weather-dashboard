# Weather Dashboard

A real-time weather dashboard built with React and TypeScript, featuring live weather data, a 7-day forecast, air quality metrics, and multi-language support. The application is deployed on Firebase Hosting.

**Live Application:** https://weather-dash-mathushan.web.app

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Internationalisation](#internationalisation)
- [Deployment](#deployment)
- [Branch History](#branch-history)

---

## Overview

This dashboard provides real-time weather information for a configured location using the Open-Meteo API, which is a free and open-source weather API requiring no authentication key. The interface is built around a dark, modern card-based design system and is fully responsive on desktop viewports.

---

## Features

- Live current weather conditions (temperature, humidity, wind speed, weather description)
- 7-day daily forecast with dynamic weather icons
- Today's Overview grid displaying:
  - Air Quality Index (European AQI via Open-Meteo Air Quality API)
  - UV Index
  - Atmospheric Pressure
  - Sunrise and Sunset times
  - Hourly precipitation probability chart
- Dynamic 3D weather icons that change based on live WMO weather codes
- Multi-language support (English and Tamil)
- Custom 404 Not Found page
- Deployed and hosted on Firebase Hosting

---

## Technology Stack

### React 19 with TypeScript

React is used as the UI framework for its component model, which maps cleanly to the card-based layout of the dashboard. Each panel (sidebar, forecast row, highlights grid) is an isolated, self-contained component that fetches and renders its own data. TypeScript was added to enforce strict typing on the API response shapes, preventing runtime errors from malformed or missing API fields.

### Vite 8

Vite is the build tool and development server. It was chosen over Create React App because of its significantly faster cold-start times and Hot Module Replacement, which makes iterative UI development much quicker. The production build uses Rolldown for tree-shaking and minification.

### Material UI (MUI) v9

MUI provides the foundational component library (Card, Typography, Box, TextField, Button, SvgIcon). It was selected because it ships a complete dark mode theming system out of the box, which allowed the entire colour palette, border radius, and typography scale to be defined once in a central theme file and automatically applied to all components. This avoided writing custom CSS for every element.

### Redux Toolkit with RTK Query

Redux Toolkit is used for global state management. RTK Query, which is built into Redux Toolkit, handles all API data fetching. It was chosen specifically because it provides automatic caching, deduplication, and loading/error states for API calls with zero boilerplate. Both the weather endpoint and the air quality endpoint are defined as RTK Query endpoints, so the data is fetched once, cached, and shared across all dashboard components without prop drilling.

### Recharts

Recharts is the charting library used to render the precipitation probability chart. It was selected because it is built natively on React and SVG, integrates directly with React's component model, and supports responsive containers out of the box. The chart maps live hourly precipitation probability data from the API onto an area chart with custom axis formatting.

### i18next with react-i18next

i18next is the internationalisation framework. It was chosen because it is the industry standard for React i18n, supports browser language detection automatically, and allows translation keys to be loaded from simple JSON-structured objects. The dashboard supports English and Tamil, with a language switcher component that toggles between them at runtime without a page reload.

### react-router-dom v7

React Router is used for client-side routing. It manages the two routes in the application: the main dashboard at `/` and the 404 Not Found page at `*`. The `createBrowserRouter` API is used, which is the current recommended approach in v7 and supports future data loading patterns.

### Open-Meteo API

Open-Meteo is a free, open-source weather API with no authentication key required. Two separate endpoints are used:

- **Forecast API** (`api.open-meteo.com`): Provides current conditions, hourly data, and 7-day daily forecasts.
- **Air Quality API** (`air-quality-api.open-meteo.com`): Provides the European AQI metric for the configured location.

It was chosen because it has no rate limits for non-commercial use, covers all the required data points (UV index, surface pressure, precipitation probability, sunrise/sunset), and returns structured JSON that is straightforward to type with TypeScript interfaces.

### Firebase Hosting

Firebase Hosting is used to serve the production build. It was selected for its global CDN distribution, zero-configuration SSL certificate provisioning, and simple CLI-based deployment workflow. The hosting configuration includes a SPA rewrite rule so that React Router handles all URL paths correctly, and asset caching headers for JS and CSS files.

---

## Project Structure

```
weather-dashboard/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   └── LanguageSwitcher.tsx     # Language toggle button
│   │   └── dashboard/
│   │       ├── CurrentWeatherSidebar.tsx # Left panel with current conditions
│   │       ├── DashboardLayout.tsx       # Two-column grid wrapper
│   │       ├── ForecastRow.tsx           # 7-day forecast grid
│   │       └── HighlightsGrid.tsx        # AQI, UV, Pressure, Precipitation, Sunrise/Sunset
│   ├── i18n/
│   │   └── config.ts                    # i18next configuration with EN and Tamil translations
│   ├── pages/
│   │   ├── Dashboard.tsx                # Main page assembling all dashboard components
│   │   └── NotFound.tsx                 # Custom 404 page
│   ├── routes/
│   │   └── index.tsx                    # Route definitions
│   ├── services/
│   │   └── weatherApi.ts               # RTK Query API slice for weather and air quality
│   ├── store/
│   │   └── index.ts                     # Redux store configuration
│   ├── theme/
│   │   └── theme.ts                     # MUI dark theme with custom colour palette
│   ├── utils/
│   │   └── weatherMapper.ts             # WMO weather code to icon URL mapper
│   ├── App.tsx                          # Root component with RouterProvider
│   └── main.tsx                         # Entry point with Redux and Theme providers
├── firebase.json                        # Firebase Hosting configuration
├── .firebaserc                          # Firebase project linkage
├── .gitignore
├── index.html                           # HTML entry point with Inter font
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

Clone the repository:

```bash
git clone https://github.com/mathushan08/weather-dashboard.git
cd weather-dashboard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## Environment Configuration

The project includes environment files for different build targets:

| File | Purpose |
|---|---|
| `.env.staging` | Environment variables for staging builds |
| `.env.production` | Environment variables for production builds |

These files are excluded from version control via `.gitignore`. Do not commit API keys or sensitive values to the repository.

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| Development server | `npm run dev` | Starts Vite dev server with HMR |
| Production build | `npm run build` | Type-checks with tsc then builds with Vite |
| Staging build | `npm run build:staging` | Builds using `.env.staging` environment |
| Production build | `npm run build:live` | Builds using `.env.production` environment |
| Preview build | `npm run preview` | Serves the production build locally |

---

## API Reference

### Weather Forecast Endpoint

```
GET https://api.open-meteo.com/v1/forecast
    ?latitude=6.9271
    &longitude=79.8612
    &current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,surface_pressure,uv_index
    &hourly=precipitation_probability
    &daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset
    &timezone=auto
```

### Air Quality Endpoint

```
GET https://air-quality-api.open-meteo.com/v1/air-quality
    ?latitude=6.9271
    &longitude=79.8612
    &current=european_aqi
```

### WMO Weather Code Mapping

The `weatherMapper.ts` utility maps WMO weather interpretation codes returned by the API to 3D icon URLs from the Animated Fluent Emojis library:

| WMO Code | Condition | Icon |
|---|---|---|
| 0 | Clear sky | Sun (day) / Crescent Moon (night) |
| 1, 2, 3 | Partly cloudy / Overcast | Sun Behind Cloud (day) / Cloud (night) |
| 51-65, 80-82 | Drizzle / Rain / Showers | Cloud with Rain |
| 71-77, 85-86 | Snow | Cloud with Snow |
| 95, 96, 99 | Thunderstorm | Cloud with Lightning and Rain |

---

## Internationalisation

Translations are defined in `src/i18n/config.ts`. The application currently supports:

| Language | Code |
|---|---|
| English | `en` |
| Tamil | `ta` |

The language switcher in the top-right corner of the dashboard toggles between languages at runtime. To add a new language, add a new resource block in `src/i18n/config.ts` with the appropriate ISO 639-1 language code and translated key-value pairs.

---

## Deployment

The application is deployed to Firebase Hosting. The `firebase.json` configuration sets the `dist/` folder as the public directory, includes a SPA rewrite rule for React Router compatibility, and applies long-term cache headers to static assets.

To redeploy after making changes:

```bash
npm run build
firebase deploy
```

Firebase project: `weather-dash-mathushan`
Firebase console: https://console.firebase.google.com/project/weather-dash-mathushan/overview

---

## Branch History

The repository follows a feature branch workflow. Each branch represents a discrete phase of development:

| Branch | Description |
|---|---|
| `master` | Production-ready code. Receives merged feature branches. |
| `feat/i18n` | Multi-language support, live API extensions, UI layout refactor, 404 redesign, Firebase deployment |
| `feat/main-content` | Forecast row and highlights grid components |
| `feat/dashboard-layout` | Two-column dashboard layout and sidebar |
| `feat/rtk-query` | Redux store setup and RTK Query API slice |
| `feat/theme-setup` | MUI dark theme, routing, and base project migration |
