export type UserRole = 'ADMIN' | 'ACADEMIC' | 'OPERATIONAL' | 'MANAGER';
export type UserStatus = 'ACTIVE' | 'INACTIVE';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreateUserDTO = Omit<User, 'id' | 'createdAt' | 'updatedAt' | 'status'> & {
  status?: UserStatus; // Optional on creation, defaults to ACTIVE
};

export type UpdateUserDTO = Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>;

export interface ChangeUserStatusDTO {
  status: UserStatus;
}
