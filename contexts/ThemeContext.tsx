import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

// Temas baseados em cores de animais - não dependem de dark/light mode
export type ThemeName = 
  | 'preto-branco'      // Preto e Branco (Panda, Husky)
  | 'caramelo'          // Caramelo (Golden Retriever)
  | 'marrom'            // Marrom (Chocolate Labrador)
  | 'preto'             // Preto (Labrador preto)
  | 'branco'            // Branco (Samoieda)
  | 'tigrado'           // Tigrado/Malhado (Tigre, Bengal)
  | 'tricolor';         // Tricolor (Beagle, Calico)

// Mantém o modo apenas para adaptar a interface (textos, fundos)
export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  themeMode: ThemeMode;
  themeName: ThemeName;
  currentColorScheme: 'light' | 'dark';
  setThemeMode: (mode: ThemeMode) => void;
  setThemeName: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_MODE_KEY = '@app_theme_mode';
const THEME_NAME_KEY = '@app_theme_name';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useSystemColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [themeName, setThemeNameState] = useState<ThemeName>('caramelo');
  const [isLoading, setIsLoading] = useState(true);

  // Determina o esquema de cores atual baseado no modo
  const currentColorScheme: 'light' | 'dark' = 
    themeMode === 'system' 
      ? (systemColorScheme === 'dark' ? 'dark' : 'light')
      : themeMode;

  // Carrega as preferências salvas
  useEffect(() => {
    const loadThemePreferences = async () => {
      try {
        const savedMode = await AsyncStorage.getItem(THEME_MODE_KEY);
        const savedName = await AsyncStorage.getItem(THEME_NAME_KEY);
        
        if (savedMode) {
          setThemeModeState(savedMode as ThemeMode);
        }
        if (savedName) {
          setThemeNameState(savedName as ThemeName);
        }
      } catch (error) {
        console.error('Error loading theme preferences:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadThemePreferences();
  }, []);

  const setThemeMode = async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(THEME_MODE_KEY, mode);
      setThemeModeState(mode);
    } catch (error) {
      console.error('Error saving theme mode:', error);
    }
  };

  const setThemeName = async (name: ThemeName) => {
    try {
      await AsyncStorage.setItem(THEME_NAME_KEY, name);
      setThemeNameState(name);
    } catch (error) {
      console.error('Error saving theme name:', error);
    }
  };

  if (isLoading) {
    return null; // Ou um loading spinner
  }

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        themeName,
        currentColorScheme,
        setThemeMode,
        setThemeName,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
