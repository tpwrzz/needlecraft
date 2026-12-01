import { useTheme } from "@/theme/useTheme";
import { Text as RNText, type TextProps } from "react-native";

type Variant = "body" | "title" | "counter" | "muted";

export function Text({
  variant = "body",
  style,
  ...props
}: TextProps & { variant?: Variant }) {
  const { colors, fontSize, fontFamily } = useTheme();

  const variants = {
    body: {
      fontFamily: fontFamily.body,
      fontSize: fontSize.body,
      color: colors.text,
    },
    muted: {
      fontFamily: fontFamily.body,
      fontSize: fontSize.body,
      color: colors.textMuted,
    },
    title: {
      fontFamily: fontFamily.heading,
      fontSize: fontSize.title,
      color: colors.text,
    },
    counter: {
      fontFamily: fontFamily.heading,
      fontSize: fontSize.counter,
      color: colors.text,
    },
  };

  return <RNText {...props} style={[variants[variant], style]} />;
}
