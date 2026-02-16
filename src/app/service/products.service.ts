import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http:HttpClient) { }

  getAllProducts(){
    return this.http.get("http://localhost:4300/products");
  }

  addProducts(obj:any){
    return this.http.post("http://localhost:4300/addproduct",obj)
  }

  deleteProduct(pid:any){
    return this.http.delete(`http://localhost:4300/deleteProduct/${pid}`);
  }

  updateProduct(pro:any){
    return this.http.patch('http://localhost:4300/update',pro);
  }



}
