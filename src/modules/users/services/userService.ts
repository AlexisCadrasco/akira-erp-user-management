import type { User, CreateUserDTO, UpdateUserDTO, ChangeUserStatusDTO } from '../types';

const API_URL = '/api/users';

export const userService = {
  async getUsers(search?: string): Promise<User[]> {
    const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al obtener usuarios');
    return response.json();
  },

  async getUserById(id: string): Promise<User> {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      if (response.status === 404) throw new Error('Usuario no encontrado');
      throw new Error('Error al obtener el usuario');
    }
    return response.json();
  },

  async createUser(data: CreateUserDTO): Promise<User> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error al crear el usuario');
    return response.json();
  },

  async updateUser(id: string, data: UpdateUserDTO): Promise<User> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error al actualizar el usuario');
    return response.json();
  },

  async changeUserStatus(id: string, data: ChangeUserStatusDTO): Promise<User> {
    const response = await fetch(`${API_URL}/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error al cambiar el estado del usuario');
    return response.json();
  }
};
