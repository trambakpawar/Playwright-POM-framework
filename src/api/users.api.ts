
import {
  type APIRequestContext,
  type APIResponse
} from '@playwright/test';
import { ApiClient } from './api-client';

export class UsersApi extends ApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async getUser(userId: number): Promise<APIResponse> {
    return this.get(`/users/${userId}`);
  }

  async getUsers(): Promise<APIResponse> {
    return this.get('/users');
  }

  async createUser(data: {
    name: string;
    username: string;
    email: string;
  }): Promise<APIResponse> {
    return this.post('/users', data);
  }
}
