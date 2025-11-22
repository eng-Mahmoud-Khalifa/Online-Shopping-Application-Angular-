import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDtl } from './product-dtl';

describe('ProductDtl', () => {
  let component: ProductDtl;
  let fixture: ComponentFixture<ProductDtl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDtl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDtl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
