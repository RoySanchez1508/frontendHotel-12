import { Component } from '@angular/core';
import { ReservaService } from '../reserva.service';

@Component({
  selector: 'app-reportes',
  standalone: false,
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.scss'
})
export class ReportesComponent {
  datos: unknown = null;
  cargando = false;
  error = false;

  constructor(private reservaService: ReservaService) {}

  historico(): void { this.cargar('historico'); }
  porEstado(): void { this.cargar('estado'); }

  private cargar(tipo: 'historico' | 'estado'): void {
    this.cargando = true;
    this.error = false;
    const request = tipo === 'historico' ? this.reservaService.historico() : this.reservaService.listarPorEstado();
    request.subscribe({
      next: data => { this.datos = data; this.cargando = false; },
      error: error => { console.error('Error al consultar reporte', error.status, error.message, error.error); this.error = true; this.cargando = false; }
    });
  }
}
