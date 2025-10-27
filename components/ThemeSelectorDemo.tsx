import { themeMetadata } from '@/constants/Themes';
import type { ThemeName } from '@/contexts/ThemeContext';
import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

/**
 * Componente de demonstração completo que mostra:
 * - Como usar o hook useTheme
 * - Como criar um seletor de pelagem customizado
 * - Como aplicar cores de animais dinamicamente
 * - Como criar componentes que respondem às pelagens
 */
export default function ThemeSelectorDemo() {
  const { themeName, currentColorScheme, setThemeName } = useTheme();

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        {/* Header com informações da pelagem atual */}
        <View className="mb-6 p-6 bg-primary-500 rounded-2xl">
          <Text className="text-2xl font-bold text-white mb-2">
            Pelagem Atual
          </Text>
          <Text className="text-white text-base opacity-90">
            {themeMetadata[themeName].name}
          </Text>
          <Text className="text-white text-sm opacity-75 mt-1">
            {themeMetadata[themeName].description}
          </Text>
          <Text className="text-white text-sm opacity-75 mt-1">
            Modo: {currentColorScheme === 'dark' ? 'Escuro 🌙' : 'Claro ☀️'}
          </Text>
        </View>

        {/* Seletor de pelagem em grid */}
        <Text className="text-xl font-bold text-typography-900 mb-4">
          🐾 Escolha uma Pelagem
        </Text>
        
        <View className="flex-row flex-wrap" style={{ gap: 12 }}>
          {(Object.keys(themeMetadata) as ThemeName[]).map((theme) => {
            const metadata = themeMetadata[theme];
            const isSelected = themeName === theme;

            return (
              <TouchableOpacity
                key={theme}
                onPress={() => setThemeName(theme)}
                className={`flex-1 min-w-[45%] p-4 rounded-xl border-2 ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-outline-200 bg-background-50'
                }`}
                activeOpacity={0.7}
              >
                <View
                  style={{
                    width: '100%',
                    height: 60,
                    backgroundColor: metadata.color,
                    borderRadius: 8,
                    marginBottom: 12,
                  }}
                />
                <Text className="text-base font-semibold text-typography-900 mb-1">
                  {metadata.name}
                </Text>
                <Text className="text-xs text-typography-600">
                  {metadata.description}
                </Text>
                {isSelected && (
                  <View className="absolute top-2 right-2 w-6 h-6 bg-primary-500 rounded-full items-center justify-center">
                    <Text className="text-white text-xs font-bold">✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Preview de componentes */}
        <View className="mt-8">
          <Text className="text-xl font-bold text-typography-900 mb-4">
            Preview dos Componentes
          </Text>

          {/* Exemplo de Card */}
          <View className="mb-4 p-4 bg-background-50 border border-outline-200 rounded-xl">
            <Text className="text-lg font-semibold text-primary-900 mb-2">
              Card de Exemplo
            </Text>
            <Text className="text-sm text-typography-600 mb-3">
              Este card se adapta automaticamente ao tema selecionado.
            </Text>
            <TouchableOpacity className="bg-primary-500 p-3 rounded-lg">
              <Text className="text-white text-center font-semibold">
                Ação Principal
              </Text>
            </TouchableOpacity>
          </View>

          {/* Exemplo de Lista */}
          <View className="mb-4">
            <Text className="text-base font-semibold text-typography-900 mb-2">
              Lista de Itens
            </Text>
            {[1, 2, 3].map((item) => (
              <View
                key={item}
                className="flex-row items-center justify-between p-3 mb-2 bg-background-50 border border-outline-200 rounded-lg"
              >
                <Text className="text-sm text-typography-900">
                  Item {item}
                </Text>
                <View className="w-8 h-8 bg-primary-500 rounded-full items-center justify-center">
                  <Text className="text-white font-bold text-xs">
                    {item}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Exemplo de Badges */}
          <View className="mb-4">
            <Text className="text-base font-semibold text-typography-900 mb-2">
              Tags/Badges
            </Text>
            <View className="flex-row flex-wrap" style={{ gap: 8 }}>
              <View className="px-3 py-1 bg-primary-100 rounded-full">
                <Text className="text-primary-700 text-xs font-semibold">
                  Tag 1
                </Text>
              </View>
              <View className="px-3 py-1 bg-primary-500 rounded-full">
                <Text className="text-white text-xs font-semibold">
                  Tag 2
                </Text>
              </View>
              <View className="px-3 py-1 bg-primary-200 rounded-full">
                <Text className="text-primary-800 text-xs font-semibold">
                  Tag 3
                </Text>
              </View>
            </View>
          </View>

          {/* Gradiente de cores do tema */}
          <View className="mb-4">
            <Text className="text-base font-semibold text-typography-900 mb-2">
              Paleta de Cores
            </Text>
            <View className="flex-row" style={{ gap: 4 }}>
              <View className="flex-1 h-12 bg-primary-300 rounded-l-lg" />
              <View className="flex-1 h-12 bg-primary-400" />
              <View className="flex-1 h-12 bg-primary-500" />
              <View className="flex-1 h-12 bg-primary-600" />
              <View className="flex-1 h-12 bg-primary-700 rounded-r-lg" />
            </View>
          </View>

          {/* Alert/Notification */}
          <View className="p-4 bg-primary-50 border-l-4 border-primary-500 rounded-lg">
            <Text className="text-base font-semibold text-primary-900 mb-1">
              💡 Dica
            </Text>
            <Text className="text-sm text-primary-700">
              Todas as cores se ajustam automaticamente quando você muda o tema!
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
