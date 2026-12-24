'use client'
import React, { useState, useEffect } from 'react';
import { Moon } from 'lucide-react';

// The visitor's own weekday, so it always agrees with the clock beside it.
const localDay = (date) => date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();

const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState({
    temperature: 27,
    condition: 'PARTLY SUNNY',
    location: 'LAGOS, NIGERIA',
    time: '12:30:02',
    day: 'SUNDAY'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Server resolves coords from edge geo headers / IP — no permission
    // prompt, but still local to the visitor when those are available.
    const fetchWeather = async () => {
      try {
        const response = await fetch('/api/weather')
        if (!response.ok) throw new Error('Failed to fetch weather')
        const data = await response.json()
        if (data.error) throw new Error(data.error)
        if (!Number.isFinite(data.temperature) || !data.condition || !data.location) throw new Error('Incomplete weather data')
        setWeatherData({
          temperature: Math.round(data.temperature),
          condition: data.condition.toUpperCase(),
          location: data.location.toUpperCase(),
          time: data.time,
          day: localDay(new Date()),
          isNight: Boolean(data.isNight),
        })
        setError(null)
      } catch (err) {
        // Keep the default mock data on failure — no error UI.
      } finally {
        setLoading(false)
      }
    }

    fetchWeather();

    // Update time every second
    const timeInterval = setInterval(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      });
      setWeatherData(prev => ({ ...prev, time: timeString, day: localDay(now) }));
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Get weather icon based on condition
  const getWeatherIcon = () => {
    const condition = weatherData.condition.toLowerCase();
    
    if (weatherData.isNight && condition === 'clear') {
      return (
        <Moon aria-hidden="true" className="w-32 h-32 p-4 text-dark-blue" fill="#F5F4EE" strokeWidth={1} />
      );
    } else if (condition.includes('sunny') || condition.includes('clear')) {
      return (
        <img src="/sunPro.png" alt="sun" className="w-32 h-32" />
      );
    } else if (condition.includes('cloudy') || condition.includes('partly') || (weatherData.isNight && !condition.includes('rain'))) {
      return (
       <img src="/Cloud.png" alt="cloudy" className="w-32 h-32" />
      );
    } else if (condition.includes('rain')) {
      return (
       <img src="/Rain.png" alt="rain" className="w-32 h-32" />
      );
    } else {
      // Default icon
      return (
        <img src="/Sunn.png" alt="cloudy" className="w-32 h-32" />
      );
    }
  };

  return (
    <div className="bg-[#8DAAFF] border-[2px] border-dark-blue rounded-[26px] p-6 md:p-8 h-auto md:h-[461px]">
      <div className="flex flex-col items-center gap-2 justify-center text-center">
        {loading ? (
          <div className="mb-4 h-32 flex items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-dark-blue"></div>
          </div>
        ) : (
          <div className="mb-4">
            {getWeatherIcon()}
          </div>
        )}
        <p className="text-dark-blue font-semibold mb-2">
          {loading ? 'Loading...' : weatherData.condition}
        </p>
        <p className="text-black font-bold text-2xl mb-2 font-serif tabular-nums">
          {weatherData.temperature}°C <span className="font-serif relative">|</span> {weatherData.time}
        </p>
        <p className="text-black text-xs">
          • {weatherData.location}, {weatherData.day}
        </p>
        {error && (
          <p className="text-red-500 text-xs mt-2">Unable to fetch weather</p>
        )}
      </div>
    </div>
  );
};

export default WeatherWidget;

