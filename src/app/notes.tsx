import { useCountersStore } from "@/features/counters/store";
import { useTheme } from "@/theme/useTheme";
import { TextInput, View } from "react-native";

export default function NotesScreen() {
  const { colors, spacing, fontSize, fontFamily } = useTheme();
  const notes = useCountersStore((s) => s.notes);
  const setNotes = useCountersStore((s) => s.setNotes);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.md,
      }}
    >
      <TextInput
        value={notes}
        onChangeText={setNotes}
        multiline
        textAlignVertical="top"
        placeholder="Pattern notes, hook size, yarn…"
        placeholderTextColor={colors.textMuted}
        style={{
          flex: 1,
          color: colors.text,
          fontFamily: fontFamily.body,
          fontSize: fontSize.body,
        }}
      />
    </View>
  );
}
