import {
  type RouteProp,
  type NavigationProp,
  useRoute,
  StackActions,
  useNavigation,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParams } from '@wizInterfaces';

export const useWizNavigation = () => {
  const navigation = useNavigation();
  const { setOptions } = navigation;
  const navigatorStack =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const navigator = useNavigation<NavigationProp<RootStackParams>>();

  const paramsDashboard =
    useRoute<RouteProp<RootStackParams, 'Dashboard'>>().params;
  const paramsSettings =
    useRoute<RouteProp<RootStackParams, 'SettingIndex'>>().params;

  const navigatorToHome = () => navigation.dispatch(StackActions.popToTop());

  return {
    navigator,
    setOptions,
    navigation,
    paramsSettings,
    navigatorStack,
    paramsDashboard,
    navigatorToHome,
    navigateTo: navigator.navigate,
  };
};

export default useWizNavigation;
