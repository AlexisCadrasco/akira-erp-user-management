import type { User } from '../types';
import { UserStatusBadge } from './UserStatusBadge';
import { Button } from '@/shared/components/Button';
import styles from './UserTable.module.css';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onToggleStatus: (user: User) => void;
}

export function UserTable({ users, onEdit, onToggleStatus }: UserTableProps) {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Usuario</th>
            <th scope="col">Email</th>
            <th scope="col">Rol</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const isActive = user.status === 'ACTIVE';
            return (
              <tr key={user.id}>
                <td>
                  {user.firstName} {user.lastName}
                </td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <UserStatusBadge status={user.status} />
                </td>
                <td>
                  <div className={styles.actions}>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onEdit(user)}
                      aria-label={`Editar usuario ${user.firstName} ${user.lastName}`}
                    >
                      Editar
                    </Button>
                    <Button
                      variant={isActive ? 'danger' : 'primary'}
                      size="sm"
                      onClick={() => onToggleStatus(user)}
                      aria-label={`${isActive ? 'Desactivar' : 'Activar'} usuario ${user.firstName} ${user.lastName}`}
                    >
                      {isActive ? 'Desactivar' : 'Activar'}
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
