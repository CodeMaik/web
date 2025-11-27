import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <--- Importe ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../service/produto';
import { Produto } from '../model/cliente';
import { Cesta } from '../model/cesta';

@Component({
  selector: 'app-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalhe.html',
  styleUrl: './detalhe.css'
})
export class Detalhe implements OnInit {

  produto: Produto | null = null;
  carregando = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService,
    private cestaService: Cesta,
    private cdRef: ChangeDetectorRef // <--- Injete aqui
  ) {}

  ngOnInit(): void {
    // Pega o código da URL
    const codigo = Number(this.route.snapshot.paramMap.get('codigo'));

    if (codigo) {
      this.produtoService.carregar(codigo).subscribe({
        next: (dados) => {
          // Verifica se o produto veio vazio (Java retorna objeto vazio se não achar)
          if (!dados || !dados.codigo) {
            alert('Produto não encontrado!');
            this.router.navigate(['/']);
            return;
          }

          this.produto = dados;
          this.carregando = false;
          
          // FORÇA A ATUALIZAÇÃO DA TELA (O Segredo)
          this.cdRef.detectChanges();
        },
        error: (erro) => {
          console.error(erro);
          this.carregando = false;
          this.cdRef.detectChanges();
        }
      });
    }
  }

  adicionarAoCarrinho() {
    if (this.produto) {
      this.cestaService.adicionarNaCesta(this.produto);
      this.router.navigate(['/cesta']);
    }
  }
}