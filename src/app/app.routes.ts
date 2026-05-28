import {Routes} from '@angular/router';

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
                loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard)
            },
            {
                path: 'stock',
                loadComponent: () => import('./pages/stock/stock').then(m => m.Stock)
            },
            {
                path: 'supplier',
                loadComponent: () => import('./pages/supplier/supplier').then(m => m.Supplier)
            },
            {
                path: 'deliverer',
                loadComponent: () => import('./pages/deliverer/deliverer').then(m => m.Deliverer)
            },
            {
                path: 'quotation',
                loadComponent: () => import('./pages/quotation/quotation').then(m => m.Quotation)
            },
            {
                path: 'purchase-order',
                loadComponent: () => import('./pages/purchase-order/purchase-order').then(m => m.PurchaseOrder)
            },
            {
                path: 'delivery-note',
                loadComponent: () => import('./pages/delivery-note/delivery-note').then(m => m.DeliveryNote)
            },
            {
                path: 'user',
                loadComponent: () => import('./pages/user/user').then(m => m.User)
            },
            {
                path: '**',
                redirectTo: 'dashboard'
            }
        ]
    }
];
