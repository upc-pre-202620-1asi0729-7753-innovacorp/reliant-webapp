import {Routes} from '@angular/router';
import {supplierGuard} from '../../iam/infrastructure/iam.guard';

const customerList = () => import('./views/customer-list/customer-list').then(m => m.CustomerList);
const customerForm = () => import('./views/customer-form/customer-form').then(m => m.CustomerForm);
const componentList = () => import('./views/component-list/component-list').then(m => m.ComponentList);
const componentForm = () => import('./views/component-form/component-form').then(m => m.ComponentForm);
const componentDetail = () => import('./views/component-detail/component-detail').then(m => m.ComponentDetail);
const recuperationList = () => import('./views/recuperation-list/recuperation-list').then(m => m.RecuperationList);
const recuperationForm = () => import('./views/recuperation-form/recuperation-form').then(m => m.RecuperationForm);
const pcrCompliance = () => import('./views/pcr-compliance/pcr-compliance').then(m => m.PcrCompliance);

const baseTitle = 'Reliant';

/** Customers and recuperations belong to the supplier; components, their history and PCR compliance are also visible to asset owners (US39, US41, US42). */
export const traceabilityRoutes: Routes = [
  { path: 'customers',              loadComponent: customerList,     canActivate: [supplierGuard] },
  { path: 'customers/new',          loadComponent: customerForm,     title: `${baseTitle} - New Customer`,    canActivate: [supplierGuard] },
  { path: 'customers/:id/edit',     loadComponent: customerForm,     title: `${baseTitle} - Edit Customer`,   canActivate: [supplierGuard] },
  { path: 'components',             loadComponent: componentList,    title: `${baseTitle} - Components` },
  { path: 'components/new',         loadComponent: componentForm,    title: `${baseTitle} - New Component`,   canActivate: [supplierGuard] },
  { path: 'components/:id',         loadComponent: componentDetail,  title: `${baseTitle} - Component` },
  { path: 'pcr-compliance',         loadComponent: pcrCompliance,    title: `${baseTitle} - PCR Compliance` },
  { path: 'recuperations',          loadComponent: recuperationList, title: `${baseTitle} - Recuperations`,   canActivate: [supplierGuard] },
  { path: 'recuperations/new',      loadComponent: recuperationForm, title: `${baseTitle} - New Recuperation`, canActivate: [supplierGuard] },
];
