import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { User } from '../../../core/services/user/user';
import { CreateUserRequest } from '../../../core/models/user';
import { SweetAlert } from '../../../shared/services/sweet-alert';
import { CommonModule } from '@angular/common';
import { FormInput } from '../../../shared/ui/form-input/form-input';

@Component({
  selector: 'app-register',
  imports: [
    RouterModule,
    CommonModule,
    FormInput,
    ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  fb = inject(FormBuilder);
  userService = inject(User);
  router = inject(Router);
  swal = inject(SweetAlert);

  registerForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]],
    confirmPassword: ['', Validators.required],
  },
  { validators: this.passwordMatchValidator });
  
  passwordMatchValidator(group: any) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit(): void {
    if (this.registerForm.errors?.['passwordMismatch']) {
      this.swal.error('Passwords do not match');
      return;
    }

    if (this.registerForm.valid) {
      const request: CreateUserRequest = {
        username: this.registerForm.value.username!,
        email: this.registerForm.value.email!,
        password: this.registerForm.value.password!,
      };

      this.userService.register(request).subscribe({
        next: () => {
          this.swal.success('Registration successful');
          this.router.navigate(['']);
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
