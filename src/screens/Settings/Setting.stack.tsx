import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SettingIndex } from './Setting.index';
import { RootStackParams } from '@wizInterfaces';
const Stack = createNativeStackNavigator<RootStackParams>();

export const SettingStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SettingIndex" component={SettingIndex} />
    </Stack.Navigator>
  );
};

export default SettingStack;
