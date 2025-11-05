import React, { useMemo, useContext, createContext } from 'react';

import useCustom from '../hooks';
import { pageInitialContext } from '../constants';
import type {
  IpageInitialContext,
  ICountryDetailProviderProps,
} from '../interfaces';

export const PageContext =
  createContext<IpageInitialContext>(pageInitialContext);

export const CountryDetailProvider = (props: ICountryDetailProviderProps) => {
  const { children } = props;

  const value = useCustom();
  const memoizedValue = useMemo(() => value, [value]);

  return (
    <PageContext.Provider value={memoizedValue}>
      {children}
    </PageContext.Provider>
  );
};

export const usePageContext = () => {
  const context = useContext(PageContext);
  if (context === undefined) {
    throw new Error(
      'CountryDetailContext must be used within a CountryDetailProvider',
    );
  }
  return context;
};
