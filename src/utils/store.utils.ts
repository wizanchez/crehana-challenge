import { shallow } from "zustand/shallow";

export const wizGetStore = <T extends object, K extends keyof T>(keys: K[]) => {
  return (state: T) =>
    keys.reduce(
      (acc, key) => {
        acc[key] = state[key];
        return acc;
      },
      {} as Pick<T, K>,
    );
};

export function useWizStoreSelector<T extends object, K extends keyof T>(
  useStoreHook: (
    selector: (state: T) => Pick<T, K>,
    equalityFn: typeof shallow,
  ) => Pick<T, K>,
  keys: K[],
): Pick<T, K> {
  return useStoreHook(
    (state) =>
      keys.reduce(
        (obj, key) => {
          obj[key] = state[key];
          return obj;
        },
        {} as Pick<T, K>,
      ),
    shallow,
  );
}
