import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { ClientListComponent } from './pages/clients/client-list/client-list.component';
import { ClientFormComponent } from './pages/clients/client-form/client-form.component';
import { ClientDetailComponent } from './pages/clients/client-detail/client-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'clientes', component: ClientListComponent },
  { path: 'clientes/novo', component: ClientFormComponent },
  { path: 'clientes/:id', component: ClientDetailComponent },
  { path: 'clientes/:id/editar', component: ClientFormComponent },
];