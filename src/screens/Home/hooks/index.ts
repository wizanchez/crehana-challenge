import { useEffect, useCallback } from 'react';
import {
  useWizNavigation,
  pageInitialState,
  useCountryCases,
} from '../library';
import type {
  IpageInitialState,
  IpageThisInitialState,
  TICountryProps,
} from '../interfaces';
import useStore from './useHomeStore';

const $this: IpageThisInitialState = { state: pageInitialState };

export const useHome = () => {
  const { navigator } = useWizNavigation();
  const onState = useStore(s => s.onChangeState);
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

  /**
   * Clear all filters
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  const onClearAllFilters = () => {
    const countries = countryCases.getListCountries();
    changeThisState({ countries, languageSelected: '', continentSelected: '' });
  };

  /**
   * Filter the countries by languages
   * @param value string
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  const onFilterLanguages = (value: string) => {
    if (value === '') {
      onClearAllFilters();
      return;
    }
    const storageCountries = $this.state?.countries ?? [];
    const countries = storageCountries.filter(country =>
      country.languages?.some(language => language.code === value),
    );

    changeThisState({ countries, languageSelected: value });
  };

  /**
   * Filter the countries by continents
   * @param value string
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  const onFilterContinents = (value: string) => {
    if (value === '') {
      onClearAllFilters();
      return;
    }
    const storageCountries = $this.state?.countries ?? [];
    const countries = storageCountries.filter(
      country => country.continent?.code === value,
    );
    changeThisState({ countries, continentSelected: value });
  };

  /**
   * Filter the countries by search query
   * @param value string
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  const onFilterSearch = (value: string) => {
    if (value === '') {
      onClearAllFilters();
      return;
    }
    const storageCountries = $this.state?.countries ?? [];
    const countries = storageCountries.filter(country =>
      country.name.includes(value),
    );
    changeThisState({ countries, searchQuery: value });
  };

  const onSelectCountry = (item: TICountryProps) => {
    // changeThisState({ countrySelected: item });
    console.log('item==SELCTED', item);
    console.log('navigator==', navigator);

    navigator.navigate('CountryDetail', { country: item });
  };

  /**
   * Load the countries
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  const loadCountries = async () => {
    await countryCases.loadAllCountries();
    const countries = countryCases.getListCountries();
    const listLanguages = countryCases.getListLanguages();
    const listContinents = countryCases.getListContinents();
    changeThisState({ countries, listLanguages, listContinents });
  };

  const run = async () => {
    try {
      changeThisState({ isLoading: true });
      await loadCountries();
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
      onFilterSearch,
      onSelectCountry,
      onFilterLanguages,
      onFilterContinents,
    },
  };
};

export default useHome;
