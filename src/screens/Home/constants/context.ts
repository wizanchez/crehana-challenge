import type { IpageInitialState, IpageInitialContext } from '../interfaces';
import { dataDummyCountries } from './dummy';

export const pageInitialState: IpageInitialState = {
  countries: dataDummyCountries,
  searchQuery: '',
  isLoading: true,
  listLanguages: [],
  listContinents: [],
  languageSelected: '',
  continentSelected: '',
};

export const pageInitialContext: IpageInitialContext = {
  events: {
    run: () => {},
    onFilterSearch: () => {},
    onSelectCountry: () => {},
    onFilterLanguages: () => {},
    onFilterContinents: () => {},
  },
};
