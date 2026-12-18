import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HuespedComponent } from './huesped.component';

const routes: Routes = [{ path: '', component: HuespedComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HuespedRoutingModule {}
