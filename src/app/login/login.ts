import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClienteService } from '../service/cliente';
import { Autenticar } from '../service/autenticar';
import { ClienteModel } from '../model/cliente';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginObj = new ClienteModel(); // Usa o modelo tipado
  mensagem = '';

  constructor(
    private clienteService: ClienteService, // Injeta o serviço de API
    private autenticar: Autenticar
  ) {}

  logar() {
    if (!this.loginObj.email || !this.loginObj.senha) {
      this.mensagem = 'Preencha todos os campos.';
      return;
    }

    // Chama o Java
    this.clienteService.logar(this.loginObj).subscribe({
      next: (retornoJava) => {
        // O seu Java retorna um objeto vazio (codigo=0) se falhar
        if (retornoJava.codigo > 0) {
          // SUCESSO
          console.log('Login Java:', retornoJava);
          this.autenticar.salvarSessao(retornoJava);
        } else {
          // FALHA (Java retornou objeto vazio)
          this.mensagem = 'Email ou senha inválidos.';
        }
      },
      error: (erro) => {
        console.error(erro);
        this.mensagem = 'Erro ao conectar com o servidor.';
      }
    });
  }
}