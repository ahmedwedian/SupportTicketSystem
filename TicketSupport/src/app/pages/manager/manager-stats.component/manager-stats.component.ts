// src/app/pages/manager/manager-stats.component.ts
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { ManagerApiService } from '../../../CoreApp/services/manager-api.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogResultComponent } from '../../../components/dialog-result-component/dialog-result-component';

@Component({
  selector: 'app-manager-stats',
  templateUrl: './manager-stats.component.html',
  styleUrls: ['./manager-stats.component.css'],
  standalone: false
})
export class ManagerStatsComponent implements OnInit {
  data: any;
  loading = false;
  error = '';

  constructor(private api: ManagerApiService, private dialog: MatDialog) { }

  ngOnInit() { this.load(); }

  load() {
    if (this.loading) return;
    this.error = '';
    this.loading = true;

    let dialogSuccess: boolean | null = null;
    let dialogMessage = '';

    this.api.stats()
      .pipe(finalize(() => {
        this.loading = false; // hide overlay before opening the dialog
        if (dialogSuccess !== null) {
          this.dialog.open(DialogResultComponent, {
            data: { success: dialogSuccess, message: dialogMessage }
          });
        }
      }))
      .subscribe({
        next: (d: any) => {
          this.data = d;
          dialogSuccess = true;
          dialogMessage = '📊 Statistics loaded successfully.';
        },
        error: (e) => {
          this.error = e?.error?.message || e?.message || 'Failed to load statistics.';
          dialogSuccess = false;
          dialogMessage = this.error;
        }
      });
  }
}

