import React, { useState } from 'react';
import '../style/Weather.css';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';

const initialWeatherData = [
  { city: "Tunis", temperature: 18, icon: "/assets/some_clouds.png" },
  { city: "Bizerte", temperature: 22, icon: "/assets/some_sun.png" },
  { city: "Sousse", temperature: 14, icon: "/assets/some_rain.png" },
  { city: "Gafsa", temperature: 25, icon: "/assets/some_sun.png" },
];

export default function Weather() {
  const [weatherData, setWeatherData] = useState(initialWeatherData);

  const handleSearch = (city) => {
    if (!city) {
      setWeatherData(initialWeatherData); 
      return;
    }
    const filtered = initialWeatherData.filter(item =>
      item.city.toLowerCase().includes(city.toLowerCase())
    );
    setWeatherData(filtered);
  };

  return (
    <div className="weather-page">
      <h1>Weather</h1>

      <SearchBar onSearch={handleSearch} />

      <div className="weather-cards">
        {weatherData.map((item, index) => (
          <WeatherCard
            key={index}
            city={item.city}
            temperature={item.temperature}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}