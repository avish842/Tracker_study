import { createContext, useState, useEffect, useContext } from 'react';
import { settingsApi } from '../services/api';
import { useAuth } from './AuthContext';

const SettingsContext = createContext();

export const useSettingsContext = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
  const { user } = useAuth();
  const [globalSettings, setGlobalSettings] = useState({
    siteName: 'GATE Command Center',
    showGoals: true,
  });
  const [settingsLoading, setSettingsLoading] = useState(true);

  const loadSettings = async () => {
    if (!user) return;
    try {
      const res = await settingsApi.get();
      if (res.data) {
        setGlobalSettings(res.data);
      }
    } catch (err) {
      console.error('Failed to load global settings', err);
    } finally {
      setSettingsLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, [user]);

  const updateGlobalSettings = (newSettings) => {
    setGlobalSettings(newSettings);
  };

  return (
    <SettingsContext.Provider value={{ globalSettings, updateGlobalSettings, settingsLoading }}>
      {children}
    </SettingsContext.Provider>
  );
};
