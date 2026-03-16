import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { DatingTheme } from './constants/theme';
import MatchesScreen from './screens/MatchesScreen';

const Tab = createBottomTabNavigator();

const Placeholder = () => (
  <View style={{ flex: 1, backgroundColor: DatingTheme.colors.backgroundBottom }} />
);

export default function DatingShowcaseRoot() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: DatingTheme.colors.primary,
        tabBarInactiveTintColor: DatingTheme.colors.inactiveTab,
        tabBarStyle: {
          backgroundColor: DatingTheme.colors.tabBarBackground,
          borderTopWidth: 0,
          elevation: 0,
          height: 80,
          paddingTop: 10,
        },
      }}>
      <Tab.Screen
        name="Cards"
        component={Placeholder}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="albums-outline" size={28} color={color} />,
        }}
      />
      <Tab.Screen
        name="Matches"
        component={MatchesScreen}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="heart" size={28} color={color} />,
        }}
      />
      <Tab.Screen
        name="Chat"
        component={Placeholder}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="chatbubble-ellipses-outline" size={28} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Placeholder}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="person-outline" size={28} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
