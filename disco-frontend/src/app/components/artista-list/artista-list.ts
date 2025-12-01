import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ArtistaService } from '../../services/artista.service';
import { Artista } from '../../models/artista.model';

@Component({
  selector: 'app-artista-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './artista-list.html',
  styleUrl: './artista-list.css'
})
export class ArtistaList implements OnInit {
  artistas: Artista[] = [];
  loading = false;
  error = '';

  constructor(private service: ArtistaService, private router: Router) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.loading = true;
    this.error = '';
    this.service.listar().subscribe({
      next: data => {
        this.artistas = data;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erro ao carregar artistas.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  novo(): void {
    this.router.navigate(['/artista/novo']);
  }

  editar(id?: number): void {
    if (id) {
      this.router.navigate(['/artista/editar', id]);
    }
  }

  excluir(id?: number): void {
    if (!id) return;
    if (confirm('Excluir artista?')) {
      this.service.excluir(id).subscribe({
        next: () => this.carregar(),
        error: err => {
          this.error = 'Erro ao excluir artista.';
          console.error(err);
        }
      });
    }
  }
}
