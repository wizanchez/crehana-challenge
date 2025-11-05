import { useEffect, useCallback } from 'react';
import useStore from './useCountryDetailStore';
import { RootStackParams } from '@wizInterfaces';
import { RouteProp } from '@react-navigation/native';
import type { IpageInitialState, IpageThisInitialState } from '../interfaces';
import {
  useRoute,
  useCountryCases,
  useWizNavigation,
  pageInitialState,
  wizGetOneChannelRandom,
} from '../library';

const $this: IpageThisInitialState = { state: pageInitialState };

export const useCountryDetail = () => {
  const { navigator } = useWizNavigation();
  const onState = useStore(s => s.onChangeState);
  const { params } = useRoute<RouteProp<RootStackParams, 'CountryDetail'>>();
  const countryCases = useCountryCases();

  const changeThisState = useCallback(
    async (states: Partial<IpageInitialState>) => {
      $this.state = {
        ...$this.state,
        ...states,
      };
      onState(states);
    },
    [onState],
  );

  const getCountryByCode = async (code: string) => {
    await countryCases.loadCountryDetail(code);
    const countryDetail = countryCases.getCountryDetail();
    const countryDetailPhoto = countryCases.getCountryDetailPhoto();
    changeThisState({ countryDetail, countryDetailPhoto });
  };

  const onLoadChannels = async () => {
    const channelUri = wizGetOneChannelRandom();
    changeThisState({ channelUri });
  };

  const onGoBack = () => {
    navigator.goBack();
  };

  const run = async () => {
    try {
      if (!params.country.code) {
        throw new Error('Country code is required');
      }
      changeThisState({ isLoading: true });
      onLoadChannels();
      await getCountryByCode(params.country.code);
    } catch (error) {
      console.log('error', error);
    } finally {
      changeThisState({ isLoading: false });
    }
  };

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    events: {
      run,
      onGoBack,
    },
  };
};

export default useCountryDetail;
