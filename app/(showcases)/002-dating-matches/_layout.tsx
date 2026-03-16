import { Stack } from 'expo-router';

export default function DatingMatchesLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="profile/[id]"
        options={{
          animation: 'none',
          presentation: 'transparentModal',
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
