import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home } from '../screens/Home';
import { CountryDetail } from '../screens/CountryDetail';
import { RootStackParams } from '@wizInterfaces';
const Stack = createNativeStackNavigator<RootStackParams>();

export const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'fade',
        headerShown: false,
        presentation: 'card',
      }}
    >
      <Stack.Screen name="HomeIndex" component={Home} />
      <Stack.Screen name="CountryDetail" component={CountryDetail} />
    </Stack.Navigator>
  );
};
