import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { Artista } from '../../models/artista.model';
import { ArtistaService } from '../../services/artista.service';

@Component({
  selector: 'app-artista-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './artista-form.html',
  styleUrl: './artista-form.css'
})
export class ArtistaForm implements OnInit {
  artista: Artista = { nome: '', pais: '', estilo: '' };
  loading = false;
  error = '';
  titulo = 'Novo Artista';
  isEditMode = false;

  constructor(
    private service: ArtistaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.titulo = 'Editar Artista';
      this.carregar(+id);
    }
  }

  carregar(id: number): void {
    this.loading = true;
    this.service.consultar(id).subscribe({
      next: data => {
        this.artista = data;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erro ao carregar artista.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  salvar(): void {
    this.loading = true;
    const request = this.isEditMode && this.artista.id
      ? this.service.alterar(this.artista.id, this.artista)
      : this.service.incluir(this.artista);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/artistas']);
      },
      error: err => {
        this.error = 'Erro ao salvar artista.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/artistas']);
  }
}
