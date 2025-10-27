import { themeMetadata } from '@/constants/Themes';
import type { ThemeMode, ThemeName } from '@/contexts/ThemeContext';
import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ThemeScreen() {
  const { themeMode, themeName, setThemeMode, setThemeName } = useTheme();

  const themeModes: { value: ThemeMode; label: string; description: string; icon: string }[] = [
    { value: 'light', label: 'Claro', description: 'Sempre claro', icon: '☀️' },
    { value: 'dark', label: 'Escuro', description: 'Sempre escuro', icon: '🌙' },
    { value: 'system', label: 'Sistema', description: 'Segue o sistema', icon: '⚙️' },
  ];

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-typography-900 mb-2">
            🐾 Escolha a Pelagem
          </Text>
          <Text className="text-base text-typography-600">
            Selecione uma cor de animal para personalizar o app
          </Text>
        </View>

        {/* Modo do Tema */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Modo de Aparência
          </Text>
          {themeModes.map((mode) => (
            <TouchableOpacity
              key={mode.value}
              onPress={() => setThemeMode(mode.value)}
              className={`p-4 mb-3 rounded-2xl border-2 ${
                themeMode === mode.value
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-outline-200 bg-background-50'
              }`}
              activeOpacity={0.7}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                  <Text className="text-2xl mr-3">{mode.icon}</Text>
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-typography-900">
                      {mode.label}
                    </Text>
                    <Text className="text-sm text-typography-600 mt-1">
                      {mode.description}
                    </Text>
                  </View>
                </View>
                {themeMode === mode.value && (
                  <View className="w-6 h-6 rounded-full bg-primary-500 items-center justify-center">
                    <Text className="text-white text-xs font-bold">✓</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Cor do Tema */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            🐕 Pelagens Disponíveis
          </Text>
          {(Object.keys(themeMetadata) as ThemeName[]).map((theme) => {
            const metadata = themeMetadata[theme];
            return (
              <TouchableOpacity
                key={theme}
                onPress={() => setThemeName(theme)}
                className={`p-4 mb-3 rounded-2xl border-2 ${
                  themeName === theme
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-outline-200 bg-background-50'
                }`}
                activeOpacity={0.7}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <View
                      style={[
                        styles.colorCircle,
                        { backgroundColor: metadata.color },
                      ]}
                    />
                    <View className="ml-3 flex-1">
                      <Text className="text-lg font-semibold text-typography-900">
                        {metadata.name}
                      </Text>
                      <Text className="text-sm text-typography-600 mt-1">
                        {metadata.description}
                      </Text>
                    </View>
                  </View>
                  {themeName === theme && (
                    <View className="w-6 h-6 rounded-full bg-primary-500 items-center justify-center">
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Preview */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Preview
          </Text>
          <View className="p-6 rounded-2xl bg-background-50 border-2 border-outline-200">
            {/* Color swatches */}
            <View className="flex-row mb-4" style={{ gap: 8 }}>
              <View className="flex-1 h-16 rounded-xl bg-primary-400" />
              <View className="flex-1 h-16 rounded-xl bg-primary-500" />
              <View className="flex-1 h-16 rounded-xl bg-primary-600" />
            </View>
            
            {/* Text preview */}
            <Text className="text-xl font-bold text-primary-900 mb-2">
              Título de Exemplo
            </Text>
            <Text className="text-base text-typography-700 mb-2">
              Este é um subtítulo usando as cores do tema.
            </Text>
            <Text className="text-sm text-typography-600 mb-4">
              Este é um texto de exemplo para visualizar como ficará com o tema selecionado. As cores se ajustam automaticamente.
            </Text>
            
            {/* Button preview */}
            <TouchableOpacity 
              className="bg-primary-500 p-4 rounded-xl mb-3"
              activeOpacity={0.8}
            >
              <Text className="text-white text-center font-semibold text-base">
                Botão Primário
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className="bg-primary-600 p-4 rounded-xl border-2 border-primary-700"
              activeOpacity={0.8}
            >
              <Text className="text-white text-center font-semibold text-base">
                Botão Secundário
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  colorCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#e5e7eb',
  },
});
