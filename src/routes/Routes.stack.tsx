import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createStackNavigator,StackCardStyleInterpolator } from '@react-navigation/stack';

import { RootStackParams } from '@wizInterfaces';
// import {ProductsStack, SettingStack} from '../screens';
// import {TopTabsNavigator} from '../screens/Home/TopTabsNavigator';
// import BottomTabsNavigator from './BottomTabsNavigatior';
// import { LoginStack } from '@wizScreens/Auth/LoginStack';
// import {usePlatformConfig} from '@wizStore';
// import { useWizGetSafeArea, useWizStore } from '@wizUtils';
import { Splash } from '@wizScreens/Splash';
import { DashboardBottomTabsStack } from './DashboardBottomTabsStack';

const Stack = createNativeStackNavigator<RootStackParams>();
// const fadeAnimation: StackCardStyleInterpolator = ({ current }) => ({
//   cardStyle: { opacity: current.progress },
// });
export const RoutesStack = () => {
  // const { WizStoreSetSafeArea } = useWizStore();
  // const safeArea = useWizGetSafeArea();

  // useEffect(() => {
  //   WizStoreSetSafeArea(safeArea);
  // }, []);

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="LoadingInitial"
    >
      <Stack.Screen
        name="LoadingInitial"
        component={Splash}
        options={{
          animation: 'fade',
          headerShown: false,
          presentation: 'transparentModal',
        }}
      />

      <Stack.Screen
        name="Dashboard"
        component={DashboardBottomTabsStack}
        options={{
          animation: 'fade',
          headerShown: false,
          // presentation: 'transparentModal',
        }}
      />

      {/* <Stack.Screen
        // options={{ cardStyleInterpolator: fadeAnimation }}
        name="DashboardStack"
        component={BottomTabsNavigator}
      /> */}
      {/* <Stack.Screen name="Setting" component={SettingStack} /> */}
    </Stack.Navigator>
  );
};
