import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { guestGuard } from './core/guards/guest.guard';
import { LayoutComponent } from './layout/layout.component';
import { authGuard } from './core/guards/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { roleGuard } from './core/guards/rol.guard';
import { ROLES } from './core/models/usuario.model';

const routes: Routes = [
  {path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },

   {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'reservaciones', loadChildren: () => import('./reserva/reserva.module').then(m => m.ReservaModule) },
      { path: 'habitaciones', loadChildren: () => import('./habitacion/habitacion.module').then(m => m.HabitacionModule) },
      { path: 'huespedes', loadChildren: () => import('./huesped/huesped.module').then(m => m.HuespedModule) },
      {
        path: 'usuarios',
        canActivate: [roleGuard],
        data: { roles: [ROLES[0]]},
        loadChildren: () => import('./usuarios/usuarios.module').then(m => m.UsuariosModule)
      },
      {
        path: 'reportes',
        canActivate: [roleGuard],
        data: { roles: [ROLES[0]] },
        loadChildren: () => import('./reserva/reportes/reportes.module').then(m => m.ReportesModule)
      }
    ]
  },

  {path: '**', redirectTo: 'auth/login'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
