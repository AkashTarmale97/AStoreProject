import { Routes } from '@angular/router';
import { LoginComponent } from './Component/login/login.component';
import { RegisterComponent } from './Component/register/register.component';
import { HomeComponent } from './Component/home/home.component';
import { PageNotFoundComponent } from './Component/page-not-found/page-not-found.component';

export const routes: Routes = [
    {
        path:'home', 
        component:HomeComponent
    },
    {
        path:'', 
        redirectTo:'/home',
        pathMatch:'full'},
    {
        path:'login',
        component:LoginComponent
    },
    {
        path:'register',
        component:RegisterComponent
    },
    {
        path:'**',
        component:PageNotFoundComponent
    }
];
