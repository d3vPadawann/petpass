# Sistema de Temas Dinâmicos

Este projeto implementa um sistema completo de temas customizáveis e dinâmicos usando React Native, Tailwind CSS (NativeWind) e Gluestack UI.

## 🎨 Funcionalidades

- **5 Temas de Cores**: Padrão (Cinza), Azul, Verde, Roxo e Laranja
- **3 Modos de Aparência**: Claro, Escuro e Sistema
- **Persistência**: As escolhas do usuário são salvas automaticamente
- **Atualização em Tempo Real**: O tema muda instantaneamente em todo o app

## 📁 Estrutura de Arquivos

```
contexts/
  ThemeContext.tsx         # Context e Provider do tema
constants/
  Themes.ts               # Definições de todos os temas
components/
  ThemedGluestackProvider.tsx  # Provider que aplica o tema
app/
  _layout.tsx             # Layout principal com providers
  (tabs)/
    theme.tsx             # Tela de seleção de tema
    index.tsx             # Exemplo de uso
```

## 🚀 Como Usar

### 1. Usar o Hook useTheme

```tsx
import { useTheme } from '@/contexts/ThemeContext';

function MeuComponente() {
  const { themeName, themeMode, currentColorScheme, setThemeName, setThemeMode } = useTheme();
  
  // Mudar o tema
  const mudarParaAzul = () => setThemeName('blue');
  
  // Mudar o modo
  const mudarParaEscuro = () => setThemeMode('dark');
  
  return (
    <View>
      <Text>Tema atual: {themeName}</Text>
      <Text>Modo: {currentColorScheme}</Text>
    </View>
  );
}
```

### 2. Usar Classes do Tailwind

As cores do tema estão disponíveis através das classes Tailwind:

```tsx
<View className="bg-primary-500">
  <Text className="text-primary-900">Texto colorido</Text>
  <TouchableOpacity className="bg-primary-600 p-4 rounded-lg">
    <Text className="text-white">Botão</Text>
  </TouchableOpacity>
</View>
```

### 3. Variações de Cores Disponíveis

Para cada tema, você tem acesso a:
- `primary-{0,50,100,200,300,400,500,600,700,800,900,950}`
- `secondary-{...}`
- `tertiary-{...}`
- `error-{...}`
- `success-{...}`
- `warning-{...}`
- `info-{...}`

## 🎨 Adicionar Novos Temas

1. Abra `constants/Themes.ts`
2. Adicione o tipo do tema em `ThemeName`:

```typescript
export type ThemeName = 'default' | 'blue' | 'green' | 'purple' | 'orange' | 'meuNovoTema';
```

3. Adicione as definições de cores:

```typescript
export const themes = {
  // ... temas existentes
  meuNovoTema: {
    light: vars({
      '--color-primary-0': 'R G B',
      '--color-primary-50': 'R G B',
      // ... mais cores
    }),
    dark: vars({
      '--color-primary-0': 'R G B',
      '--color-primary-50': 'R G B',
      // ... mais cores
    }),
  },
};
```

4. Adicione os metadados:

```typescript
export const themeMetadata = {
  // ... temas existentes
  meuNovoTema: {
    name: 'Meu Tema',
    description: 'Descrição do tema',
    color: '#HEX_COLOR',
  },
};
```

## 🔧 Personalização Avançada

### Modificar Cores Secundárias, Terciárias, etc.

Por padrão, apenas as cores primárias são customizadas por tema. Para adicionar cores secundárias, terciárias, etc., edite o arquivo `constants/Themes.ts` e adicione mais variáveis CSS:

```typescript
light: vars({
  '--color-primary-0': '...',
  '--color-secondary-0': '...',
  '--color-tertiary-0': '...',
  // etc
}),
```

### Usar Cores do Sistema

O modo 'system' detecta automaticamente se o dispositivo está em modo claro ou escuro e aplica o tema correspondente.

## 🛠️ Dependências

- `@react-native-async-storage/async-storage`: Para persistência
- `nativewind`: Para Tailwind CSS no React Native
- `@gluestack-ui/*`: Para componentes UI

## 📱 Testando

1. Abra o app
2. Vá para a aba "Tema"
3. Selecione diferentes temas e modos
4. Navegue entre as telas para ver as mudanças aplicadas
5. Feche e reabra o app para verificar a persistência

## 💡 Dicas

- Use `bg-primary-500` para backgrounds principais
- Use `text-primary-900` para textos escuros
- Use `text-primary-100` para textos claros
- Use `border-primary-400` para bordas
- As cores se invertem automaticamente no modo escuro

## 🐛 Troubleshooting

**Tema não muda:** Certifique-se de que o `ThemeProvider` está envolvendo toda a aplicação no `_layout.tsx`.

**Cores não aparecem:** Verifique se as classes estão no padrão correto do Tailwind e se estão incluídas no safelist do `tailwind.config.js`.

**Persistência não funciona:** Verifique se o AsyncStorage está instalado corretamente e se há permissões no dispositivo.
