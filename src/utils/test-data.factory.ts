import { faker } from '@faker-js/faker';

export interface UserData {
  name: string;
  email: string;
  username: string;
}

export class TestDataFactory {
  static createUser(): UserData {
    return {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      username: faker.internet.username(),
    };
  }
}
