import { Artista } from './artista.model';
import { Genero } from './genero.model';
import { DetalheDisco } from './detalhe-disco.model';

export interface Disco {
  codigo?: number;
  nome: string;
  dataLancamento: string;
  cover: boolean;
  numFaixas: number;
  numSerie: number;
  artista?: Artista;
  generos?: Genero[];
  detalhe: DetalheDisco;
}

export interface DiscoPayload {
  codigo?: number;
  nome: string;
  dataLancamento: string;
  cover: boolean;
  numFaixas: number;
  numSerie: number;
  artistaId: number | null;
  generoIds: number[];
  detalhe: DetalheDisco;
}
