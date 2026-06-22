import { Routes } from '@angular/router';
import { AutorizacaoGuard } from './guards/autorizacao-guard';

export const routes: Routes = [
    {
        path:'',
        pathMatch: 'full',
        redirectTo: 'login'
    },
    {
        path: 'login',
        loadComponent: () => import ('./pages/login/login').then(c => c.Login)
    },
    {
        path: 'vendas',
        loadComponent: () => import ('./pages/vendas-list/vendas-list').then(c => c.VendasList),
        canActivate: [AutorizacaoGuard]
    }
];
