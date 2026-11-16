import { Component } from '@angular/core';

@Component({
  selector: 'app-pacientes',
  template: `
    <h2>Pacientes</h2>

    <button (click)="mostrarOcultar()">
      @if (mostrar) { Ocultar } @else { Mostrar }
    </button>

    @if (mostrar) {
      <table>
        <tr>
          <th>Hab.</th>
          <th>Nombre</th>
          <th>Edad</th>
          <th>Motivo</th>
        </tr>
        @for (p of pacientes; track p.habitacion) {
          <tr [class.urgente]="p.urgente">
            <td>{{ p.habitacion }}</td>
            <td>{{ p.nombre }}</td>
            <td>{{ p.edad }}</td>
            <td>{{ p.motivo }}</td>
          </tr>
        }
      </table>
    } @else {
      <p>Lista oculta</p>
    }

    <p>
      Buscar: <input [placeholder]="placeholder" [disabled]="!mostrar" />
    </p>
  `,
  styles: `
    table {
      border-collapse: collapse;
      margin: 15px 0;
    }
    th, td {
      border: 1px solid #ccc;
      padding: 5px 10px;
      text-align: left;
    }
    .urgente {
      background: #ffd6d6;
    }
  `,
})
export class Pacientes {
  mostrar = true;
  placeholder = 'Nombre del paciente';

  pacientes = [
    { habitacion: 301, nombre: 'Antonio Pérez', edad: 72, motivo: 'Neumonía', urgente: true },
    { habitacion: 302, nombre: 'Carmen López', edad: 65, motivo: 'Fractura de brazo', urgente: false },
    { habitacion: 305, nombre: 'José Martínez', edad: 40, motivo: 'Apendicitis', urgente: false },
    { habitacion: 308, nombre: 'Ana Fernández', edad: 55, motivo: 'Gripe', urgente: false },
  ];

  mostrarOcultar() {
    this.mostrar = !this.mostrar;
  }
}
