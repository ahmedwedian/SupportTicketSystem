// src/app/pages/login/login.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { AuthServices } from '../../CoreApp/auth/auth.services';
import { AuthApiService } from '../../CoreApp/services/auth-api.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogResultComponent } from '../../components/dialog-result-component/dialog-result-component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent {
  error = '';
  loading = false;
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private api: AuthApiService,
    private auth: AuthServices,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  submit() {
    if (this.form.invalid || this.loading) return;

    this.error = '';
    this.loading = true;

    // Collect dialog data, open AFTER loading=false
    let dialogSuccess: boolean | null = null;
    let dialogMessage = '';
    let navigateAfterClose = false;

    this.api.login(this.form.value)
      .pipe(
        finalize(() => {
          this.loading = false; // hide overlay first so dialog is visible
        })
      )
      .subscribe({
        next: (res: any) => {
          const token = res?.token || res; // handle raw token or object
          const userType = res?.userType;
          if (typeof token === 'string') {
            this.auth.setSession(token, userType);
            this.router.navigate(['/tickets'], { replaceUrl: true }).then(() => {
              // give the router a tick; then reload
              setTimeout(() => window.location.reload(), 0);
            });
          } else {
            dialogSuccess = false;
            dialogMessage = 'Unexpected login response.';
            this.error = dialogMessage;
          }
        },
        error: (e) => {
          dialogSuccess = false;
          dialogMessage = e?.error?.message || e?.message || 'Login failed.';
          this.error = dialogMessage;
        }
      });
  }
}
