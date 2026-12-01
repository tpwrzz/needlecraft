import { Pressable, Text as RNText, type PressableProps } from "react-native";
import { useTheme } from "@/theme/useTheme";

type Props = PressableProps & {
  label: string;
  variant?: "accent" | "primary" | "danger" | "ghost";
};

export function Button({ label, variant = "accent", style, ...props }: Props) {
  const { colors, radius, spacing, fontSize } = useTheme();

  const fills = {
    accent: { bg: colors.accent, fg: colors.onAccent },
    primary: { bg: colors.primary, fg: colors.onPrimary },
    danger: { bg: colors.danger, fg: colors.onDanger },
    ghost: { bg: "transparent", fg: colors.text },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      {...props}
      style={({ pressed }) => [
        {
          backgroundColor: fills.bg,
          borderRadius: radius.md,
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.lg,
          minHeight: 48,
          alignItems: "center",
          justifyContent: "center",
          opacity: pressed ? 0.85 : 1,
        },
        typeof style === "function" ? undefined : style,
      ]}
    >
      <RNText style={{ color: fills.fg, fontSize: fontSize.body, fontWeight: "600" }}>
        {label}
      </RNText>
    </Pressable>
  );
}