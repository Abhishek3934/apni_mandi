// import { LoginComponent } from './login/login.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfileComponent } from './components/profile/profile.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { SignupComponent } from './components/signup/signup.component';
import { LoginPageComponent } from './components/login-page/login-page.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductsComponent } from './components/products/products.component';
import { SettingsComponent } from './settings/settings.component';
import { SupportComponent } from './support/support.component';
import { MessagesComponent } from './components/messages/messages.component';

const routes: Routes = [
  { path: '', redirectTo: 'login-page', pathMatch: 'full' },
  { path: 'profile', component: ProfileComponent },
  { path: 'product-form', component: ProductFormComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'login-page', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'product', component: ProductsComponent },
  { path: 'settings', component: SettingsComponent },
  { path: 'support', component: SupportComponent },
  { path: 'messages', component: MessagesComponent }





];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
