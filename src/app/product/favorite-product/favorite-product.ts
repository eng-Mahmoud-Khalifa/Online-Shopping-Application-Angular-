import { Component, inject } from '@angular/core';
import { ProductServ } from '../product-serv';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-favorite-product',
  imports: [CurrencyPipe],
  templateUrl: './favorite-product.html',
  styleUrl: './favorite-product.css',
})
export class FavoriteProduct {
 productserv=inject(ProductServ);
  favorites =this.productserv.getFavProduct();
  remove(id:number){
    this.productserv.removeFromFavorite(id);
    this.favorites =this.productserv.getFavProduct();

  }

}
