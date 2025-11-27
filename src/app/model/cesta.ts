import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Cesta {

  // 1. A lista pública que estava faltando (resolve o erro 'itens does not exist')
  itens: any[] = [];

  constructor() { }

  // Adiciona produto (já devia ter algo assim, mas garante que funciona com a lista nova)
  adicionarNaCesta(produto: any) {
    this.itens.push(produto);
    // Opcional: Salvar no localStorage para não perder ao recarregar
    this.atualizarStorage();
  }

  // 2. A função de remover que estava faltando (resolve o erro 'remover does not exist')
  remover(produto: any) {
    const index = this.itens.indexOf(produto);
    if (index > -1) {
      this.itens.splice(index, 1); // Remove 1 item naquela posição
    }
    this.atualizarStorage();
  }

  // Função extra para limpar tudo (útil para o botão "Limpar Cesta")
  limpar() {
    this.itens = [];
    this.atualizarStorage();
  }

  // (Opcional) Função auxiliar para persistir dados
  private atualizarStorage() {
    localStorage.setItem('cesta_temp', JSON.stringify(this.itens));
  }
}