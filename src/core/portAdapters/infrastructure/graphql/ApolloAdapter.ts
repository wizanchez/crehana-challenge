import { ApolloClient, gql } from '@apollo/client';
import { HttpRepository } from '../../domain/repositories/HttpRepository.interface';

export class ApolloAdapter implements HttpRepository {
  constructor(private client: ApolloClient) {}

  async get<T>(queryString: string, variables?: any): Promise<T> {
    const { data } = await this.client.query({
      query: gql`
        ${queryString}
      `,
      variables,
    });
    return data as T;
  }

  async post<T>(mutationString: string, variables?: any): Promise<T> {
    const { data } = await this.client.mutate({
      mutation: gql`
        ${mutationString}
      `,
      variables,
    });
    return data as T;
  }

  async put<T>(mutationString: string, variables?: any): Promise<T> {
    const { data } = await this.client.mutate({
      mutation: gql`
        ${mutationString}
      `,
      variables,
    });
    return data as T;
  }

  async patch<T>(mutationString: string, variables?: any): Promise<T> {
    const { data } = await this.client.mutate({
      mutation: gql`
        ${mutationString}
      `,
      variables,
    });
    return data as T;
  }
}
