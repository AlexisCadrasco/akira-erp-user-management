import styles from './States.module.css';

export function UserErrorState({ message = 'Ha ocurrido un error al cargar los usuarios.' }: { message?: string }) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.errorIcon} aria-hidden="true">⚠️</div>
      <p className={styles.errorMessage}>{message}</p>
    </div>
  );
}
