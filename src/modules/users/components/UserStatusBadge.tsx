import type { UserStatus } from '../types';
import styles from './UserStatusBadge.module.css';

interface UserStatusBadgeProps {
  status: UserStatus;
}

export function UserStatusBadge({ status }: UserStatusBadgeProps) {
  const isDoc = status === 'ACTIVE';
  return (
    <span className={`${styles.badge} ${isDoc ? styles.active : styles.inactive}`}>
      {status === 'ACTIVE' ? 'Activo' : 'Inactivo'}
    </span>
  );
}
