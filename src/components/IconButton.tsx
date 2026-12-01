import { Pressable, type PressableProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/useTheme";

type Props = Omit<PressableProps, "children"> & {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;          // required: screen readers need it
  size?: number;
  filled?: boolean;       // accent fill, for the big + button
};

export function IconButton({ icon, label, size = 28, filled, style, ...props }: Props) {
  const { colors, radius } = useTheme();
  const box = filled ? 96 : 52;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      {...props}
      style={({ pressed }) => [
        {
          width: box,
          height: box,
          borderRadius: filled ? box / 2 : radius.md,
          backgroundColor: filled ? colors.accent : colors.surface,
          alignItems: "center",
          justifyContent: "center",
          opacity: pressed ? 0.85 : 1,
        },
        typeof style === "function" ? undefined : style,
      ]}
    >
      <Ionicons
        name={icon}
        size={filled ? size + 12 : size}
        color={filled ? colors.onAccent : colors.text}
      />
    </Pressable>
  );
}