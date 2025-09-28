import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'tree-root', pathMatch: 'full' },
  {
    path: 'tree-root',
    loadComponent: () => import('./tree-parent/tree-parent').then((c) => c.TreeParent),
  },
];
