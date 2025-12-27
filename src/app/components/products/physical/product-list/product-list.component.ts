import { Component, OnInit } from '@angular/core';
import { productDB } from 'src/app/shared/tables/product-list';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  public product_list = []
  constructor(private productService: ProductService, private router : Router) {
  }

  ngOnInit() {
        this.productList();
  }
productList() {
      this.productService.getAllProducts().subscribe((products) => {
        console.log('Products:', products);
      this.product_list = products;
    });
}

editProduct(id:any) {
   this.router.navigate(['products/physical/update-product', id]);
}

deleteProduct(id:any) {
        this.productService.deleteProduct(id).subscribe((products) => {

          this.productList()
    });
}

}
