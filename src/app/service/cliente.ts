import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClienteModel } from '../model/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  // URL base do seu Controller Java
  private readonly API = 'http://localhost:8080/api/cliente';

  constructor(private http: HttpClient) { }

  // 1. Cadastrar Cliente
  cadastrar(obj: ClienteModel): Observable<any> {
    return this.http.post(this.API, obj);
  }

  // 2. Fazer Login
  logar(obj: ClienteModel): Observable<ClienteModel> {
    return this.http.post<ClienteModel>(`${this.API}/login`, obj);
  }
  
  // 3. Esqueci a senha (já vi que você tem no Java)
  esqueceuSenha(email: string): Observable<any> {
    return this.http.post(`${this.API}/esqueceuSenha`, { email: email });
  }
}