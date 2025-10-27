# 🎨 Guia Rápido - Sistema de Temas Dinâmicos

## ✅ O que foi implementado

Um sistema completo de temas customizáveis para React Native com:
- ✨ **5 temas de cores**: Padrão, Azul, Verde, Roxo e Laranja
- 🌓 **3 modos de aparência**: Claro, Escuro e Sistema
- 💾 **Persistência automática** das preferências do usuário
- 🔄 **Atualização em tempo real** em todo o aplicativo
- 📱 **Interface de configuração** completa

## 📦 Arquivos Criados

1. **`contexts/ThemeContext.tsx`** - Context e Provider do sistema de temas
2. **`constants/Themes.ts`** - Definições de todos os temas e metadados
3. **`components/ThemedGluestackProvider.tsx`** - Provider que aplica o tema ao Gluestack UI
4. **`app/(tabs)/theme.tsx`** - Tela de seleção de tema
5. **`examples/ThemeExamples.tsx`** - 10 exemplos práticos de uso
6. **`THEME_SYSTEM_README.md`** - Documentação completa

## 🚀 Como Usar

### 1. Hook useTheme

```tsx
import { useTheme } from '@/contexts/ThemeContext';

function MeuComponente() {
  const { themeName, themeMode, currentColorScheme, setThemeName, setThemeMode } = useTheme();
  
  return (
    <View>
      <Text>Tema: {themeName}</Text>
      <TouchableOpacity onPress={() => setThemeName('blue')}>
        <Text>Mudar para Azul</Text>
      </TouchableOpacity>
    </View>
  );
}
```

### 2. Classes Tailwind

```tsx
// Cores primárias (mudam com o tema)
<View className="bg-primary-500">
  <Text className="text-primary-900">Texto</Text>
</View>

// Botões
<TouchableOpacity className="bg-primary-500 p-4 rounded-xl">
  <Text className="text-white">Clique aqui</Text>
</TouchableOpacity>

// Cards
<View className="bg-background-50 border border-outline-200 rounded-2xl p-4">
  <Text className="text-typography-900">Conteúdo</Text>
</View>
```

### 3. Cores Disponíveis

Todas as cores têm variações de 0-950:

**Cores que mudam com o tema:**
- `primary-{0...950}` - Cor principal do tema selecionado

**Cores fixas (não mudam com o tema):**
- `secondary-{0...950}` - Cinza neutro
- `tertiary-{0...950}` - Laranja
- `error-{0...950}` - Vermelho
- `success-{0...950}` - Verde
- `warning-{0...950}` - Amarelo/Laranja
- `info-{0...950}` - Azul claro
- `typography-{0...950}` - Cores de texto
- `outline-{0...950}` - Bordas
- `background-{0...950}` - Fundos

## 🎯 Padrões Recomendados

### Botões
```tsx
// Primário
className="bg-primary-500 p-4 rounded-xl active:bg-primary-600"

// Secundário
className="bg-primary-100 p-4 rounded-xl border-2 border-primary-300"

// Outline
className="bg-transparent p-4 rounded-xl border-2 border-primary-500"
```

### Texto
```tsx
// Título
className="text-2xl font-bold text-typography-900"

// Subtítulo
className="text-base text-typography-700"

// Descrição
className="text-sm text-typography-600"
```

### Cards
```tsx
className="bg-background-50 border border-outline-200 rounded-2xl p-4 shadow-sm"
```

### Inputs
```tsx
className="bg-background-50 border-2 border-outline-300 rounded-xl p-3 focus:border-primary-500"
```

## 🎨 Temas Disponíveis

| Tema | Cor Principal | Descrição |
|------|---------------|-----------|
| `default` | Cinza (#333333) | Tema neutro clássico |
| `blue` | Azul (#3B82F6) | Tema profissional |
| `green` | Verde (#22C55E) | Tema natureza |
| `purple` | Roxo (#A855F7) | Tema vibrante |
| `orange` | Laranja (#F97316) | Tema energético |

## 📝 Adicionar Novo Tema

1. Edite `constants/Themes.ts`
2. Adicione o tipo em `ThemeName`:
```typescript
export type ThemeName = '...' | 'meuTema';
```

3. Adicione as cores:
```typescript
export const themes = {
  meuTema: {
    light: vars({
      '--color-primary-500': 'R G B',
      // ... mais cores
    }),
    dark: vars({ /* ... */ }),
  },
};
```

4. Adicione metadados:
```typescript
export const themeMetadata = {
  meuTema: {
    name: 'Meu Tema',
    description: 'Descrição',
    color: '#HEX',
  },
};
```

## 🔍 Onde Ver

1. **Tela de Tema**: Vá para a aba "Tema" no app
2. **Exemplos**: Veja `examples/ThemeExamples.tsx`
3. **Tela Principal**: A aba "Tab One" mostra o tema atual

## 💡 Dicas

- Use `primary-500` como cor base principal
- Use `primary-600/700` para estados hover/pressed
- Use `primary-100/200` para fundos suaves
- Typography colors se ajustam automaticamente ao modo claro/escuro
- O modo 'system' detecta automaticamente o tema do dispositivo

## 🛠️ Testando

```bash
# Inicie o app
npm start

# ou
npx expo start
```

Depois:
1. Abra o app no emulador/dispositivo
2. Vá para a aba "Tema"
3. Teste diferentes temas e modos
4. Navegue entre telas para ver as mudanças
5. Feche e reabra para testar a persistência

## 📚 Mais Informações

- Veja `THEME_SYSTEM_README.md` para documentação completa
- Veja `examples/ThemeExamples.tsx` para 10 exemplos práticos
- Veja `constants/Themes.ts` para todas as definições de cores
