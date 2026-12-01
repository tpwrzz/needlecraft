import { useCountersStore } from "@/features/counters/store";
import type {
    Counter,
    CounterMode,
    CounterType,
} from "@/features/counters/types";
import { useTheme } from "@/theme/useTheme";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    TextInput,
    View,
} from "react-native";
import { Button } from "./Button";
import { Text } from "./Text";

type Props = { counter: Counter | null; onClose: () => void };

export function CounterSettingsModal({ counter, onClose }: Props) {
  const { spacing, radius } = useTheme();

  return (
    <Modal
      visible={counter !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose} // Android back button
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{
          flex: 1,
          justifyContent: "center",
          padding: spacing.lg,
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      >
        {counter && (
          <SettingsForm key={counter.id} counter={counter} onClose={onClose} />
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}

function SettingsForm({
  counter,
  onClose,
}: {
  counter: Counter;
  onClose: () => void;
}) {
  const { colors, spacing, radius, fontSize, fontFamily } = useTheme();
  const updateCounter = useCountersStore((s) => s.updateCounter);
  const removeCounter = useCountersStore((s) => s.removeCounter);

  const [name, setName] = useState(counter.name);
  const [type, setType] = useState<CounterType>(counter.type);
  const [mode, setMode] = useState<CounterMode>(counter.mode);
  const [length, setLength] = useState(String(counter.repeatLength || 8));

  const lengthNum = parseInt(length, 10);
  const valid = name.trim().length > 0 && (mode === "simple" || lengthNum >= 2);

  const save = () => {
    if (counter.mode != mode || counter.type != type) {
      Alert.alert(
        `Update ${counter.name}?`,
        "Changing type or mode resets the counter and global state. New counter creation is recommended.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Update",
            style: "destructive",
            onPress: () => {
              updateCounter(counter.id, {
                name: name.trim(),
                type,
                mode,
                repeatLength: mode === "repeat" ? lengthNum : 0,
              });
              onClose();
            },
          },
        ],
      );
    } else {
      updateCounter(counter.id, {
        name: name.trim(),
        type,
        mode,
        repeatLength: mode === "repeat" ? lengthNum : 0,
      });
    }
    onClose();
  };

  const confirmDelete = () =>
    Alert.alert("Delete counter?", counter.name, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removeCounter(counter.id);
          onClose();
        },
      },
    ]);

  const inputStyle = {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
    fontFamily: fontFamily.body,
    fontSize: fontSize.body,
  };

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.lg,
        gap: spacing.md,
      }}
    >
      <Text variant="title">Counter settings</Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        placeholderTextColor={colors.textMuted}
        style={inputStyle}
      />

      <RadioRow
        label="Count stitches"
        selected={type === "stitch"}
        onPress={() => setType("stitch")}
      />
      <RadioRow
        label="Count rows"
        selected={type === "row"}
        onPress={() => setType("row")}
      />
      <RadioRow
        label="Other counter"
        selected={type === "other"}
        onPress={() => setType("other")}
      />

      {type === "row" && (
        <View>
          <RadioRow
            label="Simple counter"
            selected={mode === "simple"}
            onPress={() => setMode("simple")}
          />
          <RadioRow
            label="Repeat pattern"
            selected={mode === "repeat"}
            onPress={() => setMode("repeat")}
          />

          {mode === "repeat" && (
            <TextInput
              value={length}
              onChangeText={setLength}
              keyboardType="number-pad"
              placeholder="Rows per repeat"
              placeholderTextColor={colors.textMuted}
              style={inputStyle}
            />
          )}
        </View>
      )}

      <Button label="Save" onPress={save} disabled={!valid} />
      <Button label="Delete counter" variant="danger" onPress={confirmDelete} />
      <Button label="Cancel" variant="ghost" onPress={onClose} />
    </View>
  );
}

function RadioRow({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { colors, spacing } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        minHeight: 48,
      }}
    >
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          borderWidth: 2,
          borderColor: colors.text,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {selected && (
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: colors.text,
            }}
          />
        )}
      </View>
      <Text>{label}</Text>
    </Pressable>
  );
}
