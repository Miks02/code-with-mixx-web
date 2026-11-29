import { Routes } from '@angular/router';
import { pageTitle } from '@core/utilities/page-title';

export const ASSIGNMENTS_ADMIN_ROUTES: Routes = [
  {
    title: pageTitle('Zadaci'),
    path: '',
    data: { preloading: 'admin' },
    loadComponent: () =>
      import('@features/assignments/admin/pages/admin-assignments-page/admin-assignments-page').then(
        (c) => c.AdminAssignmentsPage,
      ),
  },
];
