import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-select',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './select.html',
  styleUrl: './select.css',
})
export class Select {
  @Input() label!: string;
  @Input() controlName!: string;
  @Input() form!: FormGroup;
  @Input() options: string[] = [];
}
