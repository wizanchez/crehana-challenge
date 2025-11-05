import { CountryRepository } from '../../domain/repositories/CountryRepository';
import { HttpService } from '../http/HttpService';
import { AxiosAdapter } from '../rest/AxiosAdapter';
import type {
  IPhotoProps,
  ICountryProps,
  ICountryDetailProps,
  IGetCountriesResponse,
  IGetRandomPhotoByCountryResponseProps,
} from '../../domain/entities/Country';
// import { gql } from '@apollo/client';

export const GET_COUNTRIES = `
  query {
    countries {
      code
      name
      native
      capital
      emoji
      currency
      languages {
        code
        name
      }
      continent {
        code
        name
      }
    }
  }
`;

export class CountryRepositoryImpl implements CountryRepository {
  constructor(
    private readonly httpService: HttpService,
    private readonly httpServiceUnsplash: AxiosAdapter,
  ) {}

  async getAll(): Promise<ICountryProps[]> {
    const query = GET_COUNTRIES;
    const response = await this.httpService.get<IGetCountriesResponse>(query);
    return response.countries;
  }

  async getCountry(code: string): Promise<ICountryProps> {
    if (!code) {
      throw new Error('Code is required');
    }
    const query = `
    query {
      country(code: "${code}") {
        code
        name
        native
        capital
        emoji
        currency
        languages {
          code
          name
        }
        continent {
          code
          name
        }
  }
    }
  `;

    const response = await this.httpService.get<ICountryDetailProps>(query);
    return response.country;
  }

  async getByCode(code: string): Promise<ICountryProps | null> {
    return await this.httpService.get<ICountryProps | null>(
      `/countries/code/${code}`,
    );
  }

  async getRandomPhotoByCountry(query: string): Promise<IPhotoProps[]> {
    const response =
      await this.httpServiceUnsplash.get<IGetRandomPhotoByCountryResponseProps>(
        `/search/photos?query=${query}&orientation=portrait`,
      );
    return response.results;
  }
}
