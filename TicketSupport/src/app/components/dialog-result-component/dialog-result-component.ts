// src/app/components/dialog-result-component/dialog-result-component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-result',
  standalone: false,
  template: `
    <h2>{{ data.success ? 'Success' : 'Error' }}</h2>
    <p>{{ data.message }}</p>
    <button mat-button mat-dialog-close>Close</button>
  `
})
export class DialogResultComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { success: boolean; message: string }) { }
}
