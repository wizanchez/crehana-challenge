/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { stylesDashboard } from '../styles/dashboard.styles';
import { WizIconButton } from '@wizLib';
import { HomeStack, FavoritesStack, SettingStack } from '../../screens';
import BottomTabsNavigatorIndicator from './BottomTabsNavigatorIndicator';

// import { WizBottomSheet } from '@wizLib';
// import { useWizStore } from '@wizUtils';
// import { LeagueStack } from '@wizScreens/League/League.stack';
// import { ProfileStack } from '@wizScreens/Profile/Profile.stack';

const Tab = createBottomTabNavigator();

export const DashboardBottomTabsStack = () => {
  return (
    <>
      <Tab.Navigator
        screenOptions={stylesDashboard.screenOptions}
        tabBar={({ navigation, state, descriptors, insets }) => (
          <BottomTabsNavigatorIndicator
            state={state}
            insets={insets}
            descriptors={descriptors}
            navigation={navigation}
          />
        )}
      >
        <Tab.Screen
          options={{
            title: 'Home',
            animation: 'fade',
            headerShown: false,
            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: '100',
            },
            tabBarIcon: ({ color, focused }) => (
              <WizIconButton
                iconColor={color}
                icon="earth-americas"
                isFocused={focused}
              />
            ),
          }}
          name="Home"
          component={HomeStack}
        />
        <Tab.Screen
          options={{
            title: 'Favorites',
            tabBarIcon: ({ color, focused }) => (
              <WizIconButton
                iconColor={color}
                icon="heart"
                isFocused={focused}
              />
            ),
          }}
          name="Favorites"
          component={FavoritesStack}
        />
        <Tab.Screen
          options={{
            title: 'Statistics',
            tabBarIcon: ({ color, focused }) => (
              <WizIconButton
                iconColor={color}
                icon="gear"
                isFocused={focused}
              />
            ),
          }}
          name="Setting"
          component={SettingStack}
        />
      </Tab.Navigator>
    </>
  );
};

export default DashboardBottomTabsStack;
