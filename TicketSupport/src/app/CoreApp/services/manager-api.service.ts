import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { AssignTicketDto } from '../models/dto/assign-ticket.dto';

@Injectable({ providedIn: 'root' })
export class ManagerApiService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  assignTicket(payload: AssignTicketDto): Observable<any> {
    const url = `${this.base}/${environment.endpoints.manager.assignTicket}`;
    return this.http.post<any>(url, payload);
  }

  stats(): Observable<any> {
    const url = `${this.base}/${environment.endpoints.manager.statistics}`;
    return this.http.get<any>(url);
  }
}
