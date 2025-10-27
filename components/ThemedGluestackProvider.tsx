'use client';
import { GluestackUIProvider as OriginalGluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { getThemeConfig } from '@/constants/Themes';
import { useTheme } from '@/contexts/ThemeContext';
import { colorScheme } from 'nativewind';
import React from 'react';

interface ThemedGluestackProviderProps {
  children: React.ReactNode;
}

export function ThemedGluestackProvider({ children }: ThemedGluestackProviderProps) {
  const { currentColorScheme, themeName } = useTheme();
  
  // Aplica o tema customizado
  const themeConfig = getThemeConfig(themeName, currentColorScheme);
  
  // Aplica as variáveis CSS do tema
  React.useEffect(() => {
    colorScheme.set(currentColorScheme);
  }, [currentColorScheme]);

  return (
    <OriginalGluestackUIProvider mode={currentColorScheme} style={themeConfig}>
      {children}
    </OriginalGluestackUIProvider>
  );
}
