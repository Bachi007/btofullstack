import { Component } from '@angular/core';
import { ProductsService } from '../../service/products.service';

@Component({
  selector: 'app-admin-manageproducts',
  templateUrl: './admin-manageproducts.component.html',
  styleUrl: './admin-manageproducts.component.css'
})
export class AdminManageproductsComponent {

constructor(private productService:ProductsService){}
  products:any;

  result:any;

  dummy={
    productName:"",
  productPrice:"",
  productImage:"",
  productDescription:""
  }

  deleteNow(pid:any){
    this.productService.deleteProduct(pid).subscribe(res=>{
        this.result=res;
        alert(this.result.status)
        this.ngOnInit();
    })
  }

  updatetodummy(pro:any){
    this.dummy=pro;
  }

  updateNow(){
    this.productService.updateProduct(this.dummy).subscribe((res)=>{
      this.result=res;
      alert(this.result.status)
      this.ngOnInit();
    })
  }

  ngOnInit(){
    this.productService.getAllProducts().subscribe(res=>{
      this.products=res;
    })
  }


}
