import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { VendasTable } from '../../components/vendas-table/vendas-table';
import { Venda } from '../../model/venda.model';
import { UserService } from '../../services/user.service';
import { VendasService } from '../../services/vendas.service';

@Component({
  selector: 'app-vendas-list',
  imports: [VendasTable, RouterLink],
  templateUrl: './vendas-list.html',
  styleUrl: './vendas-list.scss',
})
export class VendasList {

  private vendasService = inject(VendasService);
  private userService = inject(UserService);
  private router = inject(Router);

  protected vendas = signal<Venda[]>([]);
  protected session = signal(this.userService.getSession());

  constructor() {
    this.vendasService.obterTodas().pipe(take(1)).subscribe({
      next: (vendas) => {
        console.log(vendas);
        this.vendas.set(vendas);
      }
    })
  }

  protected exibir(venda: Venda) {
    console.log('método do componente pai...', venda);
  }

  protected sair() {
    this.userService.logout();
    this.router.navigate(['/login']);
  }

}
