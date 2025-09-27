import React, { useState, useEffect } from 'react';
import './App.css';

import Hero    from './Hero';
import About   from './About';
import Contact from './Contact';

export default function App() {
  
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="App">
    
       <Hero
        avatar="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDWjRVVdRaeZQQz2BW5ZrptcLNW2ZG5alJmA&s"
        name="Hello! I Am Mayank Kumar Acharya"
        message="Welcome to my React portfolio!"
      />

      
      <div className="container">
        <button className="toggle-btn" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <div className="content">
          <About>
            <p>I’m a budding React developer learning to build component‑based UIs.</p>
            <p>This was my Week 0 project, now refactored into React components!</p>
          </About>

          <Contact
            email="mayank@example.com"
            phone="+91 12345 67890"
          />
        </div>
      </div>
    </div>
  );
}



