import {AfterViewInit, Component, OnInit} from '@angular/core';
import {Product} from "../product";
import {window} from "rxjs";
import {ProductsService} from "../products.service";

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  providers: [ProductsService]
})
export class ProductListComponent implements OnInit, AfterViewInit {
  products: Product[] = [];
  selectedProduct: Product | undefined;

  constructor(private readonly productService: ProductsService) {
  }

  ngAfterViewInit(): void {
  }

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }


  onBuy(name: string): void {
    // @ts-ignore
    window.alert(`You just bought ${this.selectedProduct?.name}!`);
  }


}
