import type { User } from '@/modules/users/types';

export let mockUsers: User[] = [
  {
    id: 'b1f8e12a-4a25-4b13-91b3-4f0f62e84121',
    firstName: 'Laura',
    lastName: 'Gómez',
    email: 'laura.gomez@akira.edu',
    role: 'ADMIN',
    status: 'ACTIVE',
    createdAt: '2025-01-15T08:30:00Z',
    updatedAt: '2025-01-15T08:30:00Z'
  },
  {
    id: 'c2e7f9a8-3b4c-5d6e-7f8a-9b0c1d2e3f4a',
    firstName: 'Carlos',
    lastName: 'Rodríguez',
    email: 'carlos.rodriguez@akira.edu',
    role: 'ACADEMIC',
    status: 'ACTIVE',
    createdAt: '2025-02-10T10:15:00Z',
    updatedAt: '2025-05-20T14:22:00Z'
  },
  {
    id: 'd3f8a9b0-1c2d-3e4f-5a6b-7c8d9e0f1a2b',
    firstName: 'María',
    lastName: 'Fernández',
    email: 'maria.fernandez@akira.edu',
    role: 'MANAGER',
    status: 'INACTIVE',
    createdAt: '2025-03-05T09:45:00Z',
    updatedAt: '2025-06-12T11:30:00Z'
  },
  {
    id: 'e4a5b6c7-d8e9-0f1a-2b3c-4d5e6f7a8b9c',
    firstName: 'Andrés',
    lastName: 'López',
    email: 'andres.lopez@akira.edu',
    role: 'OPERATIONAL',
    status: 'ACTIVE',
    createdAt: '2025-04-22T16:00:00Z',
    updatedAt: '2025-04-22T16:00:00Z'
  }
];

export const resetMockUsers = () => {
  mockUsers = [...initialMockUsers];
};

const initialMockUsers = [...mockUsers];
