import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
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
        '/forecast?latitude=6.9271&longitude=79.8612&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto',
    }),
  }),
});

export const { useGetColomboWeatherQuery } = weatherApi;