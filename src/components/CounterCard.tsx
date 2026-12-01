import type { Counter } from "@/features/counters/types";
import { useTheme } from "@/theme/useTheme";
import { Pressable, View } from "react-native";
import { IconButton } from "./IconButton";
import { Text } from "./Text";

type Props = {
  counter: Counter;
  onPress: () => void;
  onMinus: () => void;
  onSettings: () => void;
  onReset: () => void;
};

export function CounterCard({
  counter,
  onPress,
  onMinus,
  onSettings,
  onReset,
}: Props) {
  const { colors, spacing, radius } = useTheme();
  const isRepeat = counter.mode === "repeat";
  const isCounter = counter.type === "other";
  const isRow = counter.type === "row";

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${counter.name}, add one`}
      style={({ pressed }) => ({
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: radius.lg,
        padding: spacing.md,
        gap: spacing.sm,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text variant="title">{counter.name}</Text>
        <Text variant="muted">
          {counter.type === "stitch"
            ? "Stitch counter"
            : counter.type === "row"
              ? "Row counter"
              : "Other counter"}
        </Text>
        <IconButton
          icon="settings-outline"
          label="Counter settings"
          onPress={onSettings}
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <View>
          {isCounter && <Text variant="title">{counter.counter}</Text>}
          {isRow && <Text variant="title">Row {counter.currentRow}</Text>}
          {!isCounter && !isRow && (
            <Text variant="title">{counter.stitches} stitches</Text>
          )}
          {isRepeat && (
            <Text variant="muted">
              of {counter.repeatLength} rows · repeat {counter.repeatsDone + 1}
            </Text>
          )}
        </View>
        <View
          style={{
            flexDirection: "row",
            alignContent: "flex-end",
          }}
        >
          <IconButton icon="remove" label="Subtract one" onPress={onMinus} />
          <IconButton icon="refresh" label="Reset counter" onPress={onReset} />
        </View>
      </View>
    </Pressable>
  );
}
