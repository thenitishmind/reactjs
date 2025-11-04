import React, { useState, useEffect } from 'react'
import './App.css'

// Mock weather data
const mockWeatherData = {
  'New York': { temp: 22, condition: 'Sunny', humidity: 65, wind: 12 },
  'London': { temp: 15, condition: 'Cloudy', humidity: 80, wind: 8 },
  'Tokyo': { temp: 28, condition: 'Rainy', humidity: 75, wind: 15 },
  'Mumbai': { temp: 32, condition: 'Hot', humidity: 70, wind: 10 },
  'Delhi': { temp: 30, condition: 'Sunny', humidity: 60, wind: 14 }
}

function App() {
  const [city, setCity] = useState('New York')
  const [weather, setWeather] = useState(mockWeatherData['New York'])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (mockWeatherData[city]) {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setWeather(mockWeatherData[city])
        setLoading(false)
      }, 500)
    }
  }, [city])

  const getWeatherIcon = (condition) => {
    const icons = {
      'Sunny': '☀️',
      'Cloudy': '☁️',
      'Rainy': '🌧️',
      'Hot': '🔥',
      'Snowy': '❄️'
    }
    return icons[condition] || '🌤️'
  }

  const getWeatherColor = (temp) => {
    if (temp >= 30) return '#e74c3c'
    if (temp >= 20) return '#f39c12'
    return '#3498db'
  }

  return (
    <div className="app">
      <header>
        <h1>🌤️ Weather App</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="weather-card">
        <div className="city-selector">
          <label>Select City:</label>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {Object.keys(mockWeatherData).map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading weather data...</div>
        ) : (
          <>
            <div className="weather-main">
              <div className="weather-icon">{getWeatherIcon(weather.condition)}</div>
              <div className="temperature" style={{ color: getWeatherColor(weather.temp) }}>
                {weather.temp}°C
              </div>
              <div className="condition">{weather.condition}</div>
              <div className="city-name">{city}</div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <span className="label">Humidity</span>
                <span className="value">{weather.humidity}%</span>
              </div>
              <div className="detail-item">
                <span className="label">Wind Speed</span>
                <span className="value">{weather.wind} km/h</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default App

