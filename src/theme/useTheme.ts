import { useColorScheme } from "react-native";
import {
  fontFamily,
  fontSize,
  radius,
  spacing,
  themes,
  type Theme,
} from "./tokens";

export function useTheme() {
  const system = useColorScheme();
  // Phase 5: replace with stored preference ('system' | 'light' | 'dark')
  const scheme: Theme = system === "dark" ? "dark" : "light";

  return {
    scheme,
    colors: themes[scheme],
    spacing,
    radius,
    fontSize,
    fontFamily,
  };
}
