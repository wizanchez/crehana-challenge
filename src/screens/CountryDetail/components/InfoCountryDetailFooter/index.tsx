import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  useWizStoreSelector,
  useCountryDetailStore,
} from '../../library';
import { RenderSummary } from './RenderSummary';
import { RenderVideo } from './RenderVideo';

export const InfoCountryDetailFooter = () => {
  const { isLoading, countryDetailPhoto, channelUri } = useWizStoreSelector(
    useCountryDetailStore,
    ['isLoading', 'countryDetailPhoto', 'channelUri'],
  );
  if (isLoading) {
    return <Text>Loading...</Text>;
  }
  const description = countryDetailPhoto?.description ?? '';

  return (
    <View style={styles.container}>
      <RenderSummary description={description} />
      <RenderVideo uri={channelUri} />
      <Text>By @wizanchez</Text>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    // gap: 5,
    // justifyContent: 'space-between',
    // alignItems: 'flex-start',
    padding: 15,
    // paddingBottom: 30,
  },
});
