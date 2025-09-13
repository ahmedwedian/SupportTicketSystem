// src/app/pages/register/register.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { AuthApiService } from '../../CoreApp/services/auth-api.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogResultComponent } from '../../components/dialog-result-component/dialog-result-component';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  standalone: false
})
export class RegisterComponent {
  form!: FormGroup;
  loading = false;
  ok = false;
  error: string = '';

  // أسماء الـ Enum المستخدمين في الباك إند
  userTypes = [
    { label: 'ExternalClient', value: 0 },
    { label: 'SupportEmployee', value: 1 },
    { label: 'SupportManager', value: 2 }
  ];

  constructor(
    private fb: FormBuilder,
    private api: AuthApiService,
    private dialog: MatDialog
  ) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      mobileNumber: [''],
      address: [''],
      dateOfBirth: [null],
      userType: [0], // default value
    });
  }

  submit() {
    if (this.form.invalid || this.loading) return;

    this.ok = false;
    this.error = '';
    this.loading = true;

    let dialogSuccess: boolean | null = null;
    let dialogMessage = '';

    // إرسال البيانات إلى API
    const payload = { ...this.form.value }; // تأكد أن userType هو string
    this.api.register(payload)
      .pipe(
        finalize(() => {
          this.loading = false;
          if (dialogSuccess !== null) {
            this.dialog.open(DialogResultComponent, {
              data: { success: dialogSuccess, message: dialogMessage }
            });
          }
        })
      )
      .subscribe({
        next: (res: any) => {
          dialogSuccess = true;
          dialogMessage = res?.message || '✅ Registration successful! You can now log in.';
          this.ok = true;
          this.form.reset({ userType: 'ExternalClient' }); // reset مع default
        },
        error: (err) => {
          dialogSuccess = false;
          dialogMessage = err?.error?.message || err?.message || 'Registration failed.';
          this.error = dialogMessage;
        }
      });
  }
}
