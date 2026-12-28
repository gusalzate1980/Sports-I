import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'splash', pathMatch: 'full' },
  { path: 'splash', loadComponent: () => import('./pages/splash/splash.page').then(m => m.SplashPage) },
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  {
    path: '',
    loadComponent: () => import('./layout/app-tabs/app-tabs.component').then(m => m.AppTabsComponent),
    children: [
      { path: 'feed', loadComponent: () => import('./pages/feed/feed.page').then(m => m.FeedPage) },
      { path: 'store', loadComponent: () => import('./pages/tab-placeholder/tab-placeholder.page').then(m => m.TabPlaceholderPage), data: { title: 'Store', icon: 'bag-outline' } },
      { path: 'courts', loadComponent: () => import('./pages/tab-placeholder/tab-placeholder.page').then(m => m.TabPlaceholderPage), data: { title: 'Canchas', icon: 'grid-outline' } },
      { path: 'teams', loadComponent: () => import('./pages/tab-placeholder/tab-placeholder.page').then(m => m.TabPlaceholderPage), data: { title: 'Mis Equipos', icon: 'people-outline' } },
      { path: 'profile', loadComponent: () => import('./pages/tab-placeholder/tab-placeholder.page').then(m => m.TabPlaceholderPage), data: { title: 'Perfil', icon: 'person-outline' } },
    ],
  },
  { path: '**', redirectTo: 'splash' },
];
