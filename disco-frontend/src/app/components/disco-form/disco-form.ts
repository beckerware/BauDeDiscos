import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { DiscoService } from '../../services/disco.service';
import { Disco, DiscoPayload } from '../../models/disco.model';
import { Artista } from '../../models/artista.model';
import { Genero } from '../../models/genero.model';
import { ArtistaService } from '../../services/artista.service';
import { GeneroService } from '../../services/genero.service';
import { DetalheDisco } from '../../models/detalhe-disco.model';

@Component({
  selector: 'app-disco-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './disco-form.html',
  styleUrl: './disco-form.css'
})
export class DiscoForm implements OnInit {
  private static defaultDetalhe(): DetalheDisco {
    return { formato: '', duracaoTotalMinutos: undefined, descricao: '' };
  }

  disco: DiscoPayload = {
    nome: '',
    dataLancamento: '',
    cover: false,
    numFaixas: 0,
    numSerie: 0,
    artistaId: null,
    generoIds: [],
    detalhe: DiscoForm.defaultDetalhe()
  };
  
  codigo?: number;
  isEditMode: boolean = false;
  loading: boolean = false;
  error: string = '';
  titulo: string = 'Novo Disco';
  isDarkMode: boolean = false;
  artistas: Artista[] = [];
  generos: Genero[] = [];

  constructor(
    private discoService: DiscoService,
    private artistaService: ArtistaService,
    private generoService: GeneroService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.carregarListas();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.titulo = 'Editar Disco';
      this.carregarDisco(+id);
    }
    this.loadTheme();
  }

  carregarListas(): void {
    this.artistaService.listar().subscribe({
      next: (data) => this.artistas = data,
      error: () => this.error = 'Erro ao carregar artistas'
    });

    this.generoService.listar().subscribe({
      next: (data) => this.generos = data,
      error: () => this.error = 'Erro ao carregar generos'
    });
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
      next: (data: Disco) => {
        this.codigo = data.codigo;
        this.disco = {
          codigo: data.codigo,
          nome: data.nome,
          dataLancamento: data.dataLancamento ? data.dataLancamento.toString().substring(0, 10) : '',
          cover: data.cover,
          numFaixas: data.numFaixas,
          numSerie: data.numSerie,
          artistaId: data.artista?.id ?? null,
          generoIds: data.generos?.map(g => g.id!).filter((id): id is number => id !== undefined) ?? [],
          detalhe: data.detalhe ? {
            id: data.detalhe.id,
            formato: data.detalhe.formato,
            duracaoTotalMinutos: data.detalhe.duracaoTotalMinutos,
            descricao: data.detalhe.descricao
          } : DiscoForm.defaultDetalhe()
        };
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar disco.';
        this.loading = false;
        console.error('Erro:', err);
      }
    });
  }

  toggleGenero(id: number, checked: boolean): void {
    const set = new Set(this.disco.generoIds);
    if (checked) {
      set.add(id);
    } else {
      set.delete(id);
    }
    this.disco.generoIds = Array.from(set);
  }

  salvar(): void {
    this.loading = true;
    this.error = '';
    
    if (this.isEditMode && this.codigo) {
      this.discoService.alterar(this.codigo, this.disco).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/discos']);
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
          this.router.navigate(['/discos']);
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
    this.router.navigate(['/discos']);
  }
}
