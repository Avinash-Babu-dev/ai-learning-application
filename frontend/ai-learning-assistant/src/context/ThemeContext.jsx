import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    const initialTheme = savedTheme || 'light';
    const root = document.documentElement;
    
    // Apply theme immediately to prevent flash
    root.classList.remove('light', 'dark');
    root.classList.add(initialTheme);
    
    return initialTheme;
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Force remove both classes
    root.classList.remove('light', 'dark');
    
    // Force add the current theme class
    root.classList.add(theme);
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
    
    // Force a repaint to ensure styles are applied
    void root.offsetHeight;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

export default ThemeContext;
