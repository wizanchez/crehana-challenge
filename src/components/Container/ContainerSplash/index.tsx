import React, { FC } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { styTw } from '../../styles';

import { infoStyleApp } from '@wizUtils';

interface IWizContainer {
  children: React.ReactNode;
}

export const WizContainerSplash: FC<IWizContainer> = props => {
  const { children } = props;
  const { height } = useWindowDimensions();
  const { bgColorLoginList } = infoStyleApp();
  console.log('height', height);
  const styCenterCenter = { ...styTw.centerContainer, height };

  return (
    <View style={styCenterCenter}>
      <ScrollView style={styTw.centerContainerScroll} scrollEnabled={false}>
        <View style={styCenterCenter}>
          <LinearGradient colors={bgColorLoginList} style={styCenterCenter}>
            <SafeAreaView style={styCenterCenter}>{children}</SafeAreaView>
          </LinearGradient>
        </View>
      </ScrollView>
    </View>
  );
};

export default WizContainerSplash;
