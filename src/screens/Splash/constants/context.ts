import type { IpageInitialState, IpageInitialContext } from '../interfaces';

export const pageInitialState: IpageInitialState = {
  isLoading: true,
};

export const pageInitialContext: IpageInitialContext = {
  ...pageInitialState,
  events: {
    run: () => {},
  },
};
