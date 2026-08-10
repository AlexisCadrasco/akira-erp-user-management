import styles from './States.module.css';

export function UserEmptyState({ message = 'No se encontraron usuarios.' }: { message?: string }) {
  return (
    <div className={styles.container}>
      <p>{message}</p>
    </div>
  );
}
