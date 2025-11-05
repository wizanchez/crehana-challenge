/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { infoStyleApp } from '@wizUtils';
import { View, Text } from 'react-native';
import { BottomNavigation } from 'react-native-paper';
import { CommonActions } from '@react-navigation/native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

export const BottomTabsNavigatorIndicator = (props: BottomTabBarProps) => {
  const { navigation, state, descriptors, insets } = props;
  const styApp = infoStyleApp();

  return (
    <View style={styBtNav.tabBarView}>
      <BottomNavigation.Bar
        navigationState={state}
        safeAreaInsets={insets}
        activeIndicatorStyle={{
          ...styBtNav.tabBarViewBottomNavigationBar__activeIndicatorStyle,
          backgroundColor: styApp.indicator.bgColor,
          borderWidth: styApp.indicator.borderWidth,
          borderColor: styApp.indicator.borderColor,
          shadowColor: styApp.indicator.shadowColor,
          shadowOpacity: styApp.indicator.shadowOpacity,
          width: 80,
          minWidth: 80,
          maxWidth: 80,
          height: 40,
          paddingTop: 40,
        }}
        activeColor={styApp.bottomTab.activeColor}
        inactiveColor={styApp.bottomTab.inactiveColor}
        style={{ backgroundColor: styApp.bottomTab.bgColor }}
        onTabPress={({ route, preventDefault }) => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (event.defaultPrevented) {
            preventDefault();
          } else {
            navigation.dispatch({
              ...CommonActions.navigate(route.name, route.params),
              target: state.key,
            });
          }
        }}
        renderIcon={({ route, focused, color }) => {
          const { options } = descriptors[route.key];
          if (options.tabBarIcon) {
            return (
              <View
                style={{
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  width: 40,
                }}
              >
                {options.tabBarIcon({ focused, color, size: 30 })}
              </View>
            );
          }

          return null;
        }}
        getLabelText={({ route }) => getLabelText({ route, descriptors })}
        renderLabel={({ route, color }) => {
          const label = getLabelText({ route, descriptors });
          return (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: 3,
              }}
            >
              <Text style={{ fontSize: 11, fontWeight: 'normal', color }}>
                {label}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default BottomTabsNavigatorIndicator;

interface IGetLabelText {
  route: any;
  descriptors: any;
}

const getLabelText = (props: IGetLabelText): string => {
  const { route, descriptors } = props;
  const { options } = descriptors[route.key];

  const label =
    options.tabBarLabel !== undefined
      ? options.tabBarLabel
      : options.title !== undefined
      ? options.title
      : (route.name as any);

  return typeof label === 'string' ? label : String(label);
};

export const styBtNav = {
  screenOptions: {
    headerShown: false,
    tabBarLabelStyle: { marginBottom: 0, marginTop: -10 },
    headerStyle: {
      elevation: 0,
      borderColor: 'transparent',
      shadowColor: 'transparent',
    },
    tabBarStyle: { borderWidth: 0, elevation: 0 },
  },
  sceneContainerStyle: {
    backgroundColor: 'transparent',
    borderTopRightRadius: 1,
  },
  tabBarView: {
    backgroundColor: '#343434',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 16,
    },
    shadowOpacity: 0.25,
    shadowRadius: 18.46,
    elevation: 22,
  },
  tabBarViewBottomNavigationBar__style: {
    backgroundColor: '#343434',
  },

  tabBarViewBottomNavigationBar__activeIndicatorStyle: {
    backgroundColor: '#ddf4ff',
    borderWidth: 1.5,
    borderColor: '#84d8ff',
    shadowColor: 'gray',
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 16,
  },
};
