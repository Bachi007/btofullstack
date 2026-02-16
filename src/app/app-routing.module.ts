import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { UserdashboardComponent } from './components/userdashboard/userdashboard.component';
import { AdmindashboardComponent } from './components/admindashboard/admindashboard.component';
import { AdminViewproductsComponent } from './components/admin-viewproducts/admin-viewproducts.component';
import { AdminAddproductsComponent } from './components/admin-addproducts/admin-addproducts.component';
import { AdminManageproductsComponent } from './components/admin-manageproducts/admin-manageproducts.component';

const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'user',component:UserdashboardComponent},
  {path:'admin',component:AdmindashboardComponent,
    children:[
      {path:'view',component:AdminViewproductsComponent},
      {path:'add',component:AdminAddproductsComponent},
      {path:'manage',component:AdminManageproductsComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
