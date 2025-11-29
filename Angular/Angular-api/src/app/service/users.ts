import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from '../interfaces/Student';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root', 
})
export class Users {
  constructor(private http: HttpClient) {}

  getUsers(): Observable<Student[]> {
    const url = 'http://localhost:3000/users';
    return this.http.get<Student[]>(url);
  }

  saveUsers(user: Student): Observable<Student> {
    const url = 'http://localhost:3000/users';
    return this.http.post<Student>(url, user);
  }

  deleteUsers(user: Student): Observable<void> {
    const url = `http://localhost:3000/users/${user.USER_ID}`;
    return this.http.delete<void>(url);
  }

  getSelectedUser(user: Student): Observable<Student> {
    const url = `http://localhost:3000/users/${user.USER_ID}`;
    return this.http.get<Student>(url);
  }

  updateUser(user: Student): Observable<Student> {
    const url = `http://localhost:3000/users/${user.USER_ID}`;
    return this.http.put<Student>(url, user);
  }
}
