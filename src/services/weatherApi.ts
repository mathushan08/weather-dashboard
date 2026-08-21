import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    surface_pressure: number;
    uv_index: number;
  };
  hourly: {
    time: string[];
    precipitation_probability: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    sunrise: string[];
    sunset: string[];
  };
}

export interface AirQualityResponse {
  current: {
    european_aqi: number;
  };
}

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.open-meteo.com/v1' 
  }),
  endpoints: (builder) => ({
    getColomboWeather: builder.query<WeatherResponse, void>({
      query: () => 
        '/forecast?latitude=6.9271&longitude=79.8612&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,surface_pressure,uv_index&hourly=precipitation_probability&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset&timezone=auto',
    }),
    getColomboAirQuality: builder.query<AirQualityResponse, void>({
      queryFn: async () => {
        try {
          const res = await fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=6.9271&longitude=79.8612&current=european_aqi');
          const data = await res.json();
          return { data };
        } catch (error: any) {
          return { error: { status: 'FETCH_ERROR', error: String(error) } };
        }
      }
    })
  }),
});

export const { useGetColomboWeatherQuery, useGetColomboAirQualityQuery } = weatherApi;