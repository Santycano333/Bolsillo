import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  showPassword: boolean = false;
  inactivityMessage: boolean = false; // 👈 mensaje de inactividad

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/^(?!.*\d{2})(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).+$/)
        ]
      ]
    });
  }

  ngOnInit(): void {
    const reason = localStorage.getItem('logoutReason');
    if (reason === 'inactivity') {
      this.inactivityMessage = true;
      localStorage.removeItem('logoutReason'); // limpiar
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      // Aquí puedes validar contra tu API o datos
      localStorage.setItem('authToken', 'token_demo');
      this.router.navigate(['/dashboard']);
    } else {
      alert('Por favor corrige los errores en el formulario.');
    }
  }
}
