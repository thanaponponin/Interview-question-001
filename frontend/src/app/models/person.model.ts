export interface Person {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  birthDate: string;
  age: number;
  address: string;
}

export interface CreatePersonRequest {
  firstName: string;
  lastName: string;
  birthDate: string;
  address: string;
}
