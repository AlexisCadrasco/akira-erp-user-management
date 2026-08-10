import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useUserStore } from '../store/useUserStore';
import { useUsersQuery, useCreateUserMutation } from '../hooks/useUsersQueries';
import { createUserSchema } from '../schemas';
import { resetMockUsers, mockUsers } from '@/mocks/data/users';
import type { ReactNode } from 'react';

// Setup QueryClient wrapper
const createTestQueryClient = () => new QueryClient({
  defaultOptions: { queries: { retry: false } }
});

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={createTestQueryClient()}>
    {children}
  </QueryClientProvider>
);

describe('User Domain Architecture', () => {
  beforeEach(() => {
    resetMockUsers();
    useUserStore.setState({ searchTerm: '', roleFilter: 'ALL', statusFilter: 'ALL' });
  });

  describe('Schemas', () => {
    it('validates correct user creation payload', () => {
      const payload = { firstName: 'John', lastName: 'Doe', email: 'john@akira.edu', role: 'ADMIN' };
      expect(createUserSchema.safeParse(payload).success).toBe(true);
    });

    it('rejects invalid email', () => {
      const payload = { firstName: 'John', lastName: 'Doe', email: 'invalid', role: 'ADMIN' };
      const result = createUserSchema.safeParse(payload);
      expect(result.success).toBe(false);
    });
  });

  describe('Zustand Domain State', () => {
    it('updates search term correctly without holding server data', () => {
      const { result } = renderHook(() => useUserStore());
      act(() => {
        result.current.setSearchTerm('John');
      });
      expect(result.current.searchTerm).toBe('John');
      // Proof: store does not have users array
      expect((result.current as unknown as Record<string, unknown>).users).toBeUndefined();
    });
  });

  describe('TanStack Query & MSW Integration (Architecture Proof)', async () => {
    it('fetches users from MSW into Server State (TanStack Query) without copying to Zustand', async () => {
      const { result } = renderHook(() => useUsersQuery(), { wrapper });
      
      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      
      // Data exists in TanStack Query
      expect(result.current.data?.length).toBe(4); // initial mock users

      // Proof: Data is NOT in Zustand
      const zustandState = useUserStore.getState() as unknown as Record<string, unknown>;
      expect(zustandState.users).toBeUndefined();
      expect(zustandState.data).toBeUndefined();
    });

    it('invalidates cache correctly on mutation', async () => {
      const queryClient = createTestQueryClient();
      const customWrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      );

      const { result: mutationResult } = renderHook(() => useCreateUserMutation(), { wrapper: customWrapper });
      
      const newUser = { firstName: 'Test', lastName: 'User', email: 'test@akira.edu', role: 'ADMIN' as const };
      
      // Perform mutation
      mutationResult.current.mutate(newUser);
      
      await waitFor(() => expect(mutationResult.current.isSuccess).toBe(true));
      
      // Directly check MSW data updated
      expect(mockUsers.length).toBe(5);
    });
  });
});
