// Exemplos de uso do sistema de temas

import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

// ============================================
// EXEMPLO 1: Componente básico com tema
// ============================================
export function ExemploBasico() {
  return (
    <View className="p-4 bg-background-0">
      <Text className="text-2xl font-bold text-typography-900 mb-4">
        Título Principal
      </Text>
      <Text className="text-base text-typography-700 mb-2">
        Subtítulo ou texto secundário
      </Text>
      <Text className="text-sm text-typography-600">
        Texto descritivo ou informativo
      </Text>
    </View>
  );
}

// ============================================
// EXEMPLO 2: Card com tema
// ============================================
export function CardComTema() {
  return (
    <View className="p-4 m-4 bg-background-50 border border-outline-200 rounded-2xl shadow-sm">
      <Text className="text-xl font-semibold text-primary-900 mb-2">
        Card Title
      </Text>
      <Text className="text-sm text-typography-600 mb-4">
        Este é um card estilizado com as cores do tema atual.
      </Text>
      <View className="flex-row" style={{ gap: 8 }}>
        <TouchableOpacity className="flex-1 bg-primary-500 p-3 rounded-lg">
          <Text className="text-white text-center font-semibold">Ação 1</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 bg-primary-600 p-3 rounded-lg">
          <Text className="text-white text-center font-semibold">Ação 2</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ============================================
// EXEMPLO 3: Botões com variações
// ============================================
export function BotoesComVariacoes() {
  return (
    <View className="p-4" style={{ gap: 12 }}>
      {/* Botão primário */}
      <TouchableOpacity className="bg-primary-500 p-4 rounded-xl active:bg-primary-600">
        <Text className="text-white text-center font-semibold">
          Botão Primário
        </Text>
      </TouchableOpacity>

      {/* Botão secundário */}
      <TouchableOpacity className="bg-primary-100 p-4 rounded-xl border-2 border-primary-300">
        <Text className="text-primary-700 text-center font-semibold">
          Botão Secundário
        </Text>
      </TouchableOpacity>

      {/* Botão outline */}
      <TouchableOpacity className="bg-transparent p-4 rounded-xl border-2 border-primary-500">
        <Text className="text-primary-500 text-center font-semibold">
          Botão Outline
        </Text>
      </TouchableOpacity>

      {/* Botão texto */}
      <TouchableOpacity className="p-4">
        <Text className="text-primary-500 text-center font-semibold">
          Botão Texto
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ============================================
// EXEMPLO 4: Badge/Tag com tema
// ============================================
export function BadgesComTema() {
  return (
    <View className="flex-row flex-wrap p-4" style={{ gap: 8 }}>
      <View className="px-3 py-1 bg-primary-100 rounded-full">
        <Text className="text-primary-700 text-xs font-semibold">Tag 1</Text>
      </View>
      <View className="px-3 py-1 bg-primary-200 rounded-full">
        <Text className="text-primary-800 text-xs font-semibold">Tag 2</Text>
      </View>
      <View className="px-3 py-1 bg-primary-500 rounded-full">
        <Text className="text-white text-xs font-semibold">Tag 3</Text>
      </View>
    </View>
  );
}

// ============================================
// EXEMPLO 5: Lista com itens temáticos
// ============================================
export function ListaComTema() {
  const items = ['Item 1', 'Item 2', 'Item 3'];

  return (
    <View className="p-4">
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          className="p-4 mb-2 bg-background-50 border border-outline-200 rounded-xl active:bg-primary-50"
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-medium text-typography-900">
              {item}
            </Text>
            <View className="w-8 h-8 bg-primary-500 rounded-full items-center justify-center">
              <Text className="text-white font-bold">→</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ============================================
// EXEMPLO 6: Input/Form com tema
// ============================================
export function FormComTema() {
  return (
    <View className="p-4" style={{ gap: 16 }}>
      <View>
        <Text className="text-sm font-semibold text-typography-900 mb-2">
          Nome
        </Text>
        <View className="bg-background-50 border-2 border-outline-300 rounded-xl p-3 focus:border-primary-500">
          <Text className="text-typography-700">Digite seu nome</Text>
        </View>
      </View>

      <View>
        <Text className="text-sm font-semibold text-typography-900 mb-2">
          Email
        </Text>
        <View className="bg-background-50 border-2 border-outline-300 rounded-xl p-3 focus:border-primary-500">
          <Text className="text-typography-700">Digite seu email</Text>
        </View>
      </View>

      <TouchableOpacity className="bg-primary-500 p-4 rounded-xl mt-2">
        <Text className="text-white text-center font-semibold text-base">
          Enviar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ============================================
// EXEMPLO 7: Alert/Notification com tema
// ============================================
export function AlertComTema() {
  return (
    <View className="m-4 p-4 bg-primary-50 border-l-4 border-primary-500 rounded-lg">
      <Text className="text-base font-semibold text-primary-900 mb-1">
        Informação
      </Text>
      <Text className="text-sm text-primary-700">
        Esta é uma mensagem de alerta usando as cores do tema atual.
      </Text>
    </View>
  );
}

// ============================================
// EXEMPLO 8: Header/AppBar com tema
// ============================================
export function HeaderComTema() {
  return (
    <View className="bg-primary-500 p-4 pt-12">
      <View className="flex-row items-center justify-between">
        <TouchableOpacity className="w-10 h-10 items-center justify-center">
          <Text className="text-white text-xl">←</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-white">
          Título da Página
        </Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-center">
          <Text className="text-white text-xl">⋮</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ============================================
// EXEMPLO 9: Acesso programático ao tema
// ============================================
export function ExemploComHook() {
  const { themeName, currentColorScheme, setThemeName } = useTheme();

  return (
    <View className="p-4">
      <Text className="text-base text-typography-900 mb-4">
        Tema atual: {themeName}
      </Text>
      <Text className="text-base text-typography-900 mb-4">
        Modo: {currentColorScheme}
      </Text>
      
      <TouchableOpacity
        className="bg-primary-500 p-3 rounded-lg"
        onPress={() => setThemeName('blue')}
      >
        <Text className="text-white text-center">Mudar para Azul</Text>
      </TouchableOpacity>
    </View>
  );
}

// ============================================
// EXEMPLO 10: Gradientes simulados com tema
// ============================================
export function GradientSimuladoComTema() {
  return (
    <View className="m-4 rounded-2xl overflow-hidden">
      <View className="bg-primary-400 p-6">
        <Text className="text-white text-2xl font-bold mb-2">
          Título com Fundo
        </Text>
        <Text className="text-white text-sm opacity-90">
          Simulação de gradiente usando diferentes tons
        </Text>
      </View>
      <View className="bg-primary-500 p-6">
        <Text className="text-white text-base">
          Conteúdo adicional com tom mais escuro
        </Text>
      </View>
    </View>
  );
}
