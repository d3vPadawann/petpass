import { StyleSheet, TouchableOpacity } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { themeMetadata } from '@/constants/Themes';
import { useTheme } from '@/contexts/ThemeContext';

export default function TabOneScreen() {
  const { themeName, currentColorScheme } = useTheme();
  const currentTheme = themeMetadata[themeName];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      
      {/* Exemplo de uso do tema */}
      <View className="p-6 rounded-xl bg-background-50 border border-outline-200 w-4/5">
        <Text className="text-lg font-semibold text-typography-900 mb-2">
          Tema Atual: {currentTheme.name}
        </Text>
        <Text className="text-sm text-typography-600 mb-4">
          Modo: {currentColorScheme === 'dark' ? 'Escuro' : 'Claro'}
        </Text>
        
        <TouchableOpacity className="bg-primary-500 p-3 rounded-lg mb-2">
          <Text className="text-white text-center font-semibold">
            Botão Primário
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="bg-primary-600 p-3 rounded-lg mb-2">
          <Text className="text-white text-center font-semibold">
            Botão Primário Variante
          </Text>
        </TouchableOpacity>
        
        <View className="flex-row space-x-2 mt-4">
          <View className="w-12 h-12 rounded-lg bg-primary-300" />
          <View className="w-12 h-12 rounded-lg bg-primary-500" />
          <View className="w-12 h-12 rounded-lg bg-primary-700" />
        </View>
      </View>
      
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
