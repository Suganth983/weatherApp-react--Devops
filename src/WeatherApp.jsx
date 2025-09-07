import React, { useState } from 'react';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [result, setResult] = useState('');
  const apiKey = 'a886a6c2925b4a04277167327aa8d417'; // Your API key

  const getWeather = async () => {
    if (!city.trim()) {
      setResult(<p>Please enter a city name.</p>);
      return;
    }

    console.log("Fetching weather for:", city);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      console.log("Response status:", response.status);

      const data = await response.json();
      console.log("Data received:", data);

      if (data.cod === 200) {
        setResult(
          <div>
            <h3>{data.name}, {data.sys.country}</h3>
            <p><strong>Temperature:</strong> {data.main.temp} °C</p>
            <p><strong>Weather:</strong> {data.weather[0].description}</p>
          </div>
        );
      } else {
        setResult(<p>City not found. Please try again.</p>);
      }
    } catch (error) {
      setResult(<p>Error fetching data. Please try again later.</p>);
      console.error("API error:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Simple Weather App</h1>
      <div style={styles.weatherContainer}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          style={styles.input}
        />
        <button onClick={getWeather} style={styles.button}>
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
