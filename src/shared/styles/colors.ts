export type AppColors = { [Key in keyof typeof lightColors]: string };

export const lightColors = {
  background: '#F5F7FB',
  surface: '#FFFFFF',
  elevated: '#E8EDF5',
  border: '#D8E0EB',
  text: '#172132',
  muted: '#526176',
  accent: '#245DB8',
  accentSoft: '#DCEBFF',
  buttonText: '#FFFFFF',
  error: '#B42332',
} as const;

export const darkColors = {
  background: '#0B1018',
  surface: '#151D29',
  elevated: '#1C2635',
  border: '#2A3648',
  text: '#F3F6FB',
  muted: '#A8B5C7',
  accent: '#6DA8FF',
  accentSoft: '#19385F',
  buttonText: '#0B1018',
  error: '#FF8D93',
} as const;
