import { HttpRepository } from '../../domain/repositories/HttpRepository.interface';

export class HttpService {
  constructor(private adapter: HttpRepository) {}

  get<T>(urlOrQuery: string, params?: any) {
    return this.adapter.get<T>(urlOrQuery, params);
  }

  post<T>(urlOrMutation: string, body?: any) {
    return this.adapter.post<T>(urlOrMutation, body);
  }

  put<T>(urlOrMutation: string, body?: any) {
    return this.adapter.put<T>(urlOrMutation, body);
  }

  patch<T>(urlOrMutation: string, body?: any) {
    return this.adapter.patch<T>(urlOrMutation, body);
  }
}
