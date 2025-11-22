import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductServ } from '../product/product-serv';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-product-dtl',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-dtl.html',
  styleUrls: ['./product-dtl.css'],
})
export class ProductDtl {
  private activrot = inject(ActivatedRoute);
  private productserv = inject(ProductServ);

  productId = 0;
  product!: any ;

  constructor() {
    this.activrot.params
      .pipe(
        switchMap(params => {
          this.productId = +params['id'];
          return this.productserv.getProductbyid(this.productId);
        })
      )
      .subscribe({
        next: data => {
          this.product = data;
          console.log(this.product);

        },
        error: err => {
          console.error('Error loading product:', err);
        }
      });
  }

}
