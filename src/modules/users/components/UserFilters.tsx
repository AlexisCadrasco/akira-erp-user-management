import { Select } from '@/shared/components/Select';
import { useUserStore } from '../store/useUserStore';
import type { UserRole, UserStatus } from '../types';
import styles from './UserFilters.module.css';

const ROLE_OPTIONS = [
  { value: 'ALL', label: 'Todos los roles' },
  { value: 'ADMIN', label: 'Administrador' },
  { value: 'MANAGER', label: 'Gerente' },
  { value: 'ACADEMIC', label: 'Académico' },
  { value: 'OPERATIONAL', label: 'Operativo' },
];

const STATUS_OPTIONS = [
  { value: 'ALL', label: 'Todos los estados' },
  { value: 'ACTIVE', label: 'Activo' },
  { value: 'INACTIVE', label: 'Inactivo' },
];

export function UserFilters() {
  const { roleFilter, statusFilter, setRoleFilter, setStatusFilter } = useUserStore();

  return (
    <div className={styles.filtersContainer}>
      <Select
        label="Filtrar por Rol"
        options={ROLE_OPTIONS}
        value={roleFilter}
        onChange={(e) => setRoleFilter(e.target.value as UserRole | 'ALL')}
      />
      <Select
        label="Filtrar por Estado"
        options={STATUS_OPTIONS}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as UserStatus | 'ALL')}
      />
    </div>
  );
}
