import React from 'react';
import { View, Text } from 'react-native';
import {
  StyleSheet,
  useWizStoreSelector,
  useCountryDetailStore,
} from '../../library';
import { RenderCode } from './RenderCode';
import { RenderLanguages } from './RenderLanguages';

export const DetLanguagesAndCode = () => {
  const { isLoading, countryDetail } = useWizStoreSelector(
    useCountryDetailStore,
    ['isLoading', 'countryDetail'],
  );

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  const codeCountry = countryDetail?.code ?? '';
  const languages = countryDetail?.languages ?? [];

  return (
    <View style={styles.container}>
      <RenderLanguages languages={languages} />
      <RenderCode codeCountry={codeCountry} />
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
});
