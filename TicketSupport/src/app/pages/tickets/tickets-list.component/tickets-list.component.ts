// src/app/pages/tickets/tickets-list.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TicketsApiService } from '../../../CoreApp/services/tickets-api.service';
import { TicketStatus } from '../../../CoreApp/models/enums/ticket-status.enum';

@Component({
  selector: 'app-tickets-list',
  templateUrl: './tickets-list.component.html',
  styleUrls: ['./tickets-list.component.css'],
  standalone: false // ← add this line
})
export class TicketsListComponent implements OnInit {
  TicketStatus = TicketStatus;
  results: any[] = [];
  loading = false; error = '';
  filterForm!: FormGroup;

  constructor(private fb: FormBuilder, private api: TicketsApiService) {
    this.filterForm = this.fb.group({
      status: [null],
      assignedEmployeeId: [null],
      clientId: [null],
      fromDate: [null],
      toDate: [null]
    });
  }

  ngOnInit() { this.search(); }

  search() {
    this.loading = true;
    const v = { ...this.filterForm.value };
    // Convert dates to ISO if present
    if (v.fromDate) v.fromDate = new Date(v.fromDate as string).toISOString();
    if (v.toDate) v.toDate = new Date(v.toDate as string).toISOString();

    this.api.filter(v as any).subscribe({
      next: (list) => this.results = Array.isArray(list) ? list : [list],
      error: (e) => this.error = e?.error?.message || 'Failed to load tickets',
      complete: () => this.loading = false
    });
  }

  statusLabel(s: number | null | undefined): string {
    const map: Record<number, string> = { 0: 'New', 1: 'In Progress', 2: 'Resolved', 3: 'Closed' };
    return map[s ?? -1] ?? 'Unknown';
  }
  statusClass(s: number | null | undefined): string {
    const key = this.statusLabel(s).replace(/\s+/g, '').toLowerCase(); // new|inprogress|resolved|closed
    return 'status-' + key;
  }

}
