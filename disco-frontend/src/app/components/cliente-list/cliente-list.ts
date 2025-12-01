import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Cliente } from '../../models/cliente.model';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cliente-list.html',
  styleUrl: './cliente-list.css'
})
export class ClienteList implements OnInit {
  clientes: Cliente[] = [];
  loading = false;
  error = '';

  constructor(private service: ClienteService, private router: Router) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.loading = true;
    this.service.listar().subscribe({
      next: data => {
        this.clientes = data;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erro ao carregar clientes.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  novo(): void {
    this.router.navigate(['/cliente/novo']);
  }

  editar(id?: number): void {
    if (id) {
      this.router.navigate(['/cliente/editar', id]);
    }
  }

  excluir(id?: number): void {
    if (!id) return;
    if (confirm('Excluir cliente?')) {
      this.service.excluir(id).subscribe({
        next: () => this.carregar(),
        error: err => {
          this.error = 'Erro ao excluir cliente.';
          console.error(err);
        }
      });
    }
  }
}
