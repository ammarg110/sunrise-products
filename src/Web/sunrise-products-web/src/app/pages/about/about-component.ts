import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sp-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-component.html',
  styleUrl: './about-component.css',
})
export class AboutComponent {}
