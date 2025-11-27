import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../service/cliente';

@Component({
  selector: 'app-esqueci-senha',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './esqueceu-senha.html',
  styleUrl: './esqueceu-senha.css'
})
export class EsqueceuSenha {

  email: string = '';
  mensagem: string = '';
  sucesso: boolean = false;

  constructor(private clienteService: ClienteService) {}

  enviar() {
    if (!this.email) {
      this.mensagem = 'Por favor, digite um e-mail.';
      this.sucesso = false;
      return;
    }

    this.mensagem = 'Enviando...';

    this.clienteService.esqueceuSenha(this.email).subscribe({
      next: () => {
        this.sucesso = true;
        this.mensagem = 'Email enviado! Verifique sua caixa de entrada.';
      },
      error: (erro) => {
        console.error(erro);
        this.sucesso = false;
        // O Java retorna 500 ou erro se o email não existir
        this.mensagem = 'Email não encontrado ou erro no servidor.';
      }
    });
  }
}