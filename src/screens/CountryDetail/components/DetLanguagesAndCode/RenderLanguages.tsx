import React from 'react';

import { StyleSheet, View, Text } from '../../library';

interface IAcodesProps {
  code: string;
  name: string;
}

export const RenderLanguages = (props: { languages: IAcodesProps[] }) => {
  const { languages } = props;

  return (
    <View>
      <Text style={styles.title}>Idiomas:</Text>
      <View style={styles.languagesContainer}>
        {languages.map(language => (
          <View key={language.code} style={styles.languageContainerChip}>
            <Text style={styles.language}>{language.name}</Text>
          </View>
        ))}
      </View>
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
  language: {
    fontSize: 12,
    color: '#FFF',
  },
  languagesContainer: {
    padding: 2,
    paddingLeft: 15,
    display: 'flex',
    flexDirection: 'row',
    gap: 2,
  },
  languageContainerChip: {
    padding: 5,
    paddingLeft: 10,
    borderRadius: 10,
    backgroundColor: '#4c669f',
    paddingHorizontal: 10,
  },
});
