import React, { useContext, createContext } from 'react';

import useCustom from '../hooks';
import { pageInitialContext } from '../constants';
import type { ISplashProvider, IpageInitialContext } from '../interfaces';

export const PageContext =
  createContext<IpageInitialContext>(pageInitialContext);

export const PageSplashProvider = ({ children }: ISplashProvider) => {
  const value = useCustom();
  return <PageContext.Provider value={value}>{children}</PageContext.Provider>;
};

export const usePageContext = () => {
  const context = useContext(PageContext);
  if (context === undefined) {
    throw new Error(
      'PageSplashContext must be used within a PageSplashProvider',
    );
  }
  return context;
};
