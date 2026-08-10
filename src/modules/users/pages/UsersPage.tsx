import { useState } from 'react';
import { useUsersQuery } from '../hooks/useUsersQueries';
import { useUserActions } from '../actions/useUserActions';
import { useUserStore } from '../store/useUserStore';
import type { User } from '../types';

import { UserSearch } from '../components/UserSearch';
import { UserFilters } from '../components/UserFilters';
import { UserTable } from '../components/UserTable';
import { UserModal } from '../components/UserModal';
import { UserForm } from '../components/UserForm';
import { UserLoadingState } from '../components/UserLoadingState';
import { UserErrorState } from '../components/UserErrorState';
import { UserEmptyState } from '../components/UserEmptyState';
import { Button } from '@/shared/components/Button';

import styles from './UsersPage.module.css';

export function UsersPage() {
  const { searchTerm, roleFilter, statusFilter } = useUserStore();
  const { data: users, isPending, isError, error } = useUsersQuery(searchTerm);
  const { createUser, updateUser, changeStatus, isCreating, isUpdating } = useUserActions();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | undefined>(undefined);
  
  const handleOpenCreate = () => {
    setEditingUser(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(undefined);
  };

  const handleSubmitForm = async (data: unknown) => {
    if (editingUser) {
      await updateUser(editingUser.id, data);
    } else {
      await createUser(data);
    }
    handleCloseModal();
  };

  const handleToggleStatus = async (user: User) => {
    const newStatus = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    if (confirm(`¿Estás seguro de que deseas ${newStatus === 'ACTIVE' ? 'activar' : 'desactivar'} al usuario ${user.firstName}?`)) {
      await changeStatus(user.id, { status: newStatus });
    }
  };

  // Client-side filtering for role and status since mock API only handles search
  const filteredUsers = (users || []).filter((user) => {
    const matchRole = roleFilter === 'ALL' || user.role === roleFilter;
    const matchStatus = statusFilter === 'ALL' || user.status === statusFilter;
    return matchRole && matchStatus;
  });

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Gestión de Usuarios</h1>
          <p className={styles.subtitle}>Administración de usuarios del ERP AKIRA</p>
        </div>
        {/* Ley de Hick: Acción principal claramente destacada y separada de controles secundarios */}
        <Button variant="primary" size="lg" onClick={handleOpenCreate}>
          + Crear usuario
        </Button>
      </header>

      <section className={styles.controls} aria-label="Controles de búsqueda y filtrado">
        <div className={styles.search}>
          <UserSearch />
        </div>
        <div className={styles.filters}>
          <UserFilters />
        </div>
      </section>

      <section aria-live="polite">
        {isPending && <UserLoadingState />}
        
        {isError && <UserErrorState message={error?.message} />}
        
        {!isPending && !isError && users && users.length === 0 && (
          <UserEmptyState message="No hay usuarios registrados en el sistema." />
        )}
        
        {!isPending && !isError && users && users.length > 0 && filteredUsers.length === 0 && (
          <UserEmptyState message="Ningún usuario coincide con los filtros actuales." />
        )}

        {!isPending && !isError && filteredUsers.length > 0 && (
          <UserTable 
            users={filteredUsers} 
            onEdit={handleOpenEdit} 
            onToggleStatus={handleToggleStatus} 
          />
        )}
      </section>

      <UserModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={editingUser ? 'Editar usuario' : 'Crear nuevo usuario'}
      >
        <UserForm 
          initialData={editingUser} 
          onSubmit={handleSubmitForm} 
          onCancel={handleCloseModal}
          isSubmitting={isCreating || isUpdating}
        />
      </UserModal>
    </div>
  );
}
