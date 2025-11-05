import {
  ICountryProps,
  IListItemsProps,
} from '../../../core/portAdapters/domain/entities/Country';

export interface IHomeProvider {
  children: React.ReactNode;
}
export type TICountryProps = ICountryProps;
type TOnSelectCountry = (item: ICountryProps) => void;

export interface IRenderItemProps {
  isLoading?: boolean;
  item: ICountryProps;
  onSelectCountry: TOnSelectCountry;
}

export interface IpageInitialStateStore extends IpageInitialState {
  onChangeState: (states: Partial<IpageInitialStateStore>) => void;
}

export interface IpageInitialState {
  isLoading: boolean;
  searchQuery: string;
  languageSelected: string;
  continentSelected: string;
  countries: ICountryProps[];
  listLanguages: IListItemsProps[];
  listContinents: IListItemsProps[];
}

export interface IpageThisInitialState {
  state: IpageInitialState;
}

export interface IpageInitialContext {
  events: {
    run: VoidFunction;
    onSelectCountry: TOnSelectCountry;
    onFilterSearch: (value: string) => void;
    onFilterLanguages: (value: string) => void;
    onFilterContinents: (value: string) => void;
  };
}
