import { Component, Input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-label',
  imports: [RouterOutlet],
  templateUrl: './label.html',
  styleUrl: './label.css',
})
export class Label {
  @Input() label: string|null=null;
}
