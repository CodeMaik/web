import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Produto } from '../model/cliente';
import { Cesta } from '../model/cesta';
import { ProdutoService } from '../service/produto';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-vitrine',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './vitrine.html',
  styleUrl: './vitrine.css',
})
export class Vitrine implements OnInit {

  todosProdutos: Produto[] = []; 
  produtos: Produto[] = [];
  termoBusca: string = '';

  constructor(
    private Cesta: Cesta,
    private router: Router,
    private route: ActivatedRoute,
    private produtoService: ProdutoService,
    private cdRef: ChangeDetectorRef // Mantivemos este pois ele corrige o bug do clique
  ) {}

  ngOnInit(): void {
    // 1. Monitora a busca na URL
    this.route.queryParams.subscribe(params => {
      this.termoBusca = params['q'] || '';
      this.filtrarDados();
    });

    // 2. Busca os produtos no Backend
    this.produtoService.listar().subscribe({
      next: (dados) => {
        // Salva os dados
        this.todosProdutos = dados;
        
        // Aplica o filtro e atualiza a lista
        this.filtrarDados();
        
        // O SEGREDO: Força o Angular a atualizar a tela agora
        this.cdRef.detectChanges();
      },
      error: (erro) => {
        // Se der erro, apenas mantém a lista vazia sem travar
        console.error(erro);
      }
    });
  }

  filtrarDados() {
    if (!this.todosProdutos || this.todosProdutos.length === 0) return;

    if (this.termoBusca) {
      this.produtos = this.todosProdutos.filter(p => 
        p.nome.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        (p.keywords && p.keywords.toLowerCase().includes(this.termoBusca.toLowerCase()))
      );
    } else {
      this.produtos = [...this.todosProdutos];
    }
    
    // Garante atualização visual ao filtrar também
    this.cdRef.detectChanges();
  }

  adicionarNaCesta(produto: Produto) {
    this.Cesta.adicionarNaCesta(produto);
    this.router.navigate(['/cesta']);
  }
  scroll() {
  console.log("Clicou");
  const element = document.getElementById("vitrine");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

}
