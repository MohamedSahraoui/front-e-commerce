import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/register';
  private baseUrll = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) { }

  // Register
  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/post`, userData);
  }

  // Login
  login(userData: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrll}/login`, userData);
  }
}
