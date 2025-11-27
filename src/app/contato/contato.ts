import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-contato',
  imports: [CommonModule, FormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {
    Nome:string="";
    email:string="";
    dataPedido:string="";
    numeroPedido:number=0;
    assunto:string="";
    mensagem:string="";
    telefone:string="";
    recebeCopia:number=0;
    autoriza:number=0;
    msg:string="";
    enviar(){
      if(this.autoriza){
        let corpoEmail = "Nome="+ this.Nome + "<br> "+ 
        "email="+     this.email + "<br>"+ + "<br> "+ 
        "data pedido="+     this.dataPedido+ "<br> "+ 
        "numero pedido="+     this.numeroPedido+ "<br> "+ 
        "assunto="+     this.assunto+ "<br> "+ 
        "mensagem="+     this.mensagem+ "<br> "+ 
        "telefone="+     this.telefone+ "<br> "+ 
        "recebe copia="+     this.recebeCopia+ "<br> "+ 
        "autoriza="+     this.autoriza;
        console.log(corpoEmail);
        localStorage.setItem("faleConosco", corpoEmail);
        this.msg = "Sua mensagem foi enviada com sucesso, em breve entraremos em contato!";
      }else{
        this.msg = "Você precisa autorizar o uso dos dados"
      }
    }
}
