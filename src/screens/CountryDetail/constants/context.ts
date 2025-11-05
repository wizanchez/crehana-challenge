import type { IpageInitialState, IpageInitialContext } from '../interfaces';
import {
  ICountryProps,
  IPhotoProps,
} from '../../../core/portAdapters/domain/entities/Country';

export const pageInitialState: IpageInitialState = {
  channelUri: '',
  isLoading: true,
  countryDetail: {} as ICountryProps,
  countryDetailPhoto: {} as IPhotoProps,
};

export const pageInitialContext: IpageInitialContext = {
  events: {
    run: () => {},
    onGoBack: () => {},
  },
};

export const URI_PHOTO_DEFAULT =
  'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0MzY0MzZ8MHwxfHNlYXJjaHwxfHxjb2xvbWJpYXxlbnwwfDF8fHwxNzYyMjcyNDg1fDA&ixlib=rb-4.1.0&q=80&w=400';
