import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { HttpClientModule } from '@angular/common/http';

import { MainLayout } from './layouts/main-layout/main-layout';

import { Home } from './features/home/home';
import { Profile } from './features/user/profile/profile';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Browse } from './features/reports/browse/browse';
import { ReportDetails } from './features/reports/report-details/report-details';
import { Submit } from './features/reports/submit/submit';
import { Settings } from './features/user/settings/settings';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'browse', component: Browse },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'report/:id', component: ReportDetails },
  { path: 'submit', component: Submit, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'settings', component: Settings, canActivate: [authGuard] },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule, HttpClientModule],
  exports: [RouterModule]
})
export class AppRoutingModule {}