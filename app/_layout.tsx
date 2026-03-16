import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack>
        {/* Gallery is the main screen */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        {/* Weekly showcases live under this group */}
        <Stack.Screen name="(showcases)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
