import {
  WizDependencyContainer,
  DependencyKey,
} from "../container/DependencyContainer";

export function useWizDependency<T>(key: DependencyKey): T {
  const container = WizDependencyContainer.getInstance();
  return container.get<T>(key);
}
