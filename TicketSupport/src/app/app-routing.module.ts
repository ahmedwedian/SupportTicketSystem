import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AssignTicketComponent } from './pages/manager/assign-ticket.component/assign-ticket.component';
import { ManagerStatsComponent } from './pages/manager/manager-stats.component/manager-stats.component';
import { TicketDetailsComponent } from './pages/tickets/ticket-details.component/ticket-details.component';
import { TicketFormComponent } from './pages/tickets/ticket-form.component/ticket-form.component';
import { TicketsListComponent } from './pages/tickets/tickets-list.component/tickets-list.component';


const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: '', redirectTo: 'tickets', pathMatch: 'full' },
  { path: 'tickets', component: TicketsListComponent },
  { path: 'tickets/new', component: TicketFormComponent },
  { path: 'tickets/:id', component: TicketDetailsComponent },

  { path: 'manager/assign', component: AssignTicketComponent },
  { path: 'manager/stats', component: ManagerStatsComponent },

  { path: '', redirectTo: 'tickets' ,pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
