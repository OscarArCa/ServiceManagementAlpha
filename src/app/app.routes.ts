import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page')
        .then(m => m.LoginPage)
  },
  {
    path: 'admin',
    component: MainLayoutComponent,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home-admin/home-admin.page')
            .then(m => m.HomeAdminPage)
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./pages/services-admin/services-admin.page')
            .then( m => m.ServicesAdminPage)
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/users-admin/users-admin.page')
            .then( m => m.UsersAdminPage)
      },
      {
        path: 'history',
        loadComponent: () =>
          import('./pages/history-admin/history-admin.page')
            .then( m => m.HistoryAdminPage)
      },

      {
        path: 'reports',
        loadComponent: () =>
          import('./pages/reports-admin/reports-admin.page')
            .then( m => m.ReportsAdminPage)
      },
      {
        path: 'detail-service/:id',
        loadComponent: () =>
          import('./pages/detail-service-admin/detail-service-admin.page')
            .then( m => m.DetailServiceAdminPage)
      },
      {
        path: 'chat/:id/:fId',
        loadComponent: () =>
          import('./pages/chat-admin/chat-admin.page')
            .then( m => m.ChatAdminPage)
      },
      {
        path: 'user-details/:id/:fId',
        loadComponent: () =>
          import('./pages/user-details-admin/user-details-admin.page')
            .then( m => m.UserDetailsAdminPage)
      },
      {
        path: 'recibo/:id',
        loadComponent: () =>
          import('./pages/recibo-admin/recibo-admin.page')
            .then( m => m.ReciboAdminPage)
      },
      {
        path: 'report-details/:id',
        loadComponent: () =>
          import('./pages/report-details-admin/report-details-admin.page')
            .then( m => m.ReportDetailsAdminPage)
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.page').then( m => m.ProfilePage)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },


  {
    path: 'user',
    component: MainLayoutComponent,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home/home.page')
            .then( m => m.HomePage)
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./pages/services/services.page')
            .then( m => m.ServicesPage)
      },
      {
        path: 'friends',
        loadComponent: () =>
          import('./pages/friends/friends.page')
            .then( m => m.FriendsPage)
      },
      {
        path: 'history',
        loadComponent: () =>
          import('./pages/history/history.page')
            .then( m => m.HistoryPage)
      },
      {
        path: 'afiliate',
        loadComponent: () =>
          import('./pages/afiliate/afiliate.page')
            .then( m => m.AfiliatePage)
      },
      {
        path: 'service-details/:id',
        loadComponent: () =>
          import('./pages/service-details/service-details.page')
            .then( m => m.ServiceDetailsPage)
      },
      {
        path: 'chat/:id/:fId',
        loadComponent: () =>
          import('./pages/chat/chat.page')
            .then( m => m.ChatPage)
      },
      {
        path: 'recibo/:id',
        loadComponent: () =>
          import('./pages/recibo/recibo.page')
            .then( m => m.ReciboPage)
      },
      {
        path: 'friend-details/:id/:fId',
        loadComponent: () =>
          import('./pages/friend-details/friend-details.page')
            .then( m => m.FriendDetailsPage)
      },
      {
        path: 'add-service',
        loadComponent: () =>
          import('./pages/add-service/add-service.page')
            .then( m => m.AddServicePage)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page')
        .then( m => m.RegisterPage)
  }
];
