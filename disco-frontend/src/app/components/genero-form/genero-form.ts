import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { Genero } from '../../models/genero.model';
import { GeneroService } from '../../services/genero.service';

@Component({
  selector: 'app-genero-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './genero-form.html',
  styleUrl: './genero-form.css'
})
export class GeneroForm implements OnInit {
  genero: Genero = { nome: '', descricao: '' };
  loading = false;
  error = '';
  titulo = 'Novo Genero';
  isEditMode = false;

  constructor(
    private service: GeneroService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.titulo = 'Editar Genero';
      this.carregar(+id);
    }
  }

  carregar(id: number): void {
    this.loading = true;
    this.service.consultar(id).subscribe({
      next: data => {
        this.genero = data;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erro ao carregar genero.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  salvar(): void {
    this.loading = true;
    const request = this.isEditMode && this.genero.id
      ? this.service.alterar(this.genero.id, this.genero)
      : this.service.incluir(this.genero);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/generos']);
      },
      error: err => {
        this.error = 'Erro ao salvar genero.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/generos']);
  }
}
