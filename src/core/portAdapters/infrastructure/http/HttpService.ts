import { HttpRepository } from '../../domain/repositories/HttpRepository.interface';

export class HttpService {
  constructor(private adapter: HttpRepository) {}

  async get<T>(urlOrQuery: string, params?: any) {
    return this.adapter.get<T>(urlOrQuery, params);
  }

  async post<T>(urlOrMutation: string, body: any) {
    return this.adapter.post<T>(urlOrMutation, body);
  }

  async put<T>(urlOrMutation: string, body: any) {
    return this.adapter.put<T>(urlOrMutation, body);
  }

  async patch<T>(urlOrMutation: string, body: any) {
    return this.adapter.patch<T>(urlOrMutation, body);
  }
}
