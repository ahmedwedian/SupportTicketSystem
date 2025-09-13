// src/app/pages/manager/assign-ticket.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { ManagerApiService } from '../../../CoreApp/services/manager-api.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogResultComponent } from '../../../components/dialog-result-component/dialog-result-component';

@Component({
  selector: 'app-assign-ticket',
  templateUrl: './assign-ticket.component.html',
  styleUrls: ['./assign-ticket.component.css'],
  standalone: false
})
export class AssignTicketComponent {
  msg = '';
  err = '';
  loading = false;
  form!: FormGroup;

  constructor(private fb: FormBuilder, private api: ManagerApiService, private dialog: MatDialog) {
    this.form = this.fb.group({
      ticketId: ['', Validators.required],
      employeeId: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid || this.loading) return;

    this.msg = '';
    this.err = '';
    this.loading = true;

    // Collect dialog data; open AFTER loading=false so overlay doesn’t hide the dialog
    let dialogSuccess: boolean | null = null;
    let dialogMessage = '';

    this.api.assignTicket(this.form.value)
      .pipe(finalize(() => {
        this.loading = false;
        if (dialogSuccess !== null) {
          this.dialog.open(DialogResultComponent, {
            data: { success: dialogSuccess, message: dialogMessage }
          });
        }
      }))
      .subscribe({
        next: () => {
          dialogSuccess = true;
          dialogMessage = '✅ Ticket assigned successfully.';
          this.msg = '✅ Assigned';
          this.form.markAsPristine();
        },
        error: (e) => {
          dialogSuccess = false;
          dialogMessage = e?.error?.message || e?.message || 'Assign failed.';
          this.err = dialogMessage;
        }
      });
  }
}
