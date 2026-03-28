import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Products } from '../products';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-form',
  imports: [RouterOutlet,FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
   products: any[] = [];
  filteredProducts: any[] = [];
  form!: FormGroup;
  selectedCategory = '';
  editId: string | null = null;
  isDark = false;

  constructor(private fb: FormBuilder, private service: Products) {}

  ngOnInit() {
    this.form = this.fb.group({
      productName: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      price: [''],
      discount: [''],
      stock: [''],
      brand: [''],
      sku: [''],
      availability: ['In Stock'],
      rating: ['']
    });
    this.load();
  }

  load() {
    this.service.getProducts().subscribe((res: any) => {
      this.products = res;
      this.filteredProducts = res;
    });
  }

  save() {
    console.log("clicked");
    if (this.form.invalid) return;

    if (this.editId) {
      this.service.updateProduct(this.editId, this.form.value).subscribe(() => this.load());
    } else {
      this.service.addProduct(this.form.value).subscribe(() => this.load());
    }

    this.form.reset();
    this.editId = null;
  }

  edit(p: any) {
    this.form.patchValue(p);
    this.editId = p._id;
  }

  delete(id: string) {
    this.service.deleteProduct(id).subscribe(() => this.load());
  }

  filterCategory() {
    this.filteredProducts = this.selectedCategory
      ? this.products.filter(p => p.category === this.selectedCategory)
      : this.products;
  }

  sortByPrice() {
    this.filteredProducts.sort((a, b) => a.price - b.price);
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark-mode');
  }
}
