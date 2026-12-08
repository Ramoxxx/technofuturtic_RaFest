import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'lineup',
        pathMatch: 'full',
    },
    {
        path: 'lineup',
        loadComponent: () => import('./pages/bands.page/bands.page').then((m) => m.BandsPage),
    },
    {
        path: 'band',
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./pages/bands.page/bands.page').then((m) => m.BandsPage),
            },
            {
                path: ':id',
                loadComponent: () => import('./pages/band.page/band.page').then((m) => m.BandPage),
            }
        ],
    },
];
