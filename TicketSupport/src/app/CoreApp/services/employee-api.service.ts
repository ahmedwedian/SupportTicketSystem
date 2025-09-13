import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmployeeApiService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  closeTicket(ticketId: string): Observable<any> {
    // Create the full URL
    const url = `${this.base}/${environment.endpoints.employee.closeTicket}`;

    // Send ticketId in the body (or as query params if your backend expects it)
    return this.http.post<any>(url, { ticketId });
  }
}
