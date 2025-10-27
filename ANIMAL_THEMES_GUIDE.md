# 🐾 Sistema de Temas Baseado em Pelagens de Animais

## 🎨 Conceito

Este sistema de temas é inspirado nas cores naturais de pelagens de animais. Cada tema representa uma coloração real encontrada em pets e animais selvagens, criando uma experiência visual única e inspirada na natureza!

## 🐕 Pelagens Disponíveis

### 1. 🐼 Preto e Branco
- **Inspiração**: Panda, Husky Siberiano, Border Collie
- **Cores**: Gradientes de preto a branco
- **Uso**: Ideal para um visual clássico e atemporal

### 2. 🦮 Caramelo
- **Inspiração**: Golden Retriever, Chow Chow, Gatos Laranjas
- **Cores**: Tons quentes de caramelo e dourado
- **Uso**: Perfeito para uma aparência acolhedora e amigável

### 3. 🐕 Marrom
- **Inspiração**: Chocolate Labrador, Pastor Alemão, Doberman
- **Cores**: Marrons terrosos e elegantes
- **Uso**: Visual sofisticado e natural

### 4. 🐈‍⬛ Preto
- **Inspiração**: Labrador Preto, Rottweiler, Gato Preto
- **Cores**: Preto profundo com tons de carvão
- **Uso**: Elegância minimalista e moderna

### 5. 🐩 Branco
- **Inspiração**: Samoieda, Spitz Japonês, Gato Branco
- **Cores**: Brancos puros e cinzas claros
- **Uso**: Visual limpo e luminoso

### 6. 🐅 Tigrado (Malhado)
- **Inspiração**: Bengal, Tigre, Gato Rajado
- **Cores**: Laranjas vibrantes com tons terrosos
- **Uso**: Visual selvagem e energético

### 7. 🐶 Tricolor
- **Inspiração**: Beagle, Calico, Bernese Mountain Dog
- **Cores**: Mistura de preto, branco e laranja
- **Uso**: Visual alegre e versátil

## 🌓 Modo Claro/Escuro

**Importante**: As cores dos temas NÃO mudam entre modo claro e escuro!

- As pelagens mantêm suas cores naturais independente do modo
- O modo claro/escuro afeta apenas:
  - Cor de fundo da interface
  - Cor dos textos secundários
  - Opacidade de alguns elementos

Isso garante que você sempre veja a cor real da "pelagem" escolhida, como na natureza!

## 🚀 Como Usar

### 1. Escolher uma Pelagem

```tsx
import { useTheme } from '@/contexts/ThemeContext';

function MeuComponente() {
  const { themeName, setThemeName } = useTheme();
  
  // Mudar para caramelo
  setThemeName('caramelo');
  
  // Mudar para tigrado
  setThemeName('tigrado');
}
```

### 2. Usar as Cores nos Componentes

As cores da pelagem estão disponíveis através do `primary-*`:

```tsx
<View className="bg-primary-500">
  <Text className="text-primary-900">Texto</Text>
</View>

<TouchableOpacity className="bg-primary-600 p-4 rounded-xl">
  <Text className="text-white">Botão Pelagem</Text>
</TouchableOpacity>
```

### 3. Tela de Seleção

Acesse a aba "Tema" para:
- Ver todas as pelagens disponíveis
- Visualizar preview de cada uma
- Alternar entre modo claro e escuro
- Suas escolhas são salvas automaticamente!

## 🎨 Paleta de Cada Pelagem

Cada pelagem tem 12 variações (0, 50, 100, 200...950):

```tsx
// Exemplos com caramelo
className="bg-primary-0"    // Mais claro
className="bg-primary-100"  
className="bg-primary-300"  
className="bg-primary-500"  // Tom médio (recomendado)
className="bg-primary-700"  
className="bg-primary-900"  // Mais escuro
className="bg-primary-950"  // Mais escuro possível
```

## 💡 Dicas de Uso

### Botões
```tsx
// Botão principal
className="bg-primary-500 p-4 rounded-xl"

// Botão hover/pressed
className="bg-primary-600 p-4 rounded-xl"

// Botão outline
className="border-2 border-primary-500"
```

### Cards
```tsx
// Fundo suave
className="bg-primary-50 p-4 rounded-xl"

// Destaque
className="bg-primary-100 border border-primary-300"
```

### Texto
```tsx
// Título com cor da pelagem
className="text-primary-900 font-bold"

// Texto colorido suave
className="text-primary-600"
```

### Badges/Tags
```tsx
<View className="bg-primary-100 px-3 py-1 rounded-full">
  <Text className="text-primary-700">Tag</Text>
</View>
```

## 🔧 Código dos Temas

Todas as pelagens estão definidas em `constants/Themes.ts`:

```typescript
export type ThemeName = 
  | 'preto-branco'
  | 'caramelo'
  | 'marrom'
  | 'preto'
  | 'branco'
  | 'tigrado'
  | 'tricolor';
```

## 📱 Exemplos Práticos

### Exemplo 1: Card com Pelagem
```tsx
<View className="p-4 bg-primary-50 border border-primary-200 rounded-2xl">
  <Text className="text-xl font-bold text-primary-900">Título</Text>
  <Text className="text-sm text-typography-600">Descrição</Text>
  <TouchableOpacity className="bg-primary-500 p-3 rounded-lg mt-3">
    <Text className="text-white text-center">Ação</Text>
  </TouchableOpacity>
</View>
```

### Exemplo 2: Lista com Items
```tsx
<TouchableOpacity className="flex-row items-center p-3 bg-background-50 border border-primary-200 rounded-lg">
  <View className="w-10 h-10 bg-primary-500 rounded-full" />
  <Text className="flex-1 ml-3 text-primary-900">Nome do Item</Text>
  <Text className="text-primary-600">→</Text>
</TouchableOpacity>
```

### Exemplo 3: Header com Pelagem
```tsx
<View className="bg-primary-500 p-4">
  <Text className="text-white text-xl font-bold">Título do App</Text>
  <Text className="text-white opacity-80">Subtítulo</Text>
</View>
```

## 🎯 Escolhendo a Pelagem Ideal

- **Profissional**: Preto, Preto e Branco, Marrom
- **Acolhedor**: Caramelo, Tricolor
- **Energético**: Tigrado, Tricolor
- **Minimalista**: Branco, Preto e Branco
- **Natural**: Marrom, Caramelo

## 🔄 Persistência

As escolhas são salvas automaticamente:
- Pelagem escolhida
- Modo claro/escuro
- Mesmo após fechar o app!

## 📖 Arquivos Importantes

- `contexts/ThemeContext.tsx` - Gerencia tema e persistência
- `constants/Themes.ts` - Define todas as pelagens
- `app/(tabs)/theme.tsx` - Tela de seleção
- `components/ThemedGluestackProvider.tsx` - Aplica o tema

## 🆕 Adicionar Nova Pelagem

1. Adicione o tipo em `contexts/ThemeContext.tsx`:
```typescript
export type ThemeName = 
  | 'preto-branco'
  | ... 
  | 'minha-nova-pelagem';
```

2. Adicione as cores em `constants/Themes.ts`:
```typescript
'minha-nova-pelagem': {
  light: vars({ /* cores */ }),
  dark: vars({ /* mesmas cores */ }),
}
```

3. Adicione metadados:
```typescript
'minha-nova-pelagem': {
  name: '🦊 Nome',
  description: 'Descrição',
  color: '#HEX',
  emoji: '🦊',
}
```

## 🎉 Pronto!

Agora você tem um sistema de temas inspirado na natureza, com cores reais de animais! 🐾
