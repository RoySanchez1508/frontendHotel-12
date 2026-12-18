import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material/material.module';
import { ReservaRoutingModule } from './reserva-routing.module';
import { ReservaComponent } from './reserva.component';
import { ReservaFormComponent } from './reserva-form/reserva-form.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [ReservaComponent, ReservaFormComponent],
  imports: [CommonModule, MaterialModule, ReactiveFormsModule, ReservaRoutingModule]
})
export class ReservaModule {}
