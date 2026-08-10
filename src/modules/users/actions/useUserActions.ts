import { 
  useCreateUserMutation, 
  useUpdateUserMutation, 
  useChangeUserStatusMutation 
} from '../hooks/useUsersQueries';
import { createUserSchema, updateUserSchema, changeUserStatusSchema } from '../schemas';
import type { CreateUserDTO, UpdateUserDTO, ChangeUserStatusDTO } from '../types';

export function useUserActions() {
  const createMutation = useCreateUserMutation();
  const updateMutation = useUpdateUserMutation();
  const changeStatusMutation = useChangeUserStatusMutation();

  const createUser = async (data: unknown) => {
    // 1. Validation (Zod)
    const parsed = createUserSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Validation failed: ${parsed.error.message}`);
    }
    
    // 2. Action (Mutation)
    return createMutation.mutateAsync(parsed.data as CreateUserDTO);
  };

  const updateUser = async (id: string, data: unknown) => {
    const parsed = updateUserSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Validation failed: ${parsed.error.message}`);
    }
    
    return updateMutation.mutateAsync({ id, data: parsed.data as UpdateUserDTO });
  };

  const changeStatus = async (id: string, data: unknown) => {
    const parsed = changeUserStatusSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Validation failed: ${parsed.error.message}`);
    }
    
    return changeStatusMutation.mutateAsync({ id, data: parsed.data as ChangeUserStatusDTO });
  };

  return {
    createUser,
    updateUser,
    changeStatus,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isChangingStatus: changeStatusMutation.isPending,
  };
}
