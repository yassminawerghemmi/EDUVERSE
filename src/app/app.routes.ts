import { Routes } from '@angular/router';
import { adminGuard } from '@core/guards/admin.guard';
import { authGuard } from '@core/guards/auth.guard';
import { guestGuard } from '@core/guards/guest.guard';
import { unsavedChangesGuard } from '@core/guards/unsaved-changes.guard';
import { quizResolver, topicResolver } from '@core/resolvers/quiz.resolver';

/** Toutes les pages sont chargées à la demande (lazy loading) ; /admin charge un fichier de routes enfant. */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'domains' },
  { path: 'login', title: 'Connexion · EduVerse', canActivate: [guestGuard], loadComponent: () => import('@features/auth/components/login/login').then(m => m.Login) },
  { path: 'register', title: 'Inscription · EduVerse', canActivate: [guestGuard], loadComponent: () => import('@features/auth/components/register/register').then(m => m.Register) },
  { path: 'domains', title: 'Domaines · EduVerse', canActivate: [authGuard], loadComponent: () => import('@features/domains/components/domain-list/domain-list').then(m => m.DomainList) },
  { path: 'explore', title: 'Explorer · EduVerse', canActivate: [authGuard], loadComponent: () => import('@features/topics/components/topic-explorer/topic-explorer').then(m => m.TopicExplorer) },
  {
    path: 'quiz/:topicId', title: 'Quiz · EduVerse', canActivate: [authGuard], resolve: { quiz: quizResolver, topic: topicResolver },
    loadComponent: () => import('@features/quiz/components/quiz-page/quiz-page').then(m => m.QuizPage)
  },
  { path: 'favorites', title: 'Favoris · EduVerse', canActivate: [authGuard], loadComponent: () => import('@features/favorites/components/favorites-page/favorites-page').then(m => m.FavoritesPage) },
  { path: 'notes', title: 'Notes · EduVerse', canActivate: [authGuard], canDeactivate: [unsavedChangesGuard], loadComponent: () => import('@features/notes/components/notes-page/notes-page').then(m => m.NotesPage) },
  { path: 'profile', title: 'Profil · EduVerse', canActivate: [authGuard], loadComponent: () => import('@features/users/components/user-details/user-details').then(m => m.UserDetails) },
  { path: 'admin', canActivate: [authGuard, adminGuard], loadChildren: () => import('@features/admin/admin.routes').then(m => m.ADMIN_ROUTES) },
  { path: '**', title: 'Page introuvable', loadComponent: () => import('@features/not-found/components/not-found/not-found').then(m => m.NotFound) }
];
