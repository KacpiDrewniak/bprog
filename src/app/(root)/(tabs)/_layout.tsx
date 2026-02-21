import { Tabs } from '@components/ui/Tabs';
import Icon from '@react-native-vector-icons/feather';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import React from 'react';
import { useStyles } from 'react-native-unistyles';

type TabBarIconProps = Parameters<
  NonNullable<BottomTabNavigationOptions['tabBarIcon']>
>[0];

export default function TabLayout() {
  const { theme } = useStyles();

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: theme.colors.elevation.level1,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }: TabBarIconProps) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size }: TabBarIconProps) => (
            <Icon name="compass" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
