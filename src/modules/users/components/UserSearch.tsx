import { Input } from '@/shared/components/Input';
import { useUserStore } from '../store/useUserStore';

export function UserSearch() {
  const searchTerm = useUserStore((state) => state.searchTerm);
  const setSearchTerm = useUserStore((state) => state.setSearchTerm);

  return (
    <Input
      label="Buscar usuario"
      type="search"
      placeholder="Nombre, email..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      aria-label="Buscar usuario por nombre o email"
    />
  );
}
