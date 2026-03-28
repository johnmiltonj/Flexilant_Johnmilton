import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-inp',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './inp.html',
  styleUrl: './inp.css',
})
export class Inp {
  @Input() label!: string;
  @Input() controlName!: string;
  @Input() form!: FormGroup;
  @Input() type: string = 'text';

}
