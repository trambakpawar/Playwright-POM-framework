import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { type UserData } from '../utils/test-data.factory';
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

  async createUser(data: UserData): Promise<APIResponse> {
    return this.post('/users', data);
  }

  async updateUser(userId: number, data: UserData): Promise<APIResponse> {
    return this.put(`/users/${userId}`, data);
  }

  async patchUser(
    userId: number,
    data: Partial<UserData>,
  ): Promise<APIResponse> {
    return this.patch(`/users/${userId}`, data);
  }

  async deleteUser(userId: number): Promise<APIResponse> {
    return this.delete(`/users/${userId}`);
  }
}
