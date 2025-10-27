import { ThemeName } from '@/contexts/ThemeContext';
import { vars } from 'nativewind';

// Definição dos temas customizados baseados em cores de animais
// As cores são as mesmas para light e dark, pois representam pelagens reais
export const themes = {
  // Preto e Branco (Panda, Husky Siberiano, Border Collie)
  'preto-branco': {
    light: vars({
      '--color-primary-0': '250 250 250',
      '--color-primary-50': '240 240 240',
      '--color-primary-100': '224 224 224',
      '--color-primary-200': '189 189 189',
      '--color-primary-300': '138 138 138',
      '--color-primary-400': '97 97 97',
      '--color-primary-500': '64 64 64',
      '--color-primary-600': '48 48 48',
      '--color-primary-700': '33 33 33',
      '--color-primary-800': '23 23 23',
      '--color-primary-900': '15 15 15',
      '--color-primary-950': '10 10 10',
    }),
    dark: vars({
      '--color-primary-0': '250 250 250',
      '--color-primary-50': '240 240 240',
      '--color-primary-100': '224 224 224',
      '--color-primary-200': '189 189 189',
      '--color-primary-300': '138 138 138',
      '--color-primary-400': '97 97 97',
      '--color-primary-500': '64 64 64',
      '--color-primary-600': '48 48 48',
      '--color-primary-700': '33 33 33',
      '--color-primary-800': '23 23 23',
      '--color-primary-900': '15 15 15',
      '--color-primary-950': '10 10 10',
    }),
  },

  // Caramelo (Golden Retriever, Chow Chow, Gatos Laranjas)
  'caramelo': {
    light: vars({
      '--color-primary-0': '254 249 240',
      '--color-primary-50': '254 243 222',
      '--color-primary-100': '253 230 188',
      '--color-primary-200': '252 211 154',
      '--color-primary-300': '251 191 120',
      '--color-primary-400': '250 171 86',
      '--color-primary-500': '234 145 56',
      '--color-primary-600': '214 123 38',
      '--color-primary-700': '180 100 29',
      '--color-primary-800': '146 79 22',
      '--color-primary-900': '112 59 16',
      '--color-primary-950': '78 40 11',
    }),
    dark: vars({
      '--color-primary-0': '254 249 240',
      '--color-primary-50': '254 243 222',
      '--color-primary-100': '253 230 188',
      '--color-primary-200': '252 211 154',
      '--color-primary-300': '251 191 120',
      '--color-primary-400': '250 171 86',
      '--color-primary-500': '234 145 56',
      '--color-primary-600': '214 123 38',
      '--color-primary-700': '180 100 29',
      '--color-primary-800': '146 79 22',
      '--color-primary-900': '112 59 16',
      '--color-primary-950': '78 40 11',
    }),
  },

  // Marrom (Chocolate Labrador, Pastor Alemão, Doberman)
  'marrom': {
    light: vars({
      '--color-primary-0': '250 244 240',
      '--color-primary-50': '242 230 220',
      '--color-primary-100': '226 206 188',
      '--color-primary-200': '202 174 151',
      '--color-primary-300': '170 136 110',
      '--color-primary-400': '139 101 76',
      '--color-primary-500': '111 78 55',
      '--color-primary-600': '92 62 42',
      '--color-primary-700': '73 49 32',
      '--color-primary-800': '58 38 24',
      '--color-primary-900': '44 28 17',
      '--color-primary-950': '30 18 11',
    }),
    dark: vars({
      '--color-primary-0': '250 244 240',
      '--color-primary-50': '242 230 220',
      '--color-primary-100': '226 206 188',
      '--color-primary-200': '202 174 151',
      '--color-primary-300': '170 136 110',
      '--color-primary-400': '139 101 76',
      '--color-primary-500': '111 78 55',
      '--color-primary-600': '92 62 42',
      '--color-primary-700': '73 49 32',
      '--color-primary-800': '58 38 24',
      '--color-primary-900': '44 28 17',
      '--color-primary-950': '30 18 11',
    }),
  },

  // Preto (Labrador Preto, Rottweiler, Gato Preto)
  'preto': {
    light: vars({
      '--color-primary-0': '240 240 242',
      '--color-primary-50': '226 226 230',
      '--color-primary-100': '202 202 208',
      '--color-primary-200': '164 164 173',
      '--color-primary-300': '125 125 138',
      '--color-primary-400': '87 87 102',
      '--color-primary-500': '55 55 68',
      '--color-primary-600': '42 42 54',
      '--color-primary-700': '30 30 41',
      '--color-primary-800': '21 21 30',
      '--color-primary-900': '14 14 20',
      '--color-primary-950': '9 9 13',
    }),
    dark: vars({
      '--color-primary-0': '240 240 242',
      '--color-primary-50': '226 226 230',
      '--color-primary-100': '202 202 208',
      '--color-primary-200': '164 164 173',
      '--color-primary-300': '125 125 138',
      '--color-primary-400': '87 87 102',
      '--color-primary-500': '55 55 68',
      '--color-primary-600': '42 42 54',
      '--color-primary-700': '30 30 41',
      '--color-primary-800': '21 21 30',
      '--color-primary-900': '14 14 20',
      '--color-primary-950': '9 9 13',
    }),
  },

  // Branco (Samoieda, Spitz, Gato Branco)
  'branco': {
    light: vars({
      '--color-primary-0': '255 255 255',
      '--color-primary-50': '252 252 253',
      '--color-primary-100': '248 248 250',
      '--color-primary-200': '240 240 244',
      '--color-primary-300': '226 226 232',
      '--color-primary-400': '202 202 211',
      '--color-primary-500': '165 165 178',
      '--color-primary-600': '130 130 145',
      '--color-primary-700': '100 100 115',
      '--color-primary-800': '75 75 90',
      '--color-primary-900': '55 55 68',
      '--color-primary-950': '40 40 51',
    }),
    dark: vars({
      '--color-primary-0': '255 255 255',
      '--color-primary-50': '252 252 253',
      '--color-primary-100': '248 248 250',
      '--color-primary-200': '240 240 244',
      '--color-primary-300': '226 226 232',
      '--color-primary-400': '202 202 211',
      '--color-primary-500': '165 165 178',
      '--color-primary-600': '130 130 145',
      '--color-primary-700': '100 100 115',
      '--color-primary-800': '75 75 90',
      '--color-primary-900': '55 55 68',
      '--color-primary-950': '40 40 51',
    }),
  },

  // Tigrado/Malhado (Bengal, Tigre, Gato Rajado)
  'tigrado': {
    light: vars({
      '--color-primary-0': '255 248 240',
      '--color-primary-50': '255 239 213',
      '--color-primary-100': '254 221 170',
      '--color-primary-200': '252 196 128',
      '--color-primary-300': '249 167 86',
      '--color-primary-400': '232 132 50',
      '--color-primary-500': '198 103 28',
      '--color-primary-600': '165 82 18',
      '--color-primary-700': '132 64 13',
      '--color-primary-800': '99 48 10',
      '--color-primary-900': '66 32 6',
      '--color-primary-950': '43 21 4',
    }),
    dark: vars({
      '--color-primary-0': '255 248 240',
      '--color-primary-50': '255 239 213',
      '--color-primary-100': '254 221 170',
      '--color-primary-200': '252 196 128',
      '--color-primary-300': '249 167 86',
      '--color-primary-400': '232 132 50',
      '--color-primary-500': '198 103 28',
      '--color-primary-600': '165 82 18',
      '--color-primary-700': '132 64 13',
      '--color-primary-800': '99 48 10',
      '--color-primary-900': '66 32 6',
      '--color-primary-950': '43 21 4',
    }),
  },

  // Tricolor (Beagle, Calico, Bernese Mountain Dog) - Preto, Branco e Laranja
  'tricolor': {
    light: vars({
      '--color-primary-0': '255 246 240',
      '--color-primary-50': '255 235 220',
      '--color-primary-100': '255 218 190',
      '--color-primary-200': '255 193 150',
      '--color-primary-300': '255 160 100',
      '--color-primary-400': '242 126 58',
      '--color-primary-500': '214 95 30',
      '--color-primary-600': '180 75 20',
      '--color-primary-700': '145 58 14',
      '--color-primary-800': '110 44 10',
      '--color-primary-900': '75 30 7',
      '--color-primary-950': '50 20 5',
    }),
    dark: vars({
      '--color-primary-0': '255 246 240',
      '--color-primary-50': '255 235 220',
      '--color-primary-100': '255 218 190',
      '--color-primary-200': '255 193 150',
      '--color-primary-300': '255 160 100',
      '--color-primary-400': '242 126 58',
      '--color-primary-500': '214 95 30',
      '--color-primary-600': '180 75 20',
      '--color-primary-700': '145 58 14',
      '--color-primary-800': '110 44 10',
      '--color-primary-900': '75 30 7',
      '--color-primary-950': '50 20 5',
    }),
  },
};

export function getThemeConfig(themeName: ThemeName, colorScheme: 'light' | 'dark') {
  return themes[themeName][colorScheme];
}

// Metadados dos temas para exibição na UI
export const themeMetadata = {
  'preto-branco': {
    name: '🐼 Preto e Branco',
    description: 'Panda, Husky, Border Collie',
    color: '#404040',
    emoji: '🐼',
  },
  'caramelo': {
    name: '🦮 Caramelo',
    description: 'Golden Retriever, Chow Chow',
    color: '#EA9138',
    emoji: '🦮',
  },
  'marrom': {
    name: '🐕 Marrom',
    description: 'Chocolate Labrador, Doberman',
    color: '#6F4E37',
    emoji: '🐕',
  },
  'preto': {
    name: '🐈‍⬛ Preto',
    description: 'Labrador Preto, Rottweiler',
    color: '#1E1E29',
    emoji: '🐈‍⬛',
  },
  'branco': {
    name: '🐩 Branco',
    description: 'Samoieda, Spitz Japonês',
    color: '#E6E6EB',
    emoji: '🐩',
  },
  'tigrado': {
    name: '🐅 Tigrado',
    description: 'Bengal, Tigre, Rajado',
    color: '#C6671C',
    emoji: '🐅',
  },
  'tricolor': {
    name: '🐶 Tricolor',
    description: 'Beagle, Calico, Bernese',
    color: '#D65F1E',
    emoji: '🐶',
  },
};
