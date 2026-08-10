import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UsersPage } from '../pages/UsersPage';
import { useUserStore } from '../store/useUserStore';
import { resetMockUsers } from '../../../mocks/data/users';
import { server } from '../../../test/setup';
import { http, HttpResponse } from 'msw';

// Setup QueryClient wrapper
const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      {ui}
    </QueryClientProvider>
  );
}

describe('Users UI functional prototype', () => {
  beforeEach(() => {
    resetMockUsers();
    useUserStore.setState({ searchTerm: '', roleFilter: 'ALL', statusFilter: 'ALL' });
  });

  it('renders loading state and then users table', async () => {
    renderWithProviders(<UsersPage />);
    
    // Loading State
    expect(screen.getByRole('status')).toBeInTheDocument();
    
    // Success State
    await waitFor(() => {
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
    
    // Hick's Law: Primary action clearly visible
    const createBtn = screen.getByRole('button', { name: /\+ crear usuario/i });
    expect(createBtn).toBeInTheDocument();
    
    // Table is rendered with correct semantics
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
    
    // Accessible headers
    expect(screen.getByRole('columnheader', { name: 'Usuario' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Acciones' })).toBeInTheDocument();
  });

  it('renders error state on API failure', async () => {
    server.use(
      http.get('/api/users', () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    renderWithProviders(<UsersPage />);
    
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Error/i);
    });
  });

  it('filters users using search input', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UsersPage />);
    
    await waitFor(() => {
      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    const searchInput = screen.getByRole('searchbox', { name: /buscar usuario/i });
    await user.type(searchInput, 'laura');

    await waitFor(() => {
      const rows = screen.getAllByRole('row');
      expect(rows.length).toBe(2); // Header + 1 row (Laura Gómez)
    });
  });

  it('opens create modal and manages focus (focus trap and restore)', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UsersPage />);
    
    await waitFor(() => {
      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    const createBtn = screen.getByRole('button', { name: /\+ crear usuario/i });
    createBtn.focus();
    
    // Open modal
    await user.click(createBtn);

    // Modal appears with aria-modal and title
    const modal = screen.getByRole('dialog', { name: /crear nuevo usuario/i });
    expect(modal).toHaveAttribute('aria-modal', 'true');

    // First focusable element gets focus
    const closeBtn = screen.getByRole('button', { name: /cerrar ventana/i });
    expect(closeBtn).toHaveFocus();

    // Close modal via Escape
    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Focus is restored to the button that opened it
    expect(createBtn).toHaveFocus();
  });

  it('shows validation errors (aria-invalid) and accessible messages (aria-describedby)', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UsersPage />);
    
    await waitFor(() => {
      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    // Open create
    const createBtn = screen.getByRole('button', { name: /\+ crear usuario/i });
    await user.click(createBtn);

    // Submit empty form
    const submitBtn = screen.getByRole('button', { name: /guardar usuario/i });
    await user.click(submitBtn);

    // Miller's Law check: fieldsets are present
    expect(screen.getByRole('group', { name: /datos personales/i })).toBeInTheDocument();

    // Validation checks
    await waitFor(() => {
      const emailInput = screen.getByRole('textbox', { name: /email/i });
      expect(emailInput).toHaveAttribute('aria-invalid', 'true');
      
      const describedBy = emailInput.getAttribute('aria-describedby');
      expect(describedBy).toBeTruthy();
      
      const errorMessage = document.getElementById(describedBy!);
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveTextContent(/inválido|requerido/i);
    });
  });

  it('creates user and updates table', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UsersPage />);
    
    await waitFor(() => {
      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    // Initial count
    const initialRows = screen.getAllByRole('row');

    // Open create
    const createBtn = screen.getByRole('button', { name: /\+ crear usuario/i });
    await user.click(createBtn);

    const modal = screen.getByRole('dialog');
    
    // Fill form
    await user.type(within(modal).getByRole('textbox', { name: /nombre/i }), 'Test');
    await user.type(within(modal).getByRole('textbox', { name: /apellido/i }), 'User');
    await user.type(within(modal).getByRole('textbox', { name: /email/i }), 'test@example.com');
    await user.selectOptions(within(modal).getByRole('combobox', { name: /rol/i }), 'ADMIN');

    // Submit
    const submitBtn = within(modal).getByRole('button', { name: /guardar usuario/i });
    await user.click(submitBtn);

    // Modal closes and table updates
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      const newRows = screen.getAllByRole('row');
      expect(newRows.length).toBeGreaterThan(initialRows.length);
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
    }, { timeout: 4000 });
  });
});
