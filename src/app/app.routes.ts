import {Routes} from '@angular/router';
import {authGuard} from "./guards/auth.guard";
import {roleGuard} from "./guards/role.guard";

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: '/login'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(x => x.Login)
    },
    {
        path: '',
        loadComponent: () =>
            import('./components/layout/layout').then(m => m.Layout),
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: '/dashboard'
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard),
                canActivate: [authGuard]
            },
            {
                path: 'stock',
                loadComponent: () => import('./pages/stock/stock').then(m => m.Stock),
                canActivate: [authGuard]
            },
            {
                path: 'supplier',
                loadComponent: () => import('./pages/supplier/supplier').then(m => m.Supplier),
                canActivate: [authGuard]
            },
            {
                path: 'deliverer',
                loadComponent: () => import('./pages/deliverer/deliverer').then(m => m.Deliverer),
                canActivate: [authGuard]
            },
            {
                path: 'quotation',
                loadComponent: () => import('./pages/quotation/quotation').then(m => m.Quotation),
                canActivate: [authGuard]
            },
            {
                path: 'purchase-order',
                loadComponent: () => import('./pages/purchase-order/purchase-order').then(m => m.PurchaseOrder),
                canActivate: [authGuard]
            },
            {
                path: 'delivery-note',
                loadComponent: () => import('./pages/delivery-note/delivery-note').then(m => m.DeliveryNote),
                canActivate: [authGuard]
            },
            {
                path: 'user',
                loadComponent: () => import('./pages/user/user').then(m => m.User),
                canActivate: [authGuard, roleGuard],
                data: {roles: ['Admin']},
            },
            {
                path: '**',
                redirectTo: 'dashboard'
            }
        ]
    }
];
