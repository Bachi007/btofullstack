import { Component } from '@angular/core';
import { ProductsService } from '../../service/products.service';

@Component({
  selector: 'app-admin-viewproducts',
  templateUrl: './admin-viewproducts.component.html',
  styleUrl: './admin-viewproducts.component.css'
})
export class AdminViewproductsComponent {

  constructor(private productService:ProductsService){}
  products:any;


  ngOnInit(){
    this.productService.getAllProducts().subscribe(res=>{
      this.products=res;
    })
  }
}
