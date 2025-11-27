export class Pedido {
    codigo: number = 0;
    cliente: any = null;
    itens: any[] = [];
    total: number = 0;
    data: Date = new Date();
}