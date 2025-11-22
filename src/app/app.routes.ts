import { Routes } from '@angular/router';
import { ProductList } from './product/product-list/product-list';
import { ProductCart } from './product/product-cart/product-cart';

import { FavoriteProduct } from './product/favorite-product/favorite-product';
import { Notfound } from './notfound/notfound';
import { ProductDtl } from './product-dtl/product-dtl';
import { Home } from './home/home';
import { authGuardGuard } from './auth-guard-guard';
import { AddNewUser } from './add-new-user/add-new-user';

export const routes: Routes = [
    {path:'', redirectTo:'products', pathMatch:'full' },
    {path:'home' , component : Home },
    {path:'products' , component : ProductList,canActivate:[authGuardGuard]  },
    {path:'cart' , component : ProductCart },
    {path:'favorite' , component : FavoriteProduct },
    {path:'proudctdtl/:id' , component : ProductDtl },
    {path:'adduser' , component : AddNewUser },

    {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then(m => m.LoginComponent),
  },
    {path:'**' , component:Notfound }


];
