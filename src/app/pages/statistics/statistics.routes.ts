import { Routes } from "@angular/router";

export const statisticsRoutes: Routes = [
    {path: '', loadComponent: () => import('./statistics.component').then(m=> m.Statistics)
    }
];