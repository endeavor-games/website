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
    bg: "#0B0A0F",
    surface: "#1A1820",
    text: "#EDEBF0",
    border: "#23202A",
    accent: "#6D28D9",
    accentText: "#FFFFFF",
    link: "#A78BFA",
  },
  light: {
    bg: "#F5F5F7",
    surface: "#FFFFFF",
    text: "#1D1D1F",
    border: "#D2D2D7",
    accent: "#6D28D9",
    accentText: "#FFFFFF",
    link: "#6D28D9",
  },
};
