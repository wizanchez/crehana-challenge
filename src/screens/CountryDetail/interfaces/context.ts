import {
  IPhotoProps,
  ICountryProps,
} from '../../../core/portAdapters/domain/entities/Country';

export interface ICountryDetailProviderProps {
  children: React.ReactNode;
}

export interface IpageInitialStateStore extends IpageInitialState {
  onChangeState: (states: Partial<IpageInitialStateStore>) => void;
}

export interface IpageInitialState {
  isLoading: boolean;
  channelUri: string;
  countryDetail: ICountryProps;
  countryDetailPhoto: IPhotoProps;
}
export interface IpageThisInitialState {
  state: IpageInitialState;
}
export interface IpageInitialContext {
  events: {
    run: VoidFunction;
    onGoBack: VoidFunction;
  };
}
