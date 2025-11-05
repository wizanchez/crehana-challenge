import React from 'react';
import { View, Text, StyleSheet } from '../../library';

export const TitleOwner = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prueba Técnica</Text>
      <Text style={styles.title}>Luis Sanchez</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    color: 'black',
    fontSize: 24,
    textShadowColor: '#CDCDCD',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
});
