import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'sp-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styles: [`
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2.5rem;
      height: 110px;
      background: #fff;
      border-bottom: 1px solid var(--border);
      box-shadow: 0 4px 20px rgba(200,86,58,.10);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 1rem;
      text-decoration: none;
      color: inherit;
    }
    .brand-logo {
      width: 68px;
      height: 68px;
      flex-shrink: 0;
    }
    .brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1.15;
    }
    .brand-name {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 2.8rem;
      font-weight: 900;
      letter-spacing: .03em;
      background: linear-gradient(135deg, #b84020 0%, #c89638 50%, #f0c040 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      filter: drop-shadow(0 3px 10px rgba(200,150,56,.5));
    }
    .brand-tagline {
      font-size: .78rem;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--brand);
    }

    nav {
      display: flex;
      gap: .25rem;
    }
    nav a {
      padding: .5rem .9rem;
      border-radius: 999px;
      font-size: .88rem;
      font-weight: 600;
      color: var(--text-sec);
      text-decoration: none;
      transition: background .2s, color .2s;
    }
    nav a:hover  { background: var(--brand-light); color: var(--brand-dark); }
    nav a.active { background: var(--brand-light); color: var(--brand-dark); }

    @media (max-width: 600px) {
      .topbar { padding: 0 1rem; height: 80px; }
      .brand-logo { width: 44px; height: 44px; }
      .brand-name { font-size: 1.8rem; }
      .brand-tagline { display: none; }
      nav a { padding: .45rem .6rem; font-size: .82rem; }
    }
  `],
  template: `
  <header class="topbar">
    <a class="brand" routerLink="/">
      <!-- Sun / Sunrise SVG logo -->
      <svg class="brand-logo" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Horizon line -->
        <line x1="4" y1="27" x2="36" y2="27" stroke="#c8563a" stroke-width="2" stroke-linecap="round"/>
        <!-- Sun circle (half above horizon) -->
        <circle cx="20" cy="27" r="8" fill="#c89638" opacity=".15"/>
        <path d="M12 27 a8 8 0 0 1 16 0" fill="#c89638"/>
        <!-- Rays -->
        <line x1="20" y1="11" x2="20" y2="8"  stroke="#c89638" stroke-width="2" stroke-linecap="round"/>
        <line x1="27.7" y1="13.3" x2="29.8" y2="11.2" stroke="#c89638" stroke-width="2" stroke-linecap="round"/>
        <line x1="30.5" y1="21" x2="33.5" y2="21" stroke="#c89638" stroke-width="2" stroke-linecap="round"/>
        <line x1="12.3" y1="13.3" x2="10.2" y2="11.2" stroke="#c89638" stroke-width="2" stroke-linecap="round"/>
        <line x1="9.5" y1="21" x2="6.5" y2="21"  stroke="#c89638" stroke-width="2" stroke-linecap="round"/>
        <!-- Box outline beneath horizon -->
        <rect x="13" y="27" width="14" height="9" rx="1.5" fill="#c8563a" opacity=".12"/>
        <rect x="13" y="27" width="14" height="9" rx="1.5" stroke="#c8563a" stroke-width="1.5"/>
        <!-- Box lid -->
        <path d="M12 27 h16 l-2 -3 H14 Z" fill="#c8563a" opacity=".25"/>
        <path d="M12 27 h16 l-2 -3 H14 Z" stroke="#c8563a" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      <div class="brand-text">
        <span class="brand-name">Sunrise Products</span>
        <span class="brand-tagline">Premium Bakery Packaging</span>
      </div>
    </a>

    <nav>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a routerLink="/products" routerLinkActive="active">Products</a>
      <a routerLink="/testimonials" routerLinkActive="active">Testimonials</a>
      <a routerLink="/cart" routerLinkActive="active">Cart</a>
    </nav>

    <button class="signin">Sign In</button>
  </header>

  <main class="page-shell">
    <router-outlet />
  </main>

  <footer class="footer">
    <div>Premium bakery and packaging commerce platform</div>
    <div>Built for mobile, partner orders, and Azure-native scale</div>
  </footer>
  `
})
export class AppComponent {}
