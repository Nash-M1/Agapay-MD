import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginForm: FormGroup;
  submitted = false;
  loginError = false;

  // Demo credentials
  adminUser = 'agapay_admin';
  adminPass = 'agapay2026';

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.loginError = false;

    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      if (username === this.adminUser && password === this.adminPass) {
        localStorage.setItem('agapay_admin', 'true');
        this.router.navigate(['/admin']);
      } else {
        this.loginError = true;
      }
    }
  }
}