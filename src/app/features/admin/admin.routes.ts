import { Routes } from '@angular/router';
import { UserDetails } from '@features/users/components/user-details/user-details';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { AdminShell } from './components/admin-shell/admin-shell';
import { AdminTopics } from './components/admin-topics/admin-topics';
import { AdminUsers } from './components/admin-users/admin-users';

/** Routes enfants chargées en lazy loading : loadChildren → import('./features/admin/admin.routes'). */
export const ADMIN_ROUTES: Routes = [
  {
    path: '', component: AdminShell, children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: AdminDashboard, title: 'Admin · Tableau de bord' },
      { path: 'topics', component: AdminTopics, title: 'Admin · Sujets' },
      { path: 'users', component: AdminUsers, title: 'Admin · Utilisateurs' },
      { path: 'users/:id', component: UserDetails, title: 'Admin · Profil' }
    ]
  }
];
