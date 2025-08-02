import { UserService } from './user';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService({} as any);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have correct API URL', () => {
    expect((service as any).apiUrl).toBe('https://reqres.in/api/users');
  });
});