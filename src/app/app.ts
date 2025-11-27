import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Autenticar } from './service/autenticar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule], 
  templateUrl: './app.html', // ou app.component.html
  styleUrls: ['./app.css'] // ou styles.css
})
export class App { // O nome da classe pode ser 'App' ou 'AppComponent'
  
  title = 'retro-games';
  qtdeItens = 0;
  textoBusca = '';
  
  constructor(private router: Router, public autenticar: Autenticar) {}

  sair() {
    this.autenticar.logout();
  }

  buscar() {
    if (this.textoBusca.trim()) {
      // Navega para a rota raiz (Vitrine) passando o parametro 'q'
      this.router.navigate(['/'], { queryParams: { q: this.textoBusca } });
    } else {
      // Se limpar a busca, volta para a home sem parametros
      this.router.navigate(['/']);
    }
  }
}