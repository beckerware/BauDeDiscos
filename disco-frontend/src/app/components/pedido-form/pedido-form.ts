import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PedidoService } from '../../services/pedido.service';
import { ClienteService } from '../../services/cliente.service';
import { DiscoService } from '../../services/disco.service';
import { Cliente } from '../../models/cliente.model';
import { Disco } from '../../models/disco.model';

interface ItemPayload {
  discoId: number | null;
  quantidade: number;
  precoUnitario: number;
}

interface PedidoPayload {
  clienteId: number | null;
  dataPedido: string;
  itens: ItemPayload[];
}

@Component({
  selector: 'app-pedido-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pedido-form.html',
  styleUrl: './pedido-form.css'
})
export class PedidoForm implements OnInit {
  clientes: Cliente[] = [];
  discos: Disco[] = [];
  pedido: PedidoPayload = {
    clienteId: null,
    dataPedido: '',
    itens: [{ discoId: null, quantidade: 1, precoUnitario: 0 }]
  };
  loading = false;
  error = '';
  sucesso = '';

  constructor(
    private pedidoService: PedidoService,
    private clienteService: ClienteService,
    private discoService: DiscoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarListas();
  }

  carregarListas(): void {
    this.clienteService.listar().subscribe({ next: data => this.clientes = data });
    this.discoService.listar().subscribe({ next: data => this.discos = data });
  }

  adicionarItem(): void {
    this.pedido.itens.push({ discoId: null, quantidade: 1, precoUnitario: 0 });
  }

  removerItem(index: number): void {
    this.pedido.itens.splice(index, 1);
  }

  calcularTotal(): number {
    return this.pedido.itens.reduce((total, item) => {
      const quantidade = item.quantidade || 0;
      const preco = item.precoUnitario || 0;
      return total + (quantidade * preco);
    }, 0);
  }

  salvar(): void {
    this.loading = true;
    this.error = '';
    this.sucesso = '';

    this.pedidoService.incluir(this.pedido).subscribe({
      next: () => {
        this.loading = false;
        this.sucesso = 'Pedido salvo com sucesso!';
        this.router.navigate(['/']);
      },
      error: err => {
        this.error = 'Erro ao salvar pedido.';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
