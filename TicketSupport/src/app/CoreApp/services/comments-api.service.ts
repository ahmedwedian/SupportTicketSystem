// src/app/core/services/comments-api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { AddCommentDto } from '../models/dto/add-comment.dto';

@Injectable({ providedIn: 'root' })
export class CommentsApiService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  add(payload: AddCommentDto): Observable<any> {
    const url = `${this.base}/${environment.endpoints.comment.add}`;
    return this.http.post<any>(url, payload);
  }

  list(ticketId: string): Observable<any[]> {
    const url = `${this.base}/${environment.endpoints.comment.getByTicketId(ticketId)}`;
    return this.http.get<any[]>(url);
  }
}

