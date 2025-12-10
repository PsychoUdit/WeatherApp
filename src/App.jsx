import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showingCachedData, setShowingCachedData] = useState(false);
  const [retrying, setRetrying] = useState(false);

  // Cache and abort controller refs
  const cacheRef = useRef({});
  const abortControllerRef = useRef(null);
  const cacheTimeoutRef = useRef(null);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  const REQUEST_TIMEOUT = 10000; // 10 seconds
  const MAX_RETRIES = 1; // Retry once if failed

  // OpenWeatherMap API Configuration
  const API_KEY = 'cbb0bb154c0442d3fe78cfab3c7d33f3';
  const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

  // Using OpenWeatherMap API
  const INDIAN_CITIES = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Kolkata',
    'Chennai',
    'Hyderabad',
    'Pune',
    'Ahmedabad',
    'Jaipur',
    'Lucknow'
  ];

  // Fetch with timeout
  const fetchWithTimeout = async (url, signal, timeout = REQUEST_TIMEOUT) => {
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error('Request timeout'));
      }, timeout);
    });

    const fetchPromise = fetch(url, { signal });

    try {
      const response = await Promise.race([fetchPromise, timeoutPromise]);
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Check cache
  const getCachedData = (cityName) => {
    const normalizedCity = cityName.toLowerCase().trim();
    const cached = cacheRef.current[normalizedCity];
    
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
    return null;
  };

  // Set cache
  const setCachedData = (cityName, data) => {
    const normalizedCity = cityName.toLowerCase().trim();
    cacheRef.current[normalizedCity] = {
      data,
      timestamp: Date.now()
    };
  };

  // Fetch with retry logic
  const fetchWithRetry = async (fetchFunction, retries = MAX_RETRIES) => {
    try {
      return await fetchFunction();
    } catch (error) {
      if (retries > 0 && !error.message.includes('AbortError')) {
        // Show retry indicator
        setRetrying(true);
        // Wait 1 second before retrying
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRetrying(false);
        return fetchWithRetry(fetchFunction, retries - 1);
      }
      throw error;
    }
  };

  // Fetch weather data
  const fetchWeather = useCallback(async (cityName) => {
    if (!cityName.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');

    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    // Check cache first - show cached data immediately
    const cachedData = getCachedData(cityName);
    if (cachedData) {
      setWeatherData(cachedData.weather);
      setForecastData(cachedData.forecast);
      // Still fetch fresh data in background but don't show loading
      setLoading(false);
      setError('');
      
      // Show cache indicator
      setShowingCachedData(true);
      
      // Auto-hide cache indicator after 3 seconds
      if (cacheTimeoutRef.current) {
        clearTimeout(cacheTimeoutRef.current);
      }
      cacheTimeoutRef.current = setTimeout(() => {
        setShowingCachedData(false);
      }, 3000);
    } else {
      setLoading(true);
      setError('');
      setShowingCachedData(false);
    }

    try {
      // Fetch current weather and 5-day forecast from OpenWeatherMap
      const [weatherResponse, forecastResponse] = await Promise.all([
        fetchWithRetry(async () => {
          return await fetchWithTimeout(
            `${WEATHER_API_BASE}/weather?q=${encodeURIComponent(cityName)},IN&appid=${API_KEY}&units=metric`,
            signal
          );
        }),
        fetchWithRetry(async () => {
          return await fetchWithTimeout(
            `${WEATHER_API_BASE}/forecast?q=${encodeURIComponent(cityName)},IN&appid=${API_KEY}&units=metric`,
            signal
          );
        })
      ]);

      if (!weatherResponse.ok) {
        if (weatherResponse.status === 404) {
          throw new Error(`City "${cityName}" not found. Please check the spelling.`);
        }
        throw new Error('Failed to fetch weather data. Please try again.');
      }

      if (!forecastResponse.ok) {
        throw new Error('Failed to fetch forecast data. Please try again.');
      }

      const currentWeather = await weatherResponse.json();
      const forecastData = await forecastResponse.json();
      
      // OpenWeatherMap returns data in a format very close to what we need
      const transformedData = {
        ...currentWeather,
        main: {
          ...currentWeather.main,
          feels_like: currentWeather.main.feels_like,
        }
      };

      // Transform forecast data to match our format
      const transformedForecast = {
        list: forecastData.list.filter((item, index) => index % 8 === 0).slice(0, 5) // Get one entry per day
      };

      // Update state
      setWeatherData(transformedData);
      setForecastData(transformedForecast);
      
      // Cache the data
      setCachedData(cityName, {
        weather: transformedData,
        forecast: transformedForecast
      });
      
      setCity('');
      setError('');
    } catch (err) {
      // Don't show error if request was aborted (user is typing/clicking fast)
      if (err.name === 'AbortError') {
        return;
      }
      
      // Better error messages
      let errorMessage = 'Failed to fetch weather data';
      
      if (err.message.includes('not found')) {
        errorMessage = err.message;
      } else if (err.message.includes('not an Indian city')) {
        errorMessage = err.message;
      } else if (err.message.includes('Request timeout') || err.message.includes('timeout')) {
        errorMessage = 'Request timed out. The API is taking too long to respond. Please try again.';
      } else if (err.name === 'TypeError' || err.message.includes('Failed to fetch')) {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (err.message.includes('aborted')) {
        errorMessage = 'Request was cancelled. Please try again.';
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      
      // Only clear data if there's no cached data
      if (!cachedData) {
        setWeatherData(null);
        setForecastData(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  // Handle quick city button click
  const handleCityClick = (cityName) => {
    fetchWeather(cityName);
  };

  // Get weather icon
  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      '01d': '☀️',
      '01n': '🌙',
      '02d': '⛅',
      '02n': '☁️',
      '03d': '☁️',
      '03n': '☁️',
      '04d': '☁️',
      '04n': '☁️',
      '09d': '🌧️',
      '09n': '🌧️',
      '10d': '🌦️',
      '10n': '🌧️',
      '11d': '⛈️',
      '11n': '⛈️',
      '13d': '❄️',
      '13n': '❄️',
      '50d': '🌫️',
      '50n': '🌫️',
    };
    return iconMap[iconCode] || '🌡️';
  };

  // Format date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Format time
  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  // Get daily forecast (one per day)
  const getDailyForecast = () => {
    if (!forecastData) return [];
    
    const daily = [];
    const days = {};

    forecastData.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!days[date]) {
        days[date] = item;
        daily.push(item);
      }
    });

    return daily.slice(0, 5);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">🌤️ Indian Weather Hub</h1>
        <p className="app-subtitle">Real-time weather updates for cities across India</p>
      </header>

      <main className="weather-main">
        {/* Search Section */}
        <section className="search-section">
          <form onSubmit={handleSearch} className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Enter Indian city name (e.g., Mumbai, Delhi, Bangalore)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '🔄 Searching...' : '🔍 Search'}
            </button>
          </form>

          {/* Quick City Buttons */}
          <div className="quick-cities">
            <span className="quick-cities-label">⚡ Quick Access to Major Cities:</span>
            <div className="city-buttons">
              {INDIAN_CITIES.map((cityName) => (
                <button
                  key={cityName}
                  className="city-btn"
                  onClick={() => handleCityClick(cityName)}
                  disabled={loading}
                >
                  {cityName}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Cache Indicator */}
        {showingCachedData && !loading && (
          <div className="cache-indicator">
            <span className="cache-indicator-icon">⚡</span>
            <span>Showing cached data - Updating in background...</span>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>{retrying ? '🔄 Retrying request...' : 'Fetching weather data...'}</p>
          </div>
        )}

        {/* Weather Display */}
        {!loading && weatherData && (
          <div className="weather-display">
            {/* Current Weather */}
            <section className="current-weather">
              <div className="weather-header">
                <div className="location-info">
                  <h2>{weatherData.name}</h2>
                  <p>{formatDate(weatherData.dt)}</p>
                </div>
                <div className="weather-icon-large">
                  {getWeatherIcon(weatherData.weather[0].icon)}
                </div>
              </div>

              <div className="temperature-display">
                <div className="temp-main">
                  {Math.round(weatherData.main.temp)}
                  <span>°C</span>
                </div>
                <div className="weather-description">
                  {weatherData.weather[0].description}
                </div>
                <div className="feels-like">
                  Feels like {Math.round(weatherData.main.feels_like)}°C
                </div>
              </div>

              {/* Weather Stats */}
              <div className="weather-stats">
                <div className="stat-item">
                  <span className="stat-icon">💨</span>
                  <span className="stat-label">Wind Speed</span>
                  <span className="stat-value">{weatherData.wind.speed} m/s</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">💧</span>
                  <span className="stat-label">Humidity</span>
                  <span className="stat-value">{weatherData.main.humidity}%</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">🌡️</span>
                  <span className="stat-label">Pressure</span>
                  <span className="stat-value">{weatherData.main.pressure} hPa</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">👁️</span>
                  <span className="stat-label">Visibility</span>
                  <span className="stat-value">{(weatherData.visibility / 1000).toFixed(1)} km</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">🌅</span>
                  <span className="stat-label">Sunrise</span>
                  <span className="stat-value">{formatTime(weatherData.sys.sunrise)}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">🌇</span>
                  <span className="stat-label">Sunset</span>
                  <span className="stat-value">{formatTime(weatherData.sys.sunset)}</span>
                </div>
              </div>
            </section>

            {/* 5-Day Forecast */}
            {forecastData && (
              <section className="forecast-section">
                <h3>📅 5-Day Forecast</h3>
                <div className="forecast-grid">
                  {getDailyForecast().map((day, index) => (
                    <div key={index} className="forecast-card">
                      <div className="forecast-day">
                        {index === 0 ? 'Today' : formatDate(day.dt)}
                      </div>
                      <div className="forecast-icon">
                        {getWeatherIcon(day.weather[0].icon)}
                      </div>
                      <div className="forecast-temp">
                        {Math.round(day.main.temp)}°C
                      </div>
                      <div className="forecast-desc">
                        {day.weather[0].description}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Empty State */}
        {!loading && !weatherData && !error && (
          <div className="empty-state">
            <div className="empty-state-icon">🌏</div>
            <h3>Welcome to Indian Weather Hub</h3>
            <p>Search for a city or select from the quick access buttons above</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
