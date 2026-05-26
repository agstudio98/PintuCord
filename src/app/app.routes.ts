import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CatalogComponent } from './pages/catalog/Catalog';
import { SupportComponent } from './pages/support/Support';
import { UserComponent } from './pages/user/User';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalog', component: CatalogComponent },
  { path: 'support', component: SupportComponent },
  { path: 'user', component: UserComponent },
  { path: '**', redirectTo: '' }
];
