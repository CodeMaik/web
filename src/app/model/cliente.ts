export class ClienteModel {
    codigo: number = 0;
    nome: string = "";
    email: string = "";
    senha: string = "";
    documento: string = "";
    telefone: string = "";
    logradouro: string = "";
    cidade: string = "";
    cep: string = "";
    complemento: string = "";
    ativo: number = 0;
}

// A interface Produto continua igual...
export interface Produto {
  codigo: number;
  nome: string;
  // categoria: string; // <--- O seu Java não tem "categoria", ele usa "keywords" para isso.
  keywords?: string;    // <--- ADICIONADO (Usei ? para ser opcional)
  descritivo: string;
  valor: number;
  promo?: number;       // Adicionado baseado no seu Java
  estoque?: number;     // Adicionado baseado no seu Java
  destaque?: number;    // Adicionado baseado no seu Java
  imagem?: string;
}