import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Products {
  
  constructor(private http: HttpClient) {}
  api = 'http://localhost:5000/api/products';

  getProducts() { return this.http.get(this.api); }
  addProduct(data: any) { return this.http.post(this.api, data); }
  updateProduct(id: string, data: any) { return this.http.put(`${this.api}/${id}`, data); }
  deleteProduct(id: string) { return this.http.delete(`${this.api}/${id}`); }
}
