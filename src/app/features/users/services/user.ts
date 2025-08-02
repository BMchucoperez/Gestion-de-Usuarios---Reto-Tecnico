import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User, UserResponse } from '../models/user.model';
import { getMockUserResponse, getMockUser, MOCK_USERS } from '../data/mock-users';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://reqres.in/api/users';
  private mockIdCounter = MOCK_USERS.length + 1;

  constructor(private http: HttpClient) { }

  getUsers(page: number = 1): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}?page=${page}`).pipe(
      catchError((error: HttpErrorResponse) => {
        console.warn('API falló, usando datos mock:', error.message);
        if (error.status === 0 || 
            (error.error && error.error.error === 'Missing API key') ||
            error.status >= 400) {
          return of(getMockUserResponse(page, 6));
        }
        return throwError(() => error);
      })
    );
  }

  getUser(id: number): Observable<{ data: User }> {
    return this.http.get<{ data: User }>(`${this.apiUrl}/${id}`).pipe(
      catchError((error: HttpErrorResponse) => {
        console.warn('API falló, usando datos mock:', error.message);
        const mockUser = getMockUser(id);
        if (mockUser) {
          return of({ data: mockUser });
        }
        return throwError(() => new Error('Usuario no encontrado'));
      })
    );
  }

  createUser(user: Partial<User>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      catchError((error: HttpErrorResponse) => {
        console.warn('API falló, simulando creación:', error.message);
        const newUser: User = {
          id: this.mockIdCounter++,
          email: user.email || '',
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          avatar: user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face'
        };
        return of(newUser);
      })
    );
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user).pipe(
      catchError((error: HttpErrorResponse) => {
        console.warn('API falló, simulando actualización:', error.message);
        const updatedUser: User = {
          id: id,
          email: user.email || '',
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          avatar: user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face'
        };
        return of(updatedUser);
      })
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError((error: HttpErrorResponse) => {
        console.warn('API falló, simulando eliminación:', error.message);
        return of(undefined);
      })
    );
  }
}
