// src/app/pages/tickets/ticket-form.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketsApiService } from '../../../CoreApp/services/tickets-api.service';

@Component({
  selector: 'app-ticket-form',
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css'],
  standalone: false // ← add this line
})
export class TicketFormComponent {
  error = ''; ok = false;
  form!: FormGroup;



  constructor(private fb: FormBuilder, private api: TicketsApiService, private router: Router) {
    this.form = this.fb.group({
      itemName: ['', Validators.required],
      trroubleDescription: ['', Validators.required], // spelled as in API
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.api.create(this.form.value).subscribe({
      next: () => { this.ok = true; this.router.navigate(['/tickets']); },
      error: (e) => this.error = e?.error?.message || 'Create failed'
    });
  }
}
