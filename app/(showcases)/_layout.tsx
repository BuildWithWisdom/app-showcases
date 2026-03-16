import { Stack } from 'expo-router';

export default function ShowcasesLayout() {
  return (
    <Stack>
      <Stack.Screen name="001-dummy" options={{ headerShown: false }} />
      <Stack.Screen name="002-dating-matches" options={{ headerShown: false }} />
    </Stack>
  );
}
