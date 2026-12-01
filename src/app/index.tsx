import { Button } from "@/components/Button";
import { CounterCard } from "@/components/CounterCard";
import { CounterSettingsModal } from "@/components/CounterSettingsModal";
import { IconButton } from "@/components/IconButton";
import { Text } from "@/components/Text";
import { useCountersStore } from "@/features/counters/store";
import { useTheme } from "@/theme/useTheme";
import * as Haptics from "expo-haptics";
import { useKeepAwake } from "expo-keep-awake";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  useKeepAwake(); // screen stays on while counting
  const router = useRouter();
  const { colors, spacing, fontSize, fontFamily } = useTheme();

  const counters = useCountersStore((s) => s.counters);
  const projectName = useCountersStore((s) => s.projectName);
  const setProjectName = useCountersStore((s) => s.setProjectName);
  const addCounter = useCountersStore((s) => s.addCounter);
  const incrementCounter = useCountersStore((s) => s.incrementCounter);
  const decrementCounter = useCountersStore((s) => s.decrementCounter);
  const resetCounter = useCountersStore((s) => s.resetCounter);
  const resetGlobalCounter = useCountersStore((s) => s.resetGlobalCounter);

  const [editingId, setEditingId] = useState<string | null>(null);
  const editing = counters.find((c) => c.id === editingId) ?? null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          flexDirection: "column",
          alignItems: "stretch",
          padding: spacing.md,
          gap: spacing.sm,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.sm,
          }}
        >
          <TextInput
            value={projectName}
            onChangeText={setProjectName}
            accessibilityLabel="Project name"
            style={{
              flex: 1,
              color: colors.text,
              fontFamily: fontFamily.heading,
              fontSize: fontSize.title,
            }}
          />
          <IconButton
            icon="document-text-outline"
            label="Notes"
            onPress={() => router.push("/notes")}
          />
          <IconButton
            icon="share-outline"
            label="Import or export"
            onPress={() => Alert.alert("Coming in Phase 6")}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: spacing.md,
            gap: spacing.sm,
          }}
        >
          <Text>
            Total stitches:
            {counters.reduce((sum, c) => sum + c.stitches, 0)}{" "}
          </Text>
          <Text>
            Total rows:{counters.reduce((sum, c) => sum + c.totalRows, 0)}{" "}
          </Text>
        </View>
        <Button label="Add counter" onPress={addCounter} />
      </View>
      <FlatList
        data={counters}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ padding: spacing.md, gap: spacing.md }}
        renderItem={({ item }) => (
          <CounterCard
            counter={item}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              incrementCounter(item.id);
            }}
            onMinus={() => decrementCounter(item.id)}
            onSettings={() => setEditingId(item.id)}
            onReset={() => resetCounter(item.id)}
          />
        )}
        ListFooterComponent={
          <Button
            style={{ backgroundColor: colors.danger }}
            label="Reset all counters"
            onPress={() => {
              Alert.alert("Reset all counters?", "This cannot be undone.", [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Reset",
                  style: "destructive",
                  onPress: () => {
                    counters.forEach((c) => resetGlobalCounter(c.id));
                  },
                },
              ]);
            }}
          />
        }
      />

      <CounterSettingsModal
        counter={editing}
        onClose={() => setEditingId(null)}
      />
    </SafeAreaView>
  );
}
