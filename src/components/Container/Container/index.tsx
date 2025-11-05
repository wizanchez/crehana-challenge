import React from 'react';
// import {Layout} from '@ui-kitten/components';
import {
  ScrollView,
  useWindowDimensions,
  View,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { styTw } from '../../styles';

// import {gSty} from '@wizStyles';
// import {gContainer} from '@wizStyles';
import { infoStyleApp } from '@wizUtils';
// import { Text } from 'react-native-paper';
// import { styLogin } from '@wizScreens/Auth/styles';
// import CompanyLogo from '../CompanyLogo';
// import {View} from 'react-native-animatable';
// import BtnBack from '../BtnBack';
// import {usePageContext} from '../../context';

interface IWizContainerProps {
  children: React.ReactNode;
  hasScroll?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export const WizContainer = (props: IWizContainerProps) => {
  // const {isSource} = usePageContext();
  const { children, hasScroll = false, containerStyle } = props;
  const { height } = useWindowDimensions();
  const { bgColorHomeList } = infoStyleApp();
  console.log('height', height);
  const styCenterCenter = {
    ...styTw.centerContainer,
    height,
    ...containerStyle,
  };

  return (
    <View style={styCenterCenter}>
      <ContainerScrollView hasScroll={hasScroll}>
        <View style={styCenterCenter}>
          <LinearGradient colors={bgColorHomeList} style={styCenterCenter}>
            <SafeAreaView edges={['top']} style={styCenterCenter}>
              {children}
            </SafeAreaView>
            {/* {children} */}
          </LinearGradient>
        </View>
      </ContainerScrollView>
    </View>
  );
};

export default WizContainer;

const ContainerScrollView = (props: IWizContainerProps) => {
  const { children, hasScroll = false } = props;

  if (!hasScroll) {
    return <View style={styTw.centerContainerScroll}>{children}</View>;
  }
  return (
    <ScrollView style={styTw.centerContainerScroll} scrollEnabled={hasScroll}>
      {children}
    </ScrollView>
  );
};
