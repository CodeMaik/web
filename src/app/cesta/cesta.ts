import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router'; 

// Ajuste os imports para bater com suas pastas
import { Cesta } from '../model/cesta';
import { Autenticar } from '../service/autenticar';
import { Pedido } from '../model/pedido';           // <--- Agora existe
import { PedidoService } from '../service/pedido';

@Component({
  selector: 'app-cesta',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cesta.html',
  styleUrl: './cesta.css'
})
export class CestaComponent {
  
  cesta: any[] = []; 

  constructor(
    private cestaService: Cesta, 
    private router: Router,
    public authService: Autenticar,
    private pedidoService: PedidoService // Injeção do serviço que criamos
  ) {
    this.atualizarCesta();
  }

  atualizarCesta() {
    this.cesta = this.cestaService.itens;
  }

  removeDaCesta(item: any) {
    this.cestaService.remover(item);
    this.atualizarCesta();
  }

  getTotal(): number {
    return this.cesta.reduce((acc, item) => acc + item.valor, 0);
  }

  limparCesta() {
    if(confirm("Deseja limpar o carrinho?")) {
        this.cestaService.limpar();
        this.atualizarCesta();
    }
  }

  goToVitrine() {
    this.router.navigate(['/']);
  }

  finalizarCompra() {
    const usuario = this.authService.currentUser();

    if (!usuario) {
      alert('Erro: Usuário não identificado. Faça login novamente.');
      this.router.navigate(['/login']);
      return;
    }

    // Cria o objeto Pedido usando a classe que criamos
    const novoPedido = new Pedido();
    novoPedido.codigo = Math.floor(Math.random() * 1000000); 
    novoPedido.cliente = usuario; 
    novoPedido.itens = this.cesta; 
    novoPedido.total = this.getTotal(); 

    // Chama o serviço fake
    this.pedidoService.gravar(novoPedido).subscribe({
      next: (resposta) => {
        // Isso vai rodar depois de 1.5 segundos (delay do serviço)
        alert(`PEDIDO #${novoPedido.codigo} REALIZADO COM SUCESSO! 🎉`);
        
        this.cestaService.limpar(); 
        this.atualizarCesta();
        this.router.navigate(['/']);
      },
      error: (erro) => {
        console.error('Erro:', erro);
        alert('Erro ao processar pedido.');
      }
    });
  }
}