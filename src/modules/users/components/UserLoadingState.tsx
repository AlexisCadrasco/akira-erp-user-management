import styles from './States.module.css';

export function UserLoadingState() {
  return (
    <div className={styles.container} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true"></div>
      <p>Cargando usuarios...</p>
    </div>
  );
}
