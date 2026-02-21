import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { withLayoutContext } from 'expo-router';

export const Tabs = withLayoutContext(createBottomTabNavigator().Navigator);
