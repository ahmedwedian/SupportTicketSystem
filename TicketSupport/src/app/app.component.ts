import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AssignTicketComponent } from './pages/manager/assign-ticket.component/assign-ticket.component';
import { ManagerStatsComponent } from './pages/manager/manager-stats.component/manager-stats.component';
import { RegisterComponent } from './pages/register/register.component';
import { TicketDetailsComponent } from './pages/tickets/ticket-details.component/ticket-details.component';
import { TicketFormComponent } from './pages/tickets/ticket-form.component/ticket-form.component';
import { TicketsListComponent } from './pages/tickets/tickets-list.component/tickets-list.component';
import { AuthServices } from './CoreApp/auth/auth.services';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false // ← add this line
})
export class AppComponent {
  isAuthenticated: boolean = false;
  authService: AuthServices;
  constructor(
    private auth: AuthServices
  ) {
    this.authService = auth;
    this.isAuthenticated = auth.isAuthenticated();
  }

  logout(param : any) {
    this.authService.logout();
  }
}
