import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'FastNotes' }} />
      <Tabs.Screen name="new-note" options={{ title: 'New Note' }} />
    </Tabs>
  );
}