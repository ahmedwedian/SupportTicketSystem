import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';

// Root component (file MUST be app.component.ts)
import { AppComponent } from './app.component';

// Pages (ensure these paths match your final folder layout)
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AuthInterceptor } from './CoreApp/interceptors/auth.interceptor';
import { AssignTicketComponent } from './pages/manager/assign-ticket.component/assign-ticket.component';
import { ManagerStatsComponent } from './pages/manager/manager-stats.component/manager-stats.component';
import { TicketDetailsComponent } from './pages/tickets/ticket-details.component/ticket-details.component';
import { TicketFormComponent } from './pages/tickets/ticket-form.component/ticket-form.component';
import { TicketsListComponent } from './pages/tickets/tickets-list.component/tickets-list.component';
import { DialogResultComponent } from './components/dialog-result-component/dialog-result-component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    TicketsListComponent,
    TicketFormComponent,
    TicketDetailsComponent,
    AssignTicketComponent,
    ManagerStatsComponent,
    DialogResultComponent
  ],
  imports: [
    BrowserModule,        // provides CommonModule → *ngIf, *ngFor, JsonPipe
    HttpClientModule,
    FormsModule,          // [(ngModel)], [ngValue]
    ReactiveFormsModule,  // [formGroup], formControlName
    AppRoutingModule,
    MatDialogModule,
    MatButtonModule,     // if you use <button mat-button> in dialog
    MatIconModule,       // if you show <mat-icon> in dialog
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
