import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CreateTicketDto } from '../models/dto/create-ticket.dto';
import { TicketFilterDto } from '../models/dto/ticket-filter.dto';

@Injectable({ providedIn: 'root' })
export class TicketsApiService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  create(payload: CreateTicketDto): Observable<any> {
    return this.http.post<any>(`${this.base}/${environment.endpoints.tickets.create}`, payload);
  }

  filter(payload: TicketFilterDto, token?: string): Observable<any[]> {
    let headers = new HttpHeaders();
    if (token) headers = headers.set('Authorization', `Bearer ${token}`);
    return this.http.post<any[]>(`${this.base}/${environment.endpoints.tickets.filter}`, payload, { headers });
  }

  uploadAttachment(ticketId: string, file: File, token?: string): Observable<any> {
    const form = new FormData();
    form.append('file', file);
    let headers = new HttpHeaders();
    if (token) headers = headers.set('Authorization', `Bearer ${token}`);
    return this.http.post<any>(`${this.base}/${environment.endpoints.tickets.uploadAttachment(ticketId)}`, form, { headers });
  }
}
