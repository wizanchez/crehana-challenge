import React from 'react';
import { View, Text } from 'react-native';
import { StyleSheet } from '../../library';

export const RenderSummary = (props: { description: string }) => {
  const { description } = props;
  return (
    <View>
      <Text style={styles.title}>Descripción:</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  title: {
    padding: 5,
    paddingLeft: 10,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFF',
  },
  description: {
    padding: 5,
    paddingLeft: 15,
    fontSize: 12,
    color: '#FFF',
  },
});
