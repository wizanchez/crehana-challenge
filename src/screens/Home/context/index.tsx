import React, { useMemo, useContext, createContext } from 'react';

import useCustom from '../hooks';
import { pageInitialContext } from '../constants';
import type { IHomeProvider, IpageInitialContext } from '../interfaces';

export const PageContext =
  createContext<IpageInitialContext>(pageInitialContext);

export const PageHomeProvider = (props: IHomeProvider) => {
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
    throw new Error('PageHomeContext must be used within a PageHomeProvider');
  }
  return context;
};
