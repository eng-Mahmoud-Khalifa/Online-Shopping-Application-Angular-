import { Component, inject } from '@angular/core';
import { ProductServ } from '../../product/product-serv';
import {  Router, RouterModule } from '@angular/router';

@Component({
  standalone:true,
  selector: 'app-nav',
  imports: [RouterModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  router = inject(Router);
  isAuth :any = localStorage.getItem('auth');
productserv=inject(ProductServ);
  cartProducts=this.productserv. getCartProduct();
  favProducts=this.productserv. getFavProduct();
 logout() {
  localStorage.setItem('auth', 'false');
  this.isAuth=false;
   this.router.navigate(['/login']);

}
}
