// import { useCompanyLive } from '@/src/store';
// import type { IInfoCompany } from '@/root/src/store';

import { CountryCases } from '../portAdapters/application/usecases';
import { httpService, httpServiceUnsplash } from '../portAdapters/main';
import { CountryRepositoryImpl } from '../portAdapters/infrastructure/repositories';

export type DependencyKey = 'CountryCases';

export class WizDependencyContainer {
  private static instance: WizDependencyContainer;
  private dependencies: Map<DependencyKey, unknown>;

  private constructor() {
    this.dependencies = new Map();
    this.initializeDependencies();
  }

  public static getInstance(): WizDependencyContainer {
    if (!WizDependencyContainer.instance) {
      WizDependencyContainer.instance = new WizDependencyContainer();
    }
    return WizDependencyContainer.instance;
  }

  private initializeDependencies() {
    // Repositories
    const countryRepository = new CountryRepositoryImpl(
      httpService,
      httpServiceUnsplash,
    );

    // Storage
    // const storageLocal = new WizStorage(localStorage);

    // Cases
    const countryCases = new CountryCases(countryRepository);

    // Registrar dependencias
    this.register('CountryCases', countryCases);
  }

  public register<T>(key: DependencyKey, instance: T): void {
    this.dependencies.set(key, instance);
  }

  public get<T>(key: DependencyKey): T {
    const dependency = this.dependencies.get(key);

    if (!dependency) {
      throw new Error(`Dependency ${key} not found`);
    }
    return dependency as T;
  }
}
