import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Cloud, Search, List } from 'lucide-react-native';

import CurrentWeatherScreen from '../screens/CurrentWeatherScreen';
import SearchScreen from '../screens/SearchScreen';
import SavedLocationsScreen from '../screens/SavedLocationsScreen';

const Tab = createBottomTabNavigator();

const RootNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: '#FFFFFF',
                        borderTopWidth: 0,
                        height: 65,
                        paddingBottom: 10,
                        paddingTop: 10,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -4 },
                        shadowOpacity: 0.05,
                        shadowRadius: 10,
                        elevation: 10,
                    },
                    tabBarActiveTintColor: '#3B82F6',
                    tabBarInactiveTintColor: '#94A3B8',
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '600',
                    },
                    tabBarIcon: ({ color, size }) => {
                        if (route.name === 'Current') return <Cloud size={size} color={color} />;
                        if (route.name === 'Search') return <Search size={size} color={color} />;
                        if (route.name === 'Saved') return <List size={size} color={color} />;
                        return null;
                    },
                })}
            >
                <Tab.Screen name="Current" component={CurrentWeatherScreen} />
                <Tab.Screen name="Search" component={SearchScreen} />
                <Tab.Screen name="Saved" component={SavedLocationsScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default RootNavigator;
