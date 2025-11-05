/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
// import '../global.css';
// import RNUxcam from 'react-native-ux-cam';
// import {useColorScheme} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import FontAwesomeIcon from '@react-native-vector-icons/fontawesome6';
import { PaperProvider } from 'react-native-paper';
// import Toast from 'react-native-toast-message';
import { StatusBar } from 'react-native';
import { RoutesStack } from './routes/Routes.stack';
import { createTamagui, TamaguiProvider } from 'tamagui';
import { defaultConfig } from '@tamagui/config/v4';

const config = createTamagui(defaultConfig as any);

export const App = () => {
  // const colorScheme = useColorScheme();

  return (
    <NavigationContainer>
      <TamaguiProvider config={config as any}>
        <StatusBar barStyle="dark-content" backgroundColor="#000" />
        <PaperProvider
          settings={{
            icon: (props: any) => <FontAwesomeIcon {...props} />,
          }}
        >
          <RoutesStack />
        </PaperProvider>
      </TamaguiProvider>
    </NavigationContainer>
  );
};

export default App;
