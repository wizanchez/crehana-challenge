import React from 'react';
import { View, Text } from 'react-native';
import { StyleSheet, wizGetRandomHslColor } from '../../library';

export const RenderCode = (props: { codeCountry: string }) => {
  const { codeCountry } = props;

  const countryCodeColor = wizGetRandomHslColor();

  return (
    <View
      style={{
        ...styles.centerContainer__containerItem__code,
        backgroundColor: countryCodeColor,
      }}
    >
      <Text
        style={{
          ...styles.centerContainer__containerItem__codeText,
          ...styles.shadowText,
        }}
      >
        {codeCountry}
      </Text>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  centerContainer__containerItem__code: {
    height: 20,
    width: 40,
    borderBottomLeftRadius: 10,
    paddingStart: 10,
    paddingBottom: 5,
  },
  centerContainer__containerItem__codeText: {
    fontSize: 14,
  },
  shadowText: {
    color: '#fff',
    textShadowColor: '#23323A',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
});
