export interface ICountryDetailProps {
  country: ICountryProps;
}

export interface ICountryProps {
  code: string;
  name: string;
  emoji?: string;
  capital?: string;
  native?: string;
  currency?: string;
  continent: IContinentProps;
  languages?: ILanguageProps[];
}

export interface IGetCountriesResponse {
  countries: ICountryProps[];
}

export interface IContinentProps {
  code: string;
  name: string;
}

export interface ILanguageProps {
  code: string;
  name: string;
}

export interface IListItemsProps {
  label: string;
  value: string;
}

export interface IGetRandomPhotoByCountryResponseProps {
  results: IPhotoProps[];
}

export interface IPhotoProps {
  id: string;
  description: string | null;
  urls: IUrlsProps;
}

export interface IUrlsProps {
  raw: string;
  full: string;
  regular: string;
  small: string;
  thumb: string;
}
