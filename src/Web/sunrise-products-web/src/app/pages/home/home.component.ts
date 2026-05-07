import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { catchError, of } from 'rxjs';

const MOCK_PRODUCTS = [
  { name: 'Classic Cake Box', description: 'Elegant white kraft box with secure lock lid. Fits 1 kg round cakes.', price: 45, currency: 'INR',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { name: 'Brownie Gift Box', description: 'Sturdy corrugated insert box for 9–12 brownies. Window lid option.', price: 38, currency: 'INR',
    image: 'assets/brownie-gift-box.jpg' },
  { name: 'Cupcake Carrier', description: '6-cavity cupcake carrier with clear dome lid. Food-safe PET.', price: 55, currency: 'INR',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80' },
];

const CATEGORIES = [
  { label: 'Cake Boxes',       sub: '20+ styles',   image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { label: 'Brownie Boxes',    sub: '12+ styles',   image: 'assets/brownie-gift-box.jpg' },
  { label: 'Cupcake Carriers', sub: '8+ styles',    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80' },
  { label: 'Gift Hampers',     sub: '15+ styles',   image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80' },
];

@Component({
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  styles: [`
    /* Hero */
    .hero-wrap {
      position: relative;
      min-height: 88vh;
      display: flex;
      align-items: center;
      overflow: hidden;
      margin: 0 -1.25rem;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background: url('https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat;
    }
    .hero-bg::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(105deg, rgba(28,15,9,.78) 45%, rgba(28,15,9,.25) 100%);
    }
    .hero-content {
      position: relative;
      z-index: 1;
      padding: 4rem 5vw;
      max-width: 680px;
    }
    .hero-eyebrow {
      display: inline-block;
      background: rgba(200,86,58,.85);
      color: #fff;
      font-size: .78rem;
      font-weight: 700;
      letter-spacing: .14em;
      text-transform: uppercase;
      padding: .35rem 1rem;
      border-radius: 999px;
      margin-bottom: 1.25rem;
    }
    .hero-content h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.4rem, 5.5vw, 4rem);
      color: #fff;
      line-height: 1.1;
      margin-bottom: 1.1rem;
    }
    .hero-content p {
      color: rgba(255,255,255,.82);
      font-size: 1.1rem;
      line-height: 1.75;
      max-width: 520px;
      margin-bottom: 2rem;
    }
    .hero-actions { display: flex; gap: .85rem; flex-wrap: wrap; }

    /* Stats bar */
    .stats-bar {
      background: var(--text);
      color: #fff;
      margin: 0 -1.25rem;
      padding: 1.5rem 5vw;
    }
    .stats-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      text-align: center;
    }
    .stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      font-weight: 700;
      color: var(--brand-light);
    }
    .stat-label { font-size: .82rem; color: #a89890; margin-top: .2rem; }

    /* Categories */
    .cat-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }
    .cat-card {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      aspect-ratio: 3/4;
      cursor: pointer;
    }
    .cat-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform .5s ease;
    }
    .cat-card:hover img { transform: scale(1.07); }
    .cat-card::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(28,15,9,.75) 0%, transparent 55%);
    }
    .cat-info {
      position: absolute;
      bottom: 1.25rem;
      left: 1.25rem;
      z-index: 1;
      color: #fff;
    }
    .cat-info h3 { font-size: 1.1rem; margin: 0 0 .2rem; }
    .cat-info span { font-size: .8rem; opacity: .8; }

    /* Product cards */
    .prod-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: transform .25s, box-shadow .25s;
    }
    .prod-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
    .prod-card-img { width: 100%; height: 200px; object-fit: cover; transition: transform .4s; }
    .prod-card:hover .prod-card-img { transform: scale(1.04); }
    .prod-card-img-wrap { overflow: hidden; }
    .prod-card-body { padding: 1.2rem; }
    .prod-card-body h3 { font-size: 1.1rem; margin-bottom: .4rem; }
    .prod-card-body p  { font-size: .88rem; color: var(--muted); margin-bottom: .85rem; }
    .prod-meta { display: flex; justify-content: space-between; align-items: center; }
    .prod-price { font-weight: 700; font-size: 1.1rem; color: var(--brand); }

    /* Why us */
    .why-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .why-card {
      background: var(--bg-alt);
      border-radius: var(--radius-lg);
      padding: 2rem 1.5rem;
      text-align: center;
      border: 1px solid var(--border);
      transition: transform .25s, box-shadow .25s;
    }
    .why-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
    .why-icon {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--brand-light);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;
    }
    .why-icon svg { width: 28px; height: 28px; stroke: var(--brand); fill: none; stroke-width: 2; }
    .why-card h3 { font-size: 1.1rem; margin-bottom: .5rem; }
    .why-card p  { font-size: .9rem; color: var(--muted); margin: 0; }

    /* CTA banner */
    .cta-banner {
      background: linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%);
      border-radius: var(--radius-lg);
      padding: 3.5rem 2.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .cta-banner h2 { color: #fff; margin: 0 0 .5rem; }
    .cta-banner p  { color: rgba(255,255,255,.8); margin: 0; font-size: .95rem; }
    .cta-banner-actions { display: flex; gap: .85rem; flex-wrap: wrap; }

    /* Section header */
    .section-header { text-align: center; margin-bottom: 2.5rem; }
    .section-header h2 { margin-bottom: .5rem; }
    .section-header p   { color: var(--muted); max-width: 520px; margin: 0 auto; }

    /* Responsive */
    @media (max-width: 900px) {
      .cat-grid    { grid-template-columns: repeat(2, 1fr); }
      .why-grid    { grid-template-columns: repeat(2, 1fr); }
      .stats-inner { grid-template-columns: repeat(2, 1fr); }
      .hero-content { padding: 3rem 1.5rem; }
    }
    @media (max-width: 600px) {
      .cat-grid    { grid-template-columns: repeat(2, 1fr); }
      .why-grid    { grid-template-columns: 1fr; }
      .cta-banner  { padding: 2rem 1.5rem; }
    }
  `],
  template: `
  <!-- Hero -->
  <div class="hero-wrap">
    <div class="hero-bg"></div>
    <div class="hero-content">
      <span class="hero-eyebrow">Premium Bakery Packaging</span>
      <h1>Every Creation Deserves a Perfect Box</h1>
      <p>Sunrise Products supplies home bakers, boutique studios, and enterprise distributors with elegant, food-safe packaging that elevates every order.</p>
      <div class="hero-actions">
        <a routerLink="/products" class="btn btn-primary">Shop Collection</a>
        <a routerLink="/about" class="btn btn-outline" style="background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.4);color:#fff">Our Story</a>
      </div>
    </div>
  </div>

  <!-- Stats bar -->
  <div class="stats-bar">
    <div class="stats-inner">
      <div><div class="stat-num">50+</div><div class="stat-label">Years of Excellence</div></div>
      <div><div class="stat-num">10K+</div><div class="stat-label">Happy Customers</div></div>
      <div><div class="stat-num">500+</div><div class="stat-label">Products &amp; SKUs</div></div>
      <div><div class="stat-num">4.9★</div><div class="stat-label">Average Rating</div></div>
    </div>
  </div>

  <!-- Categories -->
  <section class="section">
    <div class="section-header">
      <p class="eyebrow">Browse by Type</p>
      <h2>Find Your Perfect Packaging</h2>
      <p>From single-tier cake boxes to festive hamper sets — we stock every style you need.</p>
    </div>
    <div class="cat-grid">
      @for (cat of categories; track cat.label) {
        <a class="cat-card" routerLink="/products">
          <img [src]="cat.image" [alt]="cat.label" loading="lazy">
          <div class="cat-info">
            <h3>{{ cat.label }}</h3>
            <span>{{ cat.sub }}</span>
          </div>
        </a>
      }
    </div>
  </section>

  <!-- Featured products -->
  <section class="section" style="background:var(--bg-alt);margin:0 -1.25rem;padding-left:1.25rem;padding-right:1.25rem">
    <div class="section-header">
      <p class="eyebrow">Best Sellers</p>
      <h2>Featured Products</h2>
      <p>Our most-loved packaging picks, trusted by thousands of bakers.</p>
    </div>
    <div class="grid grid-3">
      @for (item of products; track item.name) {
        <article class="prod-card">
          <div class="prod-card-img-wrap">
            <img class="prod-card-img" [src]="item.image" [alt]="item.name" loading="lazy">
          </div>
          <div class="prod-card-body">
            <h3>{{ item.name }}</h3>
            <p>{{ item.description }}</p>
            <div class="prod-meta">
              <span class="prod-price">{{ item.price | currency:'INR':'symbol-narrow':'1.0-0' }}</span>
              <button class="btn btn-primary" style="padding:.5rem 1rem;font-size:.85rem">Add to Cart</button>
            </div>
          </div>
        </article>
      }
    </div>
    <div style="text-align:center;margin-top:2rem">
      <a routerLink="/products" class="btn btn-outline">View All Products</a>
    </div>
  </section>

  <!-- Why us -->
  <section class="section">
    <div class="section-header">
      <p class="eyebrow">Why Choose Us</p>
      <h2>The Sunrise Difference</h2>
    </div>
    <div class="why-grid">
      <div class="why-card">
        <div class="why-icon">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
        </div>
        <h3>Premium Materials</h3>
        <p>Food-safe kraft, rigid board, and eco-friendly options that protect and present your products beautifully.</p>
      </div>
      <div class="why-card">
        <div class="why-icon">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <h3>Fast Dispatch</h3>
        <p>Orders shipped within 24 hours. Pan-India delivery with real-time tracking for every consignment.</p>
      </div>
      <div class="why-card">
        <div class="why-icon">
          <svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
        </div>
        <h3>Transparent Pricing</h3>
        <p>No hidden charges. Volume discounts automatically applied. Partner rates available on sign-in.</p>
      </div>
      <div class="why-card">
        <div class="why-icon">
          <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        </div>
        <h3>Low Minimums</h3>
        <p>Order as few as 10 units. Perfect for home bakers and small studios scaling up their business.</p>
      </div>
      <div class="why-card">
        <div class="why-icon">
          <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3>Quality Assured</h3>
        <p>Every batch is inspected for print accuracy, fold integrity, and food-contact compliance.</p>
      </div>
      <div class="why-card">
        <div class="why-icon">
          <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <h3>Made in India</h3>
        <p>Manufactured in our Mumbai facility. Proudly supporting Indian baking and gifting industries.</p>
      </div>
    </div>
  </section>

  <!-- CTA banner -->
  <section class="section-sm">
    <div class="cta-banner">
      <div>
        <h2>Ready to Elevate Your Packaging?</h2>
        <p>Join 10,000+ bakers and businesses who trust Sunrise Products.</p>
      </div>
      <div class="cta-banner-actions">
        <a routerLink="/products" class="btn" style="background:#fff;color:var(--brand-dark);font-weight:700">Shop Now</a>
        <a routerLink="/about" class="btn" style="background:rgba(255,255,255,.15);border:1.5px solid rgba(255,255,255,.4);color:#fff">Learn More</a>
      </div>
    </div>
  </section>
  `
})
export class HomeComponent {
  private readonly api = inject(ApiService);
  readonly categories = CATEGORIES;
  readonly products = MOCK_PRODUCTS;
  readonly products$ = this.api.getFeaturedProducts().pipe(catchError(() => of(MOCK_PRODUCTS)));
}
