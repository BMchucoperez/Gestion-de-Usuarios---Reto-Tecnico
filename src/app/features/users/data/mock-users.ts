import { User, UserResponse } from '../models/user.model';

export const MOCK_USERS: User[] = [
  {
    id: 1,
    email: 'juan.perez@example.com',
    first_name: 'Juan',
    last_name: 'Pérez',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 2,
    email: 'maria.garcia@example.com',
    first_name: 'María',
    last_name: 'García',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 3,
    email: 'carlos.rodriguez@example.com',
    first_name: 'Carlos',
    last_name: 'Rodríguez',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 4,
    email: 'ana.martinez@example.com',
    first_name: 'Ana',
    last_name: 'Martínez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 5,
    email: 'luis.lopez@example.com',
    first_name: 'Luis',
    last_name: 'López',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 6,
    email: 'sofia.hernandez@example.com',
    first_name: 'Sofía',
    last_name: 'Hernández',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 7,
    email: 'diego.gonzalez@example.com',
    first_name: 'Diego',
    last_name: 'González',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 8,
    email: 'valentina.torres@example.com',
    first_name: 'Valentina',
    last_name: 'Torres',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 9,
    email: 'alejandro.ruiz@example.com',
    first_name: 'Alejandro',
    last_name: 'Ruiz',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 10,
    email: 'camila.jimenez@example.com',
    first_name: 'Camila',
    last_name: 'Jiménez',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 11,
    email: 'sebastian.morales@example.com',
    first_name: 'Sebastián',
    last_name: 'Morales',
    avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 12,
    email: 'isabella.castro@example.com',
    first_name: 'Isabella',
    last_name: 'Castro',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face'
  }
];

export function getMockUserResponse(page: number = 1, perPage: number = 6): UserResponse {
  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedUsers = MOCK_USERS.slice(startIndex, endIndex);

  return {
    page,
    per_page: perPage,
    total: MOCK_USERS.length,
    total_pages: Math.ceil(MOCK_USERS.length / perPage),
    data: paginatedUsers
  };
}

export function getMockUser(id: number): User | undefined {
  return MOCK_USERS.find(user => user.id === id);
}