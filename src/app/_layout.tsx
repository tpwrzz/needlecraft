import { useTheme } from "@/theme/useTheme";
import { KoHo_700Bold, useFonts } from "@expo-google-fonts/koho";
import { NotoSans_400Regular } from "@expo-google-fonts/noto-sans";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  const { colors } = useTheme();
  const [loaded, error] = useFonts({ KoHo_700Bold, NotoSans_400Regular });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="notes" options={{ title: "Notes" }} />
    </Stack>
  );
}
