import axios from 'axios';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloAdapter } from '../infrastructure/graphql/ApolloAdapter';
import { AxiosAdapter } from '../infrastructure/rest/AxiosAdapter';
import { HttpService } from '../infrastructure/http/HttpService';
import { HttpRepository } from '../domain/repositories/HttpRepository.interface';

const USE_GRAPHQL = true;
const uri = 'https://countries.trevorblades.com/';
const uriUnsplash = 'https://api.unsplash.com/';

import { API_UNSPLASH_KEY } from '@env';
export const httpServiceUnsplash = new AxiosAdapter(
  axios.create({
    baseURL: uriUnsplash,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Client-ID ${API_UNSPLASH_KEY}`,
    },
  }),
);

export const httpServiceAxios = new AxiosAdapter(
  axios.create({
    baseURL: uri,
    headers: {
      'Content-Type': 'application/json',
    },
  }),
);
export const httpServiceApollo = new ApolloAdapter(
  new ApolloClient({
    link: new HttpLink({ uri }),
    cache: new InMemoryCache(),
  }),
);

const adapter = USE_GRAPHQL
  ? (httpServiceApollo as HttpRepository)
  : (httpServiceAxios as HttpRepository);

export const httpService = new HttpService(adapter);
