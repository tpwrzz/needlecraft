import { View, type ViewProps } from "react-native";
import { useTheme } from "@/theme/useTheme";

export function Card({ style, ...props }: ViewProps) {
  const { colors, radius, spacing } = useTheme();
  return (
    <View
      {...props}
      style={[
        { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md },
        style,
      ]}
    />
  );
}