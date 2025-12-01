import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  cards = [
    { title: 'Discos', description: 'CRUD principal com Artista (1:N), Generos (N:N) e Detalhe 1:1', link: '/discos' },
    { title: 'Artistas', description: 'Cadastro de artistas para relacionar com os discos', link: '/artistas' },
    { title: 'Generos', description: 'Tags de genero para vincular N:N nos discos', link: '/generos' },
    { title: 'Clientes', description: 'Clientes usados nos pedidos (mestre-detalhe)', link: '/clientes' },
    { title: 'Pedido (Mestre-Detalhe)', description: 'Processo de venda com itens de disco', link: '/pedidos/novo' }
  ];
}
