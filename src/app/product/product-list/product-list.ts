import { Component, inject } from '@angular/core';
import { ProductServ } from '../product-serv';

import { Productcard } from "../../productcard/productcard";
import { AsyncPipe, } from '@angular/common';
import { SearchPipe } from '../../search-pipe';


@Component({
  selector: 'app-product-list',
  imports: [ Productcard,AsyncPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
   productserv=inject(ProductServ);
     isAuth = localStorage.getItem('auth') ? true : false;
   productList=this.productserv.getAllProduct()
  
   

}
