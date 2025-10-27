# 🐾 Sistema de Temas - Pelagens de Animais

## 📝 Resumo

Sistema de temas inspirado em cores reais de pelagens de animais para React Native + Tailwind + Gluestack UI.

**Diferencial**: As cores representam pelagens reais e **NÃO mudam** entre modo claro/escuro!

## 🐕 Pelagens Disponíveis

| Pelagem | Emoji | Inspiração | Cor Principal |
|---------|-------|------------|---------------|
| Preto e Branco | 🐼 | Panda, Husky, Border Collie | `#404040` |
| Caramelo | 🦮 | Golden Retriever, Chow Chow | `#EA9138` |
| Marrom | 🐕 | Chocolate Labrador, Doberman | `#6F4E37` |
| Preto | 🐈‍⬛ | Labrador Preto, Rottweiler | `#1E1E29` |
| Branco | 🐩 | Samoieda, Spitz Japonês | `#E6E6EB` |
| Tigrado | 🐅 | Bengal, Tigre, Rajado | `#C6671C` |
| Tricolor | 🐶 | Beagle, Calico, Bernese | `#D65F1E` |

## 🚀 Uso Rápido

```tsx
import { useTheme } from '@/contexts/ThemeContext';

function App() {
  const { themeName, setThemeName } = useTheme();
  
  return (
    <View className="bg-primary-500">
      <Text className="text-white">Pelagem: {themeName}</Text>
      
      <TouchableOpacity 
        className="bg-primary-600 p-4 rounded-xl"
        onPress={() => setThemeName('caramelo')}
      >
        <Text className="text-white">Mudar para Caramelo</Text>
      </TouchableOpacity>
    </View>
  );
}
```

## 📱 Acesso à Interface

Execute o app e vá para a aba **"Tema"** (🎨) para:
- Ver todas as pelagens
- Selecionar sua favorita
- Alternar modo claro/escuro
- Ver preview em tempo real

## 🎨 Classes Disponíveis

```tsx
// Cores da pelagem (muda com cada pelagem escolhida)
className="bg-primary-{0|50|100|200|300|400|500|600|700|800|900|950}"
className="text-primary-{...}"
className="border-primary-{...}"

// Cores fixas
className="bg-secondary-500"    // Cinza
className="bg-tertiary-500"     // Laranja
className="bg-error-500"        // Vermelho
className="bg-success-500"      // Verde
className="bg-warning-500"      // Amarelo
className="bg-info-500"         // Azul
```

## 📦 Arquivos Principais

```
contexts/
  ThemeContext.tsx              # Gerenciamento do tema
constants/
  Themes.ts                     # Definições de todas as pelagens
components/
  ThemedGluestackProvider.tsx   # Provider que aplica o tema
app/(tabs)/
  theme.tsx                     # Tela de seleção
  index.tsx                     # Exemplo de uso
```

## 🔑 Conceito Principal

**As cores representam pelagens reais de animais:**
- ✅ Cores **IGUAIS** nos modos light e dark
- ✅ Pelagens mantêm sua cor natural
- ✅ Modo light/dark afeta apenas fundos e textos da interface

**Isso significa:**
- 🐕 Caramelo é sempre caramelo (dourado)
- 🐈‍⬛ Preto é sempre preto
- 🐩 Branco é sempre branco claro
- 🐶 Tricolor é sempre laranja/marrom

## 💡 Exemplos de Uso

### Botão
```tsx
<TouchableOpacity className="bg-primary-500 p-4 rounded-xl">
  <Text className="text-white">Clique aqui</Text>
</TouchableOpacity>
```

### Card
```tsx
<View className="bg-primary-50 border border-primary-200 p-4 rounded-2xl">
  <Text className="text-primary-900 font-bold">Título</Text>
  <Text className="text-typography-600">Descrição</Text>
</View>
```

### Lista
```tsx
<TouchableOpacity className="bg-background-50 border border-primary-200 p-3 rounded-lg">
  <Text className="text-primary-900">Item</Text>
</TouchableOpacity>
```

### Badge
```tsx
<View className="bg-primary-100 px-3 py-1 rounded-full">
  <Text className="text-primary-700">Tag</Text>
</View>
```

## 🔧 Personalização

Para adicionar nova pelagem:

1. Edite `contexts/ThemeContext.tsx`:
```typescript
export type ThemeName = 
  | 'preto-branco'
  | 'caramelo'
  | ... 
  | 'nova-pelagem';
```

2. Adicione cores em `constants/Themes.ts`:
```typescript
'nova-pelagem': {
  light: vars({ '--color-primary-500': 'R G B', ... }),
  dark: vars({ '--color-primary-500': 'R G B', ... }), // mesmas cores!
}
```

3. Adicione metadados:
```typescript
'nova-pelagem': {
  name: '🦊 Nome',
  description: 'Descrição',
  color: '#HEX',
  emoji: '🦊',
}
```

## 📚 Documentação Completa

- **`ANIMAL_THEMES_GUIDE.md`** - Guia completo sobre o sistema
- **`QUICK_START.md`** - Guia rápido de uso
- **`THEME_SYSTEM_README.md`** - Documentação técnica original

## 🎯 Por que Pelagens de Animais?

1. **Visual único** - Cores inspiradas na natureza
2. **Consistência** - Pelagens não mudam de cor
3. **Familiaridade** - Todos conhecem essas cores
4. **Diversidade** - 7 opções distintas
5. **Significado** - Cada pelagem tem personalidade

## 💾 Persistência

Escolhas salvas automaticamente com AsyncStorage:
- Pelagem selecionada
- Modo claro/escuro
- Mantém após reiniciar o app

## 🧪 Testando

```bash
npm start
# ou
npx expo start
```

1. Abra o app
2. Vá para aba "Tema"
3. Escolha uma pelagem
4. Navegue pelas telas
5. Veja as cores aplicadas em tempo real!

## 🐾 Filosofia

> "Cada animal tem sua pelagem única. Seu app também pode ter!"

As cores não são arbitrárias - elas representam a beleza natural dos animais. Quando você escolhe "Caramelo", está escolhendo a cor quente de um Golden Retriever. Quando escolhe "Tigrado", está escolhendo as listras vibrantes de um tigre.

---

**Divirta-se personalizando seu app com cores da natureza!** 🐕🐈🐼🦮🐅
