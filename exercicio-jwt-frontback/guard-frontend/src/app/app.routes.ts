import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
    {
        path:'',
        pathMatch: 'full',
        redirectTo: 'publico'
    },
    {
        path: 'publico',
        loadComponent: () => import ('./pages/publico/publico').then(c => c.Publico)
    },
    {
        path: 'login',
        loadComponent: () => import ('./pages/login/login').then(c => c.Login)
    },
    {
        path: 'vendas',
        pathMatch: 'full',
        redirectTo: 'protegida'
    },
    {
        path: 'protegida',
        loadComponent: () => import ('./pages/vendas-list/vendas-list').then(c => c.VendasList),
        canActivate: [authGuard]
    },
    {
        path: 'administrativa',
        loadComponent: () => import ('./pages/admin/admin').then(c => c.AdminPage),
        canActivate: [adminGuard]
    }
];
