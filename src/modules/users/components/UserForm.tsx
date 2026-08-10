import { useState } from 'react';
import type { FormEvent } from 'react';
import type { User } from '../types';
import { createUserSchema, updateUserSchema } from '../schemas';
import { Input } from '@/shared/components/Input';
import { Select } from '@/shared/components/Select';
import { Button } from '@/shared/components/Button';
import styles from './UserForm.module.css';
import { ZodError } from 'zod';
import type { ZodIssue } from 'zod';

interface UserFormProps {
  initialData?: User;
  onSubmit: (data: unknown) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function UserForm({ initialData, onSubmit, onCancel, isSubmitting }: UserFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setFormError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      // Validate locally first to show field errors
      // Use partial schema for update, full for create
      const schema = initialData ? updateUserSchema : createUserSchema;
      schema.parse(data);
      
      await onSubmit(data);
    } catch (error: unknown) {
      console.error("FORM SUBMIT ERROR:", error);
      if (error instanceof ZodError) {
        const fieldErrors: Record<string, string> = {};
        const issues = error.issues || [];
        issues.forEach((err: ZodIssue) => {
          if (err.path && err.path[0] && err.message) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        setFormError(error instanceof Error ? error.message : 'Error desconocido');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      {formError && (
        <div className={styles.globalError} role="alert" aria-live="assertive">
          {formError}
        </div>
      )}

      {/* Ley de Miller: Agrupación Cognitiva */}
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Datos personales</legend>
        <div className={styles.fieldGrid}>
          <Input
            label="Nombre"
            name="firstName"
            defaultValue={initialData?.firstName}
            error={errors.firstName}
            required
            autoComplete="given-name"
          />
          <Input
            label="Apellido"
            name="lastName"
            defaultValue={initialData?.lastName}
            error={errors.lastName}
            required
            autoComplete="family-name"
          />
        </div>
        <Input
          label="Email"
          name="email"
          type="email"
          defaultValue={initialData?.email}
          error={errors.email}
          required
          autoComplete="email"
        />
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Datos de acceso</legend>
        <Select
          label="Rol"
          name="role"
          defaultValue={initialData?.role || 'OPERATIONAL'}
          error={errors.role}
          options={[
            { value: 'ADMIN', label: 'Administrador' },
            { value: 'MANAGER', label: 'Gerente' },
            { value: 'ACADEMIC', label: 'Académico' },
            { value: 'OPERATIONAL', label: 'Operativo' },
          ]}
        />
        {!initialData && (
          <Select
            label="Estado"
            name="status"
            defaultValue="ACTIVE"
            error={errors.status}
            options={[
              { value: 'ACTIVE', label: 'Activo' },
              { value: 'INACTIVE', label: 'Inactivo' },
            ]}
          />
        )}
      </fieldset>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Guardar usuario'}
        </Button>
      </div>
    </form>
  );
}
