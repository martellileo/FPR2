import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { UserService } from '../../services/user.service';
import { VendasService } from '../../services/vendas.service';

@Component({
  selector: 'app-admin-page',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class AdminPage {
  private vendasService = inject(VendasService);
  private userService = inject(UserService);

  protected session = signal(this.userService.getSession());
  protected feedback = signal<string | null>(null);

  protected async adicionarVenda() {
    this.feedback.set(null);

    try {
      const resposta = await firstValueFrom(this.vendasService.adicionar());
      this.feedback.set(resposta ?? 'Venda adicionada com sucesso.');
    } catch {
      this.feedback.set('Falha ao adicionar venda.');
    }
  }
}