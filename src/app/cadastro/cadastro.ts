import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ClienteModel } from '../model/cliente';
import { ClienteService } from '../service/cliente';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {

  obj = new ClienteModel();
  confirmarSenha = '';
  mensagem = '';

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {}

  gravar() {
    // Validação básica
    if (!this.obj.email || !this.obj.senha) {
      this.mensagem = 'Preencha os campos obrigatórios (Email, Senha)';
      return;
    }

    // Envia para o Java
    this.clienteService.cadastrar(this.obj).subscribe({
      next: () => {
        alert('Cadastro realizado com sucesso! Faça login.');
        this.router.navigate(['/login']);
      },
      error: (erro) => {
        console.error(erro);
        this.mensagem = 'Erro ao cadastrar. Verifique se o código já existe.';
      }
    });
  }
}