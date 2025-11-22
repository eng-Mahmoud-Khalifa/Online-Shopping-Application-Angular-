import { Component, inject, input } from '@angular/core';
import { Shadow } from '../shadow';
import { RouterLink } from '@angular/router';
import { ProductServ } from '../product/product-serv';
import { Product } from '../product.module';
import { CurrencyPipe } from '@angular/common';
import { CustompipPipe } from '../custompip-pipe';

@Component({
  selector: 'app-productcard',
  imports: [Shadow, RouterLink,CurrencyPipe,CustompipPipe ],
  templateUrl: './productcard.html',
  styleUrl: './productcard.css',
})
export class Productcard {
  isShowMore=false;
hoveredIndex: number | null = null;
product=input.required<Product>();
   productserv=inject(ProductServ);
   addToCart(product: Product) {

     alert(this.productserv.addToCart(product));
}

addToFavorite(product: Product) {
  this.productserv.addToFavorite(product);
}
 onMouseEnter(index: number) {
    this.hoveredIndex = index;
  }

  onMouseLeave() {
    this.hoveredIndex = null;
  }

  
}
