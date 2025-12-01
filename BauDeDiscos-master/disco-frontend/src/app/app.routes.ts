import { Routes } from '@angular/router';
import { DiscoList } from './components/disco-list/disco-list';
import { DiscoForm } from './components/disco-form/disco-form';

export const routes: Routes = [
  { path: '', component: DiscoList },
  { path: 'disco/novo', component: DiscoForm },
  { path: 'disco/editar/:id', component: DiscoForm },
  { path: '**', redirectTo: '' }
];
