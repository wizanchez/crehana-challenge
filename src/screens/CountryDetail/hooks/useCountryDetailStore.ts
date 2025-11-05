// import { create } from "zustand";
import { createWithEqualityFn as create } from 'zustand/traditional';

import { pageInitialState } from '../constants';
import { IpageInitialStateStore } from '../interfaces/context';

export const useCountryDetailStore = create<IpageInitialStateStore>()(
  (set, get) => ({
    ...pageInitialState,
    onChangeState: (states: Partial<IpageInitialStateStore>) => {
      set({ ...get(), ...states });
    },
  }),
);
export default useCountryDetailStore;
