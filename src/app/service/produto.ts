import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from '../model/cliente'; // Certifique-se que o caminho do model está certo

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  // Mude para a URL do seu backend
  private readonly API = 'http://localhost:8080/produtos'; 
  private readonly API_ITEM = 'http://localhost:8080/produto';

  constructor(private http: HttpClient) { }

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.API);
  }

  carregar(codigo: number): Observable<Produto> {
    return this.http.get<Produto>(`${this.API_ITEM}/${codigo}`);
  }
}