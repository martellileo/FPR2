import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserRole } from '../../model/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-topbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar {
  private userService = inject(UserService);

  protected session() {
    return this.userService.getSession();
  }

  protected isAdmin() {
    return this.userService.hasRole(UserRole.ADMIN);
  }

  protected sair() {
    this.userService.logout();
  }
}