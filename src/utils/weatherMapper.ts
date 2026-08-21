// Open-Meteo uses WMO Weather interpretation codes
// https://open-meteo.com/en/docs

export const getWeatherIconUrl = (code: number, isDay: boolean = true): string => {
  // Using Microsoft's Fluent 3D Emojis (which are open source) to perfectly match the 3D aesthetic!
  // You can easily swap these URLs with local paths like '/icons/sun.png' if you download the Vecteezy ones later.
  
  if (code === 0) { // Clear sky
    return isDay 
      ? 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Sun.png' 
      : 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Crescent%20Moon.png';
  }
  
  if ([1, 2, 3].includes(code)) { // Mainly clear, partly cloudy, overcast
    return isDay
      ? 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Sun%20Behind%20Cloud.png'
      : 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud.png';
  }
  
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) { // Drizzle / Rain / Showers
    return 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud%20with%20Rain.png';
  }
  
  if ([71, 73, 75, 77, 85, 86].includes(code)) { // Snow
    return 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud%20with%20Snow.png';
  }
  
  if ([95, 96, 99].includes(code)) { // Thunderstorm
    return 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud%20with%20Lightning%20and%20Rain.png';
  }

  // Fallback
  return 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud.png';
};
