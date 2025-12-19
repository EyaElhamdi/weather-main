import React, { useState, useEffect } from 'react';
import '../style/Header.css';

export default function Header() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      setCurrentDate(now.toLocaleDateString());
    };
    updateDate();
    const interval = setInterval(updateDate, 1000 * 60); 
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <h1>Weather App</h1>
      <span className="date">{currentDate}</span>
    </header>
  );
}
