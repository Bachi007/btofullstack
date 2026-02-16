import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../service/products.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-addproducts',
  templateUrl: './admin-addproducts.component.html',
  styleUrl: './admin-addproducts.component.css'
})
export class AdminAddproductsComponent {


  productForm: FormGroup = new FormGroup({})

  constructor(private fb: FormBuilder, private service: ProductsService) {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      productPrice: ['', Validators.required],
      productImage: ['', Validators.required],
      productDescription: ['', Validators.required]

    })
  }
  result: any;
  addNow() {
    this.service.addProducts(this.productForm.value).subscribe((res) => {
      this.result = res;
      Swal.fire({
        title: "Good job!",
        text: this.result.status,
        icon: "success"
      });
    })
  }
}
