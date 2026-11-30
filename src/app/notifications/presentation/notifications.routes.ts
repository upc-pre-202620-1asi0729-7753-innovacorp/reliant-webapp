import {Routes} from '@angular/router';

const alertList = () => import('./views/alert-list/alert-list').then(m => m.AlertList);
const baseTitle = 'Reliant';

export const notificationsRoutes: Routes = [
  { path: 'alerts', loadComponent: alertList, title: `${baseTitle} - Alerts` },
  { path: '', redirectTo: 'alerts', pathMatch: 'full' }
];
