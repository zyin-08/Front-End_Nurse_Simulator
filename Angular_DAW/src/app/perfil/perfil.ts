import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  template: `
    <div class="perfil">
      <h3>{{ enfermera }}</h3>
      <p>Planta {{ planta }} - turno de {{ turno }}</p>
    </div>
  `,
  styles: `
    .perfil {
      border: 1px solid #ddd;
      padding: 10px 15px;
      width: 300px;
      background: #f7f7f7;
    }
    h3 {
      font-weight: bold;
    }
  `,
})
export class Perfil {
  enfermera = 'María García López';
  planta = 3;
  turno = 'mañana';
}
