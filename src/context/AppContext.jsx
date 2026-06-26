import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { currentUser } = useAuth();

  const [user, setUser] = useState(
    currentUser || { name: '', email: '', role: '' }
  );
  const [theme,  setTheme]  = useState('light');
  const [notifs, setNotifs] = useState({ taskUpdates: true, taskDue: true, completions: false });

  // Sync user state when currentUser changes (login/logout)
  useEffect(() => {
    if (currentUser) setUser(currentUser);
  }, [currentUser]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const initials = user.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme, notifs, setNotifs, initials }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}