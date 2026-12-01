export type ThemeColors = Record<
  | "background"
  | "surface"
  | "border"
  | "text"
  | "textMuted"
  | "accent"
  | "primary"
  | "secondary"
  | "danger"
  | "onAccent"
  | "onPrimary"
  | "onDanger",
  string
>;

export const themes: Record<"light" | "dark", ThemeColors> = {
  light: {
    background: "#faf8f5",
    surface: "#eee7dd", // background-100
    border: "#ddcfbb", // background-200
    text: "#0a0805",
    textMuted: "#665233", // text-700
    accent: "#84c290",
    primary: "#b29262",
    secondary: "#a5ce9c",
    danger: "#c44536",
    onAccent: "#0a0805",
    onPrimary: "#0a0805",
    onDanger: "#faf8f5",
  },
  dark: {
    background: "#0a0805",
    surface: "#221b11", // background-100
    border: "#443622", // background-200
    text: "#faf8f5",
    textMuted: "#ccb899",
    accent: "#3d7b49",
    primary: "#9d7d4d",
    secondary: "#3a6331",
    danger: "#e8695a",
    onAccent: "#faf8f5",
    onPrimary: "#0a0805",
    onDanger: "#0a0805",
  },
};

export type Theme = keyof typeof themes;
export const spacing = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  md: 12,
  lg: 16,
} as const;

export const fontFamily = {
  heading: "KoHo_700Bold",
  body: "NunitoSans_400Regular",
} as const;

// from your scale (rem * 16), rounded
export const fontSize = {
  small: 12,
  body: 16,
  h5: 21,
  title: 28, // h4
  heading: 38, // h3
  counter: 64, // close to h1 (67), fits better on a phone
} as const;
