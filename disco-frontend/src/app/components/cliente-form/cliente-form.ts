import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { Cliente } from '../../models/cliente.model';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cliente-form.html',
  styleUrl: './cliente-form.css'
})
export class ClienteForm implements OnInit {
  cliente: Cliente = { nome: '', email: '' };
  loading = false;
  error = '';
  titulo = 'Novo Cliente';
  isEditMode = false;

  constructor(
    private service: ClienteService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.titulo = 'Editar Cliente';
      this.carregar(+id);
    }
  }

  carregar(id: number): void {
    this.loading = true;
    this.service.consultar(id).subscribe({
      next: data => {
        this.cliente = data;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erro ao carregar cliente.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  salvar(): void {
    this.loading = true;
    const request = this.isEditMode && this.cliente.id
      ? this.service.alterar(this.cliente.id, this.cliente)
      : this.service.incluir(this.cliente);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/clientes']);
      },
      error: err => {
        this.error = 'Erro ao salvar cliente.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/clientes']);
  }
}
