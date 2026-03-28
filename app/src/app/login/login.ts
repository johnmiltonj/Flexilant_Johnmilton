import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,RouterOutlet],
templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
form!: FormGroup;
  

constructor(private router: Router) {}

ngOnInit(){
  this.form=new FormGroup({username: new FormControl(''), password: new FormControl('')})
}

login() {
  this.router.navigate(['/dashboard']);
}


}
