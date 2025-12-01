import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DiscoService } from '../../services/disco.service';
import { Disco } from '../../models/disco.model';

@Component({
  selector: 'app-disco-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './disco-form.html',
  styleUrl: './disco-form.css'
})
export class DiscoForm implements OnInit {
  disco: Disco = {
    nome: '',
    artista: '',
    dataLancamento: '',
    cover: false,
    numFaixas: 0,
    numSerie: 0
  };
  
  isEditMode: boolean = false;
  loading: boolean = false;
  error: string = '';
  titulo: string = 'Novo Disco';
  isDarkMode: boolean = false;

  constructor(
    private discoService: DiscoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.titulo = 'Editar Disco';
      this.carregarDisco(+id);
    }
    this.loadTheme();
  }

  loadTheme(): void {
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  applyTheme(): void {
    if (this.isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  carregarDisco(id: number): void {
    this.loading = true;
    this.discoService.consultar(id).subscribe({
      next: (data) => {
        this.disco = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar disco.';
        this.loading = false;
        console.error('Erro:', err);
      }
    });
  }

  salvar(): void {
    this.loading = true;
    this.error = '';
    
    if (this.isEditMode && this.disco.codigo) {
      this.discoService.alterar(this.disco.codigo, this.disco).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.error = 'Erro ao atualizar disco.';
          this.loading = false;
          console.error('Erro:', err);
        }
      });
    } else {
      this.discoService.incluir(this.disco).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.error = 'Erro ao criar disco.';
          this.loading = false;
          console.error('Erro:', err);
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/']);
  }
}
