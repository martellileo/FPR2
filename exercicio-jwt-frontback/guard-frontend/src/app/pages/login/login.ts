import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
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
  
  protected error = signal(null);

  protected form = this.formBuilder.group({
    login: ['leo@mail.com', [Validators.required, Validators.email]],
    password: ['123', Validators.required],
  });

  protected async login() {
    const user = {
      login: this.form.controls.login.value,
      password: this.form.controls.password.value,
    };

    try {
      await this.userService.login(user);
      this.router.navigate(['/vendas'])
    } catch (e: any) {
      this.error.set(e.error)
    }
  }
}
