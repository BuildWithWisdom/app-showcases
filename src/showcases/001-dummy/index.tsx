import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { DummyTheme } from './constants/styles';

const Tab = createBottomTabNavigator();

// --- Screens inside the Dummy Showcase ---

function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={DummyTheme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Home Tab</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.content}>
        <Text style={styles.text}>Welcome to the Dummy Showcase!</Text>
        <Text style={styles.subtext}>
          This entire tab navigator is fully isolated inside `src/showcases/001-dummy`.
        </Text>
      </View>
    </SafeAreaView>
  );
}

function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile Tab</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.text}>User Profile Area</Text>
      </View>
    </SafeAreaView>
  );
}

// --- The Root Navigator for the Showcase ---

export default function DummyShowcaseRoot() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: DummyTheme.colors.primary,
        tabBarInactiveTintColor: DummyTheme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: DummyTheme.colors.background,
          borderTopColor: DummyTheme.colors.surface,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DummyTheme.colors.surface,
  },
  header: {
    padding: DummyTheme.spacing.padding,
    backgroundColor: DummyTheme.colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: DummyTheme.colors.surface,
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: DummyTheme.colors.text,
  },
  content: {
    flex: 1,
    padding: DummyTheme.spacing.padding,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: DummyTheme.colors.text,
    marginBottom: DummyTheme.spacing.margin,
    textAlign: 'center',
  },
  subtext: {
    fontSize: 14,
    color: DummyTheme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
