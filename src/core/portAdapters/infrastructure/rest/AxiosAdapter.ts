/* eslint-disable @typescript-eslint/no-unused-vars */
import { HttpRepository } from '../../domain/repositories/HttpRepository.interface';
import { AxiosInstance } from 'axios';

export class AxiosAdapter implements HttpRepository {
  constructor(private axios: AxiosInstance) {}

  async get<T>(url: string, params?: any): Promise<T> {
    const response = await this.axios.get<T>(url, { params });
    return response.data;
  }
  post<T>(url: string, body: any): Promise<T> {
    throw new Error('Method not implemented.');
  }
  put<T>(url: string, body: any): Promise<T> {
    throw new Error('Method not implemented.');
  }
  patch<T>(url: string, body: any): Promise<T> {
    throw new Error('Method not implemented.');
  }
}
