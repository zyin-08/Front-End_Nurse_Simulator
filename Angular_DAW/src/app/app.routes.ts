import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Pacientes } from './pacientes/pacientes';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio' },
  { path: 'pacientes', component: Pacientes, title: 'Pacientes' },
];
