import { createContext, useContext, useEffect, useState } from 'react';

// Light / dark theme. The choice is remembered in localStorage ("fw-theme").
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(function () {
    return localStorage.getItem('fw-theme') || 'light';
  });

  // Put the theme on the <html> element: the CSS variables do the rest.
  useEffect(function () {
    if (theme === 'dark')
       document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('fw-theme', next);
    setTheme(next);
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>
    {children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
