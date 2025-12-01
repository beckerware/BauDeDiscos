import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Genero } from '../../models/genero.model';
import { GeneroService } from '../../services/genero.service';

@Component({
  selector: 'app-genero-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './genero-list.html',
  styleUrl: './genero-list.css'
})
export class GeneroList implements OnInit {
  generos: Genero[] = [];
  loading = false;
  error = '';

  constructor(private service: GeneroService, private router: Router) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.loading = true;
    this.service.listar().subscribe({
      next: data => {
        this.generos = data;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erro ao carregar generos.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  novo(): void {
    this.router.navigate(['/genero/novo']);
  }

  editar(id?: number): void {
    if (id) {
      this.router.navigate(['/genero/editar', id]);
    }
  }

  excluir(id?: number): void {
    if (!id) return;
    if (confirm('Excluir genero?')) {
      this.service.excluir(id).subscribe({
        next: () => this.carregar(),
        error: err => {
          this.error = 'Erro ao excluir genero.';
          console.error(err);
        }
      });
    }
  }
}
