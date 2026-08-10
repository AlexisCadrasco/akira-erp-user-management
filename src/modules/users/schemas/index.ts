import { z } from 'zod';
import type { UserRole, UserStatus } from '../types';

export const userRoleSchema = z.enum(['ADMIN', 'ACADEMIC', 'OPERATIONAL', 'MANAGER'] as const satisfies readonly UserRole[]);
export const userStatusSchema = z.enum(['ACTIVE', 'INACTIVE'] as const satisfies readonly UserStatus[]);

export const createUserSchema = z.object({
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(50, 'El nombre es muy largo'),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres').max(50, 'El apellido es muy largo'),
  email: z.string().email('Correo electrónico inválido'),
  role: userRoleSchema,
  status: userStatusSchema.optional().default('ACTIVE'),
});

export const updateUserSchema = createUserSchema.partial();

export const changeUserStatusSchema = z.object({
  status: userStatusSchema,
});
