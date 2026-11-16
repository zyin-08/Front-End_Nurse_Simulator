import { Component } from '@angular/core';
import { Perfil } from '../perfil/perfil';

@Component({
  selector: 'app-inicio',
  imports: [Perfil],
  template: `
    <h2>Bienvenida</h2>
    <p>Hoy es {{ fecha }} y hay {{ numPacientes }} pacientes ingresados en el {{ hospital }}.</p>

    <p>Enfermera responsable:</p>
    <app-perfil />
  `,
})
export class Inicio {
  hospital = 'Hospital General';
  fecha = '16/11/2026';
  numPacientes = 4;
}
