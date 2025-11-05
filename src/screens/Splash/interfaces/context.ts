export interface ISplashProvider {
  children: React.ReactNode;
}

export interface IpageInitialState {
  isLoading: boolean;
}

export interface IpageInitialContext extends IpageInitialState {
  events: {
    run: VoidFunction;
  };
}
