import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  readonly menuOpen = signal(false);
  toggle()      { this.menuOpen.update(v => !v); }
  closeMenu()   { this.menuOpen.set(false); }
}
