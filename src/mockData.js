// Mock weather data for testing when API is unavailable
export const mockWeatherData = {
  'mumbai': {
    weather: {
      name: 'Mumbai',
      coord: { lat: 19.0760, lon: 72.8777 },
      main: {
        temp: 28,
        feels_like: 31,
        humidity: 75,
        pressure: 1012,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 4.5,
        deg: 240,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 28, temp_max: 30, temp_min: 26 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 29, temp_max: 31, temp_min: 27 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 27, temp_max: 29, temp_min: 25 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 28, temp_max: 30, temp_min: 26 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 29, temp_max: 31, temp_min: 27 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
      ],
    },
  },
  'delhi': {
    weather: {
      name: 'Delhi',
      coord: { lat: 28.6139, lon: 77.2090 },
      main: {
        temp: 22,
        feels_like: 20,
        humidity: 45,
        pressure: 1015,
      },
      weather: [{
        description: 'Clear sky',
        icon: '01d',
      }],
      wind: {
        speed: 3.2,
        deg: 180,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 22, temp_max: 24, temp_min: 18 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 23, temp_max: 25, temp_min: 19 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 21, temp_max: 23, temp_min: 17 },
          weather: [{ description: 'Overcast', icon: '03d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 22, temp_max: 24, temp_min: 18 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 23, temp_max: 25, temp_min: 19 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
      ],
    },
  },
  'bangalore': {
    weather: {
      name: 'Bangalore',
      coord: { lat: 12.9716, lon: 77.5946 },
      main: {
        temp: 24,
        feels_like: 24,
        humidity: 60,
        pressure: 1010,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 3.8,
        deg: 220,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 24, temp_max: 26, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 25, temp_max: 27, temp_min: 23 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 24, temp_max: 26, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 25, temp_max: 27, temp_min: 23 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 24, temp_max: 26, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
      ],
    },
  },
  'kolkata': {
    weather: {
      name: 'Kolkata',
      coord: { lat: 22.5726, lon: 88.3639 },
      main: {
        temp: 26,
        feels_like: 26,
        humidity: 70,
        pressure: 1013,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 2.5,
        deg: 280,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
      ],
    },
  },
  'chennai': {
    weather: {
      name: 'Chennai',
      coord: { lat: 13.0827, lon: 80.2780 },
      main: {
        temp: 28,
        feels_like: 28,
        humidity: 65,
        pressure: 1011,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 3.0,
        deg: 260,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 28, temp_max: 30, temp_min: 26 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 29, temp_max: 31, temp_min: 27 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 27, temp_max: 29, temp_min: 25 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 28, temp_max: 30, temp_min: 26 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 29, temp_max: 31, temp_min: 27 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
      ],
    },
  },
  'hyderabad': {
    weather: {
      name: 'Hyderabad',
      coord: { lat: 17.3641, lon: 78.4711 },
      main: {
        temp: 26,
        feels_like: 26,
        humidity: 60,
        pressure: 1012,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 2.8,
        deg: 240,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
      ],
    },
  },
  'pune': {
    weather: {
      name: 'Pune',
      coord: { lat: 18.5204, lon: 73.8567 },
      main: {
        temp: 28,
        feels_like: 28,
        humidity: 75,
        pressure: 1012,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 3.5,
        deg: 220,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 28, temp_max: 30, temp_min: 26 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 29, temp_max: 31, temp_min: 27 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 27, temp_max: 29, temp_min: 25 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 28, temp_max: 30, temp_min: 26 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 29, temp_max: 31, temp_min: 27 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
      ],
    },
  },
  'lucknow': {
    weather: {
      name: 'Lucknow',
      coord: { lat: 26.8467, lon: 80.9462 },
      main: {
        temp: 26,
        feels_like: 26,
        humidity: 65,
        pressure: 1011,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 2.5,
        deg: 280,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
      ],
    },
  },
  'ahmedabad': {
    weather: {
      name: 'Ahmedabad',
      coord: { lat: 23.0225, lon: 72.5178 },
      main: {
        temp: 26,
        feels_like: 26,
        humidity: 65,
        pressure: 1011,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 2.5,
        deg: 280,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
      ],
    },
  },
  'jaipur': {
    weather: {
      name: 'Jaipur',
      coord: { lat: 26.9124, lon: 75.7873 },
      main: {
        temp: 26,
        feels_like: 26,
        humidity: 65,
        pressure: 1011,
      },
      weather: [{
        description: 'Partly cloudy',
        icon: '02d',
      }],
      wind: {
        speed: 2.5,
        deg: 280,
      },
      visibility: 10000,
      sys: {
        sunrise: Date.now() / 1000 - 6 * 3600,
        sunset: Date.now() / 1000 + 6 * 3600,
      },
      dt: Date.now() / 1000,
    },
    forecast: {
      list: [
        {
          dt: Date.now() / 1000,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 86400,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Light rain', icon: '10d' }],
        },
        {
          dt: Date.now() / 1000 + 172800,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
        {
          dt: Date.now() / 1000 + 259200,
          main: { temp: 27, temp_max: 29, temp_min: 23 },
          weather: [{ description: 'Clear sky', icon: '01d' }],
        },
        {
          dt: Date.now() / 1000 + 345600,
          main: { temp: 26, temp_max: 28, temp_min: 22 },
          weather: [{ description: 'Partly cloudy', icon: '02d' }],
        },
      ],
    },
  },
  
};

export const useMockData = (cityName) => {
  const normalizedCity = cityName.toLowerCase().trim();
  return mockWeatherData[normalizedCity] || null;
};
