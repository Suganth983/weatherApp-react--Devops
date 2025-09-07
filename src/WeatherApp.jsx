import React, { useState } from 'react';

// Separate API call logic for easier testing/CI
const fetchWeather = async (city, apiKey) => {
  if (!city.trim()) return { error: 'Please enter a city name.' };

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    if (response.ok) return { data };
    return { error: data.message || 'City not found. Please try again.' };
  } catch (error) {
    console.error('API error:', error);
    return { error: 'Error fetching data. Please try again later.' };
  }
};

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [result, setResult] = useState('');
  const apiKey = process.env.REACT_APP_WEATHER_API_KEY; // Use env variable for CI/CD

  const handleGetWeather = async () => {
    const { data, error } = await fetchWeather(city, apiKey);

    if (error) {
      setResult(<p>{error}</p>);
    } else {
      setResult(
        <div>
          <h3>{data.name}, {data.sys.country}</h3>
          <p><strong>Temperature:</strong> {data.main.temp} °C</p>
          <p><strong>Weather:</strong> {data.weather[0].description}</p>
        </div>
      );
    }
  };

  return (
    <div style={styles.container}>
      <h1>Weather App</h1>
      <div style={styles.weatherContainer}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          style={styles.input}
        />
        <button onClick={handleGetWeather} style={styles.button}>
          Get Weather
        </button>
        <div>{result}</div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#e0f7fa',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '50px',
    minHeight: '100vh',
  },
  weatherContainer: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
    width: '300px',
  },
  input: {
    padding: '10px',
    width: '80%',
    marginBottom: '10px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#00796b',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
  },
};

export default WeatherApp;
