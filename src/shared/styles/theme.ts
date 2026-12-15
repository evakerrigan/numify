import { Platform } from 'react-native';

export const colors = {
  mainBg: '#f9f9fa',
  footerBg: '#282c35',
  white: '#ffffff',
  grey: '#dddddd',
  silver: '#a0a3aa',

  primary: '#6cade5',
  primaryDark: '#5991c2',
  primaryLight: 'rgba(108, 173, 229, 0.367)',
  primaryHover: 'rgba(108, 173, 229, 0.2)',

  text: '#5e676f',
  textLight: '#adadad',

  success: '#4caf50',
  successHover: '#45a049',
  danger: '#ff0000',

  // Error Boundary
  dangerColor: '#c24f59',
  dangerBg: '#fef2f3',
  dangerDark: '#672a30',

  // Disabled
  disabled: '#adadad',
  disabledBg: '#444444',
  disabledBorder: '#666666',
  disabledText: '#888888',

  overlay: 'rgba(0, 0, 0, 0.5)',
  modalBorder: '#888888',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
} as const;

export const radii = {
  sm: 2,
  md: 4,
  lg: 8,
  pill: 9999,
} as const;

export const typography = {
  fontFamilyBase: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }),
  fontSizeBase: 16,
  fontSizeLg: 32,
  fontSizeXl: 80,
  fontSizeMobileXl: 40,
} as const;

export const shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
} as const;
