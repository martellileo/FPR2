import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserRole } from '../../model/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private formBuilder = inject(NonNullableFormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  
  protected error = signal<string | null>(null);

  protected form = this.formBuilder.group({
    login: ['leo@g.com', [Validators.required, Validators.email]],
    password: ['123', Validators.required],
  });

  protected async login() {
    const user = {
      login: this.form.controls.login.value,
      password: this.form.controls.password.value,
    };

    try {
      const session = await this.userService.login(user);
      const destination = session.role === UserRole.ADMIN ? '/administrativa' : '/protegida';
      await this.router.navigate([destination]);
    } catch (e: any) {
      this.error.set(e?.error?.message ?? 'Falha ao realizar login');
    }
  }
}
