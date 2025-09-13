// src/app/pages/tickets/ticket-details.component.ts
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { AddCommentDto } from '../../../CoreApp/models/dto/add-comment.dto';
import { CommentsApiService } from '../../../CoreApp/services/comments-api.service';
import { EmployeeApiService } from '../../../CoreApp/services/employee-api.service';
import { TicketsApiService } from '../../../CoreApp/services/tickets-api.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogResultComponent } from '../../../components/dialog-result-component/dialog-result-component';

@Component({
  selector: 'app-ticket-details',
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.css'],
  standalone: false
})
export class TicketDetailsComponent {
  id: string;
  comments: AddCommentDto[] = [];
  text = '';
  file?: File;
  message = '';
  loading = false;     // 🔹 global loading gate
  error = '';

  constructor(
    private route: ActivatedRoute,
    private commentsApi: CommentsApiService,
    private ticketsApi: TicketsApiService,
    private employeeApi: EmployeeApiService,
    private dialog: MatDialog
  ) {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.loadComments();
  }

  private openDialog(success: boolean, message: string) {
    // Call this ONLY after loading=false
    this.dialog.open(DialogResultComponent, { data: { success, message } });
  }

  loadComments() {
    if (this.loading) return;
    this.loading = true;
    this.error = '';

    this.commentsApi.list(this.id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (res: AddCommentDto[] | ArrayBuffer) => {
          if (res instanceof ArrayBuffer) {
            try {
              const decoded = JSON.parse(new TextDecoder().decode(res));
              this.comments = Array.isArray(decoded) ? decoded : [];
            } catch {
              this.comments = [];
            }
          } else {
            this.comments = res ?? [];
          }
          // No dialog on success here to avoid noise; uncomment if you want it:
          // this.openDialog(true, 'Comments loaded successfully.');
        },
        error: (e) => {
          this.comments = [];
          this.error = e?.error?.message || e?.message || 'Failed to load comments.';
          // loading is already false (finalize). Now open the dialog.
          this.openDialog(false, this.error);
        }
      });
  }

  addComment() {
    if (!this.text.trim() || this.loading) return;

    this.loading = true;
    this.message = '';
    this.error = '';

    let dialogMessage = '💬 Comment added';
    this.commentsApi.add({ ticketId: this.id, commentText: this.text })
      .pipe(finalize(() => {
        this.loading = false;       // hide overlay first
        this.openDialog(true, dialogMessage);
      }))
      .subscribe({
        next: () => {
          this.text = '';
          this.loadComments();      // refresh comments (will show overlay again)
          this.message = dialogMessage;
        },
        error: (e) => {
          this.error = e?.error?.message || e?.message || 'Failed to add comment.';
          dialogMessage = this.error;
          // dialog will open in finalize with success=false? We set true above.
          // To reflect error, open immediately here:
          this.loading = false;
          this.openDialog(false, dialogMessage);
        }
      });
  }

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length) this.file = input.files[0];
  }

  upload() {
    if (!this.file || this.loading) return;

    this.loading = true;
    this.message = '';
    this.error = '';

    let dialogMessage = '📎 Attachment uploaded';
    this.ticketsApi.uploadAttachment(this.id, this.file)
      .pipe(finalize(() => {
        this.loading = false;
        this.openDialog(true, dialogMessage);
      }))
      .subscribe({
        next: () => { this.message = dialogMessage; },
        error: (e) => {
          this.error = e?.error?.message || e?.message || 'Failed to upload attachment.';
          dialogMessage = this.error;
          this.loading = false;
          this.openDialog(false, dialogMessage);
        }
      });
  }

  closeTicket() {
    if (this.loading) return;

    this.loading = true;
    this.message = '';
    this.error = '';

    let dialogMessage = '✅ Ticket closed (employee action)';
    this.employeeApi.closeTicket(this.id)
      .pipe(finalize(() => {
        this.loading = false;
        this.openDialog(true, dialogMessage);
      }))
      .subscribe({
        next: () => { this.message = dialogMessage; },
        error: (e) => {
          this.error = e?.error?.message || e?.message || 'Failed to close ticket.';
          dialogMessage = this.error;
          this.loading = false;
          this.openDialog(false, dialogMessage);
        }
      });
  }
}
