import { Cliente } from './cliente.model';
import { Disco } from './disco.model';

export interface ItemPedido {
  id?: number;
  disco: Disco;
  quantidade: number;
  precoUnitario: number;
}

export interface Pedido {
  id?: number;
  cliente: Cliente;
  dataPedido?: string;
  itens: ItemPedido[];
  total?: number;
}
