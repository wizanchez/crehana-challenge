import React from 'react';
import { BgImagen } from './BgImagen';
import {
  View,
  Text,
  StyleSheet,
  WizIconFlag,
  WizIconButton,
  URI_PHOTO_DEFAULT,
  useWizStoreSelector,
  useCountryDetailStore,
} from '../../library';
// import { usePageContext } from '../../context';

export const InfoCountryDetail = () => {
  // const onGoBack = usePageContext().events.onGoBack;
  const { isLoading, countryDetail, countryDetailPhoto } = useWizStoreSelector(
    useCountryDetailStore,
    ['isLoading', 'countryDetail', 'countryDetailPhoto'],
  );

  if (isLoading) {
    return <Text>Loading...</Text>;
  }
  const uri = countryDetailPhoto?.urls?.small ?? URI_PHOTO_DEFAULT;
  const emoji = countryDetail?.emoji ?? '';
  const countryName = countryDetail?.name ?? '';
  const continentName = countryDetail?.continent?.name ?? '';
  const capitalName = countryDetail?.capital ?? '';
  const currencyName = countryDetail?.currency ?? '';

  return (
    <View style={styles.containerInfoCountryDetail}>
      <BgImagen uri={uri}>
        <View style={styles.containerInfoCountryDetailContent}>
          <WizIconFlag emoji={emoji} />
          <Text style={styles.countryName}>{countryName}</Text>
          <Text style={styles.cityName}>{capitalName}</Text>
          <View style={styles.centerContainer__continentName}>
            <View style={styles.centerContainer__continentName__item}>
              <WizIconButton icon="coins" iconColor="#61D0C1" size={12} />
              <Text style={styles.continentName}>{currencyName}</Text>
            </View>
            <View style={styles.centerContainer__continentName__item}>
              <WizIconButton icon="globe" iconColor="#61D0C1" size={12} />
              <Text style={styles.continentName}>{continentName}</Text>
            </View>
          </View>
        </View>
      </BgImagen>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  containerInfoCountryDetail: {
    // flex: 1,
    width: '100%',
    // height: 400,
  },
  containerInfoCountryDetailContent: {
    flex: 1,
    width: '100%',
    // backgroundColor: 'red',
    display: 'flex',
    // flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  countryName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cityName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centerContainer__continentName: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 5,
  },
  continentName: {
    fontSize: 13,
    color: '#666',
  },
  centerContainer__continentName__item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 1,
  },
});
