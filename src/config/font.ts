import archivo from '@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2?url';

export const bodyFont = {
  rel: 'preload', as: 'font', href: archivo, type: 'font/woff2', crossorigin: 'anonymous',
} as const;
