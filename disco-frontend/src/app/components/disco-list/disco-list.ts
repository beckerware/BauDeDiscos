import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DiscoService } from '../../services/disco.service';
import { Disco } from '../../models/disco.model';

@Component({
  selector: 'app-disco-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './disco-list.html',
  styleUrl: './disco-list.css'
})
export class DiscoList implements OnInit {
  discos: Disco[] = [];
  loading: boolean = false;
  error: string = '';
  isDarkMode: boolean = false;

  constructor(
    private discoService: DiscoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarDiscos();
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

  carregarDiscos(): void {
    this.loading = true;
    this.error = '';
    this.discoService.listar().subscribe({
      next: (data) => {
        this.discos = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar discos. Verifique se o backend esta rodando.';
        this.loading = false;
        console.error('Erro:', err);
      }
    });
  }

  novoDisco(): void {
    this.router.navigate(['/disco/novo']);
  }

  editarDisco(id: number): void {
    this.router.navigate(['/disco/editar', id]);
  }

  excluirDisco(id: number): void {
    if (confirm('Tem certeza que deseja excluir este disco?')) {
      this.discoService.excluir(id).subscribe({
        next: () => {
          this.carregarDiscos();
        },
        error: (err) => {
          this.error = 'Erro ao excluir disco.';
          console.error('Erro:', err);
        }
      });
    }
  }

  formatGeneros(disco: Disco): string {
    return disco.generos && disco.generos.length > 0
      ? disco.generos.map(g => g.nome).join(', ')
      : '';
  }
}
