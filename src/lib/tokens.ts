export type Theme = {
  bg: string;
  surface: string;
  text: string;
  border: string;
  accent: string;
  accentText: string;
  link: string;
};

export const tokens: { dark: Theme; light: Theme } = {
  dark: {
    bg: "#160A26",
    surface: "#24133B",
    text: "#F3EEFA",
    border: "#3D2559",
    accent: "#6D28D9",
    accentText: "#FFFFFF",
    link: "#C9A2FF",
  },
  light: {
    bg: "#F7F2FD",
    surface: "#FFFFFF",
    text: "#1E0F30",
    border: "#DCCBEF",
    accent: "#6D28D9",
    accentText: "#FFFFFF",
    link: "#6D28D9",
  },
};
