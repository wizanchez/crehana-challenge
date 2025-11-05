import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavoritesIndex } from './Favorites.index';
import { RootStackParams } from '@wizInterfaces';
const Stack = createNativeStackNavigator<RootStackParams>();

export const FavoritesStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="FavoritesIndex" component={FavoritesIndex} />
    </Stack.Navigator>
  );
};

export default FavoritesStack;
