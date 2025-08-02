import { Users } from './users';

describe('Users Component', () => {
  let component: Users;

  beforeEach(() => {
    component = new Users({} as any, {} as any, {} as any);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have initial values', () => {
    expect(component.users).toEqual([]);
    expect(component.displayedColumns).toEqual(['avatar', 'name', 'email', 'actions']);
    expect(component.totalUsers).toBe(0);
    expect(component.pageSize).toBe(6);
    expect(component.currentPage).toBe(1);
  });

  it('should handle page change', () => {
    spyOn(component as any, 'loadUsers');
    
    const pageEvent = { pageIndex: 1, pageSize: 12, length: 12 };
    
    component.onPageChange(pageEvent);
    
    expect(component.currentPage).toBe(2);
    expect(component.pageSize).toBe(12);
  });
});