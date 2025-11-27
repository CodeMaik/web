import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { ClienteModel } from '../model/cliente';

@Injectable({
  providedIn: 'root'
})
export class Autenticar {
  
  currentUser = signal<ClienteModel | null>(null);

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Recupera login ao abrir o site (se estiver no navegador)
    if (isPlatformBrowser(this.platformId)) {
      const userSalvo = localStorage.getItem('usuario_logado');
      if (userSalvo) {
        this.currentUser.set(JSON.parse(userSalvo));
      }
    }
  }

  // MUDANÇA: Agora recebemos o objeto vindo do Java
  salvarSessao(user: ClienteModel) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('usuario_logado', JSON.stringify(user));
    }
    this.currentUser.set(user);
    this.router.navigate(['/']); // Vai para a Home
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('usuario_logado');
    }
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  estaLogado(): boolean {
    return this.currentUser() !== null;
  }
}