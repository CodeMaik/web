import { Routes } from '@angular/router';
import { Vitrine } from './vitrine/vitrine';
import { Sobre } from './sobre/sobre';
import { Contato } from './contato/contato';
import { Cadastro } from './cadastro/cadastro';
import { CestaComponent } from './cesta/cesta';
import { Login } from './login/login';
import { Detalhe } from './detalhe/detalhe';
import { EsqueceuSenha } from './esqueceu-senha/esqueceu-senha';

export const routes: Routes = [
    {path:"", component:Vitrine},
    {path:"sobre", component:Sobre},
    {path:"contato", component:Contato},
    {path: "cesta", component:CestaComponent},
    {path:"cadastro", component:Cadastro},
    {path:"login", component:Login},
    {path:"detalhe/:codigo", component:Detalhe},
    {path:"recuperar-senha", component:EsqueceuSenha},
    {path:"**", redirectTo: ''}
];
