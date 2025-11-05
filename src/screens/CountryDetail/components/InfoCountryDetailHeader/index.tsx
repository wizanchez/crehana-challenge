import React from 'react';

import {
  View,
  StyleSheet,
  WizIconButton,
  LinearGradient,
  TouchableOpacity,
} from '../../library';
import { usePageContext } from '../../context';

export const InfoCountryDetailHeader = () => {
  const onGoBack = usePageContext().events.onGoBack;

  return (
    <View style={styles.containerInfoCountryDetailContentHeader}>
      <LinearGradient
        colors={['transparent', '#211D49']}
        locations={[0.0, 0.5]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.gradient}
      >
        <TouchableOpacity style={styles.iconBack} onPress={onGoBack}>
          <WizIconButton icon="arrow-left" size={25} iconColor="#fff" />
          {/* <Text style={styles.textBack}>Atras</Text> */}
        </TouchableOpacity>
        <View>
          <WizIconButton icon="heart" size={22} iconColor="gray" />
        </View>
      </LinearGradient>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  containerInfoCountryDetailContentHeader: {
    height: 120,
    // padding: 20,
    width: '100%',
    // backgroundColor: 'blue',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  iconBack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  textBack: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  iconShare: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  gradient: {
    flex: 1,
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
});
