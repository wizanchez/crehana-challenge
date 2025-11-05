import { IPhotoProps, ICountryProps } from '../entities/Country';

export interface CountryRepository {
  getAll(): Promise<ICountryProps[]>;
  getCountry(id: string): Promise<ICountryProps>;
  getByCode(code: string): Promise<ICountryProps | null>;
  getRandomPhotoByCountry(query: string): Promise<IPhotoProps[]>;
}
