import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material/material.module';
import { HabitacionRoutingModule } from './habitacion-routing.module';
import { HabitacionComponent } from './habitacion.component';
import { HabitacionFormComponent } from './habitacion-form/habitacion-form.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [HabitacionComponent, HabitacionFormComponent],
  imports: [CommonModule, MaterialModule, ReactiveFormsModule, HabitacionRoutingModule]
})
export class HabitacionModule {}
