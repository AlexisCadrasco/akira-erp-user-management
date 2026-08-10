import { http, HttpResponse, delay } from 'msw';
import { mockUsers } from './data/users';
import type { CreateUserDTO, UpdateUserDTO, ChangeUserStatusDTO } from '@/modules/users/types';

export const handlers = [
  http.get(/\/api\/users$/, async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);
    const search = url.searchParams.get('search')?.toLowerCase();
    
    let result = [...mockUsers];
    if (search) {
      result = result.filter(u => 
        u.firstName.toLowerCase().includes(search) || 
        u.lastName.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search)
      );
    }
    return HttpResponse.json(result);
  }),

  http.get(/\/api\/users\/([a-zA-Z0-9-]+)$/, async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const id = url.pathname.split('/').pop();
    const user = mockUsers.find(u => u.id === id);
    if (!user) {
      return HttpResponse.json({ message: 'User not found' }, { status: 404 });
    }
    return HttpResponse.json(user);
  }),

  http.post('/api/users', async ({ request }) => {
    await delay(600);
    const body = await request.json() as CreateUserDTO;
    
    if (!body.firstName || !body.lastName || !body.email || !body.role) {
      return HttpResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const newUser = {
      ...body,
      id: crypto.randomUUID(),
      status: body.status || 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockUsers.push(newUser);
    
    return HttpResponse.json(newUser, { status: 201 });
  }),

  http.put(/\/api\/users\/([a-zA-Z0-9-]+)$/, async ({ request }) => {
    await delay(500);
    const body = await request.json() as UpdateUserDTO;
    const url = new URL(request.url);
    const id = url.pathname.split('/').pop();
    const index = mockUsers.findIndex(u => u.id === id);
    
    if (index === -1) {
      return HttpResponse.json({ message: 'User not found' }, { status: 404 });
    }

    mockUsers[index] = {
      ...mockUsers[index],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json(mockUsers[index]);
  }),

  http.patch(/\/api\/users\/([a-zA-Z0-9-]+)\/status$/, async ({ request }) => {
    await delay(400);
    const body = await request.json() as ChangeUserStatusDTO;
    const url = new URL(request.url);
    const segments = url.pathname.split('/');
    const id = segments[segments.length - 2];
    const index = mockUsers.findIndex(u => u.id === id);
    
    if (index === -1) {
      return HttpResponse.json({ message: 'User not found' }, { status: 404 });
    }

    mockUsers[index].status = body.status;
    mockUsers[index].updatedAt = new Date().toISOString();

    return HttpResponse.json(mockUsers[index]);
  })
];
