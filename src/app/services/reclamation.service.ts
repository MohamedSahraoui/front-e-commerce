import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReclamationService {
  private apiUrl = 'http://localhost:8080/api/reclamation';

  constructor(private http: HttpClient) {}

  // 1️⃣ Lister toutes les réclamations
  getReclamation(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 2️⃣ Ajouter une réclamation
  add(reclamation: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, reclamation);
  }

  // 3️⃣ Supprimer une réclamation par ID
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  update(id: number, reclamation: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, reclamation);
  }

}
