# Weather App

A weather app made with React. Enter a city name and it shows the
current weather and the forecast. It uses the OpenWeather API.

## Features

- Current weather (temperature, humidity, wind speed, description)
- 5 day forecast
- Shows cached data if the API call fails, so the page still works
  offline for a while
- Retries the request once if it fails

## Run

```
npm install
npm run dev
```

Open http://localhost:5173.

## API Key

The API key is hardcoded in src/App.jsx (API_KEY constant). It's a free
OpenWeather key, only works for a limited number of requests per day.
If it stops working, create a free account at
https://openweathermap.org and replace the key.

Without a key the app falls back to the mock data in src/mockData.js.
