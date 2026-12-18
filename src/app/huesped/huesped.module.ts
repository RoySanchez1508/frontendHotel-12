import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material/material.module';
import { HuespedRoutingModule } from './huesped-routing.module';
import { HuespedComponent } from './huesped.component';
import { HuespedFormComponent } from './huesped-form/huesped-form.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [HuespedComponent, HuespedFormComponent],
  imports: [CommonModule, MaterialModule, ReactiveFormsModule, HuespedRoutingModule]
})
export class HuespedModule {}
