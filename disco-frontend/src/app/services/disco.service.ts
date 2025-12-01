import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Disco, DiscoPayload } from '../models/disco.model';

@Injectable({
  providedIn: 'root'
})
export class DiscoService {
  private apiUrl = 'http://localhost:8080/disco';

  constructor(private http: HttpClient) { }

  listar(): Observable<Disco[]> {
    return this.http.get<Disco[]>(this.apiUrl);
  }

  consultar(id: number): Observable<Disco> {
    return this.http.get<Disco>(`${this.apiUrl}/${id}`);
  }

  incluir(disco: DiscoPayload): Observable<Disco> {
    return this.http.post<Disco>(this.apiUrl, disco);
  }

  alterar(id: number, disco: DiscoPayload): Observable<Disco> {
    return this.http.put<Disco>(`${this.apiUrl}/${id}`, disco);
  }

  excluir(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
