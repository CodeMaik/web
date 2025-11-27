import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Pedido } from '../model/pedido';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  constructor() { }

  // Simula o salvamento no banco de dados
  gravar(pedido: Pedido): Observable<any> {
    console.log('--- ENVIANDO PEDIDO ---');
    console.log(pedido);
    
    // Retorna sucesso após 1500ms (1.5 segundos)
    return of({ 
      mensagem: 'Sucesso', 
      id: pedido.codigo 
    }).pipe(delay(1500));
  }
}