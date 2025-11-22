import { Component, inject } from '@angular/core';
import { ProductServ } from '../product-serv';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-cart',
  imports: [CurrencyPipe],
  templateUrl: './product-cart.html',
  styleUrl: './product-cart.css',
})
export class ProductCart {
  productserv = inject(ProductServ);
  cartProducts = this.productserv.getCartProduct();

  totalMoney = this.productserv.getTotalMoney();
  remove(id: number) {
    this.productserv.remove(id);
    this.cartProducts = this.productserv.getCartProduct();
    this.totalMoney= this.productserv.getTotalMoney();
    // console.log(id);


  }
}
