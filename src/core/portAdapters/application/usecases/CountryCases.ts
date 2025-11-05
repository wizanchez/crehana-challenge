import { CountryRepository } from '../../domain/repositories/CountryRepository';
import type {
  IPhotoProps,
  ICountryProps,
  IListItemsProps,
} from '../../domain/entities/Country';

export class CountryCases {
  private listCountries: ICountryProps[] = [];
  private listLanguages: IListItemsProps[] = [];
  private listContinents: IListItemsProps[] = [];
  private countryDetail: ICountryProps = {} as ICountryProps;
  private countryDetailPhoto: IPhotoProps = {} as IPhotoProps;

  constructor(private readonly countryRepository: CountryRepository) {}

  /**
   * Get a country by id
   * @param id
   * @returns Promise<ICountryProps>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async getCountry(id: string): Promise<ICountryProps> {
    return await this.countryRepository.getCountry(id);
  }

  /**
   * Get all countries
   * @returns Promise<ICountryProps[]>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async loadAllCountries() {
    const response = await this.countryRepository.getAll();
    this.loadListLanguages(response);
    this.loadListContinents(response);
    this.listCountries = response;
  }

  getListCountries(): ICountryProps[] {
    return this.listCountries;
  }

  /**
   * Load the list of languages from the countries
   * @param dataCountries
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async loadListLanguages(dataCountries: ICountryProps[]) {
    const listLanguages: IListItemsProps[] = [];
    const allLanguages = dataCountries.flatMap(item => item.languages);
    const uniqueLanguages = Array.from(
      new Map(allLanguages?.map(lang => [lang?.code, lang]) ?? []).values(),
    );

    uniqueLanguages.forEach(element => {
      listLanguages.push({
        label: element?.name ?? '',
        value: element?.code ?? '',
      });
    });

    const sortedLanguages = [...listLanguages].sort((a, b) =>
      a.label.localeCompare(b.label, 'es', { sensitivity: 'base' }),
    );
    sortedLanguages.unshift({ label: 'Todos', value: '' });
    this.listLanguages = sortedLanguages;
  }

  /**
   * Get the list of languages
   * @returns IListItemsProps[]
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  getListLanguages(): IListItemsProps[] {
    return this.listLanguages;
  }

  /**
   * Load the list of continents from the countries
   * @param dataCountries
   * @returns void
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async loadListContinents(dataCountries: ICountryProps[]) {
    const listContinents: IListItemsProps[] = [{ label: 'Todos', value: '' }];
    const allContinents = dataCountries.flatMap(item => item.continent);
    const uniqueContinents = Array.from(
      new Map(allContinents?.map(lang => [lang?.code, lang]) ?? []).values(),
    );

    uniqueContinents.forEach(element => {
      listContinents.push({
        label: element?.name ?? '',
        value: element?.code ?? '',
      });
    });
    this.listContinents = listContinents;
  }

  /**
   * Get the list of continents
   * @returns IListItemsProps[]
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  getListContinents(): IListItemsProps[] {
    return this.listContinents;
  }

  /**
   * Get a country by code
   * @param code
   * @returns Promise<ICountryProps>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async getCountryByCode(code: string): Promise<ICountryProps> {
    const response = await this.countryRepository.getCountry(code);
    this.countryDetail = response;
    return response;
  }

  /**
   * Get the country detail
   * @returns ICountryProps | undefined
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  getCountryDetail(): ICountryProps | undefined {
    return this.countryDetail;
  }

  /**
   * Get a country detail
   * @param query
   * @returns Promise<string>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async loadCountryDetail(query: string) {
    if (!query) {
      throw new Error('Query is required');
    }
    const infoCountry = await this.getCountryByCode(query);
    const response = await this.countryRepository.getRandomPhotoByCountry(
      infoCountry.name,
    );
    const phoSelected =
      response?.find(
        item =>
          item.description !== null && item.description !== 'Unknown cage',
      ) ?? response[0];

    this.countryDetailPhoto = phoSelected;
  }

  /**
   * Get the country detail photo
   * @returns IPhotoProps | undefined
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  getCountryDetailPhoto(): IPhotoProps | undefined {
    return this.countryDetailPhoto;
  }
}
