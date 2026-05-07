import { Component, signal, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

const ALL_PRODUCTS = [
  { id:1,  name: 'Classic White Cake Box',    sku:'CB-001', category:'Cake',     price:45,  description:'Pristine white kraft box with magnetic ribbon closure. Fits 1kg round cakes.',      image:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id:2,  name: 'Brownie Gift Box',           sku:'BB-002', category:'Brownie',  price:38,  description:'Rigid corrugated insert for 9–12 brownie squares. Clear window lid available.',       image:'assets/brownie-gift-box.jpg' },
  { id:3,  name: 'Cupcake Carrier — 6 Cavity', sku:'CC-003', category:'Cupcake',  price:55,  description:'Food-safe PET dome with secure base. Keeps frosting intact during transport.',        image:'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80' },
  { id:4,  name: 'Macaron Gift Box',           sku:'MG-004', category:'Gift',     price:72,  description:'Luxury ribbon-tied box for 12 macarons. Satin insert included.',                     image:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80' },
  { id:5,  name: 'Festive Hamper Crate',       sku:'FH-005', category:'Gift',     price:185, description:'Woven-look kraft crate for festive gifting. Fits assorted bakery items.',            image:'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80' },
  { id:6,  name: 'Window Display Cake Box',    sku:'WD-006', category:'Cake',     price:62,  description:'Transparent PVC window on lid. Perfect for tiered showpiece cakes.',                 image:'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80' },
  { id:7,  name: 'Eco Kraft Brownie Sleeve',   sku:'EK-007', category:'Brownie',  price:28,  description:'100% recycled kraft sleeve for single-serve brownies. Printable exterior.',          image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
  { id:8,  name: 'Cupcake Carrier — 12 Cavity',sku:'CC-008', category:'Cupcake',  price:88,  description:'Large 12-cavity carrier with reinforced handle. Stackable design.',                  image:'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80' },
  { id:9,  name: 'Cake Base Board — 6"',       sku:'CB-009', category:'Boards',   price:12,  description:'Gold foil-laminated round cake board. 3mm thick, load-tested to 3kg.',              image:'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80' },
  { id:10, name: 'Cake Base Board — 10"',      sku:'CB-010', category:'Boards',   price:18,  description:'Extra-thick 5mm board with silver scalloped edge. Perfect for celebration cakes.',  image:'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=600&q=80' },
  { id:11, name: 'Luxury Black Gift Box',      sku:'LB-011', category:'Gift',     price:95,  description:'Matte-black rigid box with gold foil logo area. Premium unboxing experience.',      image:'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=600&q=80' },
  { id:12, name: 'Mini Pastry Box — 4 Pack',   sku:'MP-012', category:'Cake',     price:32,  description:'Compact boxes for 4 individual pastries or tarts. Perforated flat-pack.',           image:'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=600&q=80' },
];

const FILTERS = ['All', 'Cake', 'Brownie', 'Cupcake', 'Gift', 'Boards'];

@Component({
  standalone: true,
  imports: [CurrencyPipe],
  styles: [`
    .page-hero {
      background: linear-gradient(135deg, var(--bg-alt) 0%, #fdeee7 100%);
      padding: 3.5rem 0 2.5rem;
      text-align: center;
      margin: 0 -1.25rem 2.5rem;
    }
    .page-hero p { color: var(--muted); max-width: 500px; margin: .5rem auto 0; }

    .filter-bar {
      display: flex;
      gap: .5rem;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }
    .filter-pill {
      padding: .45rem 1.1rem;
      border-radius: 999px;
      border: 1.5px solid var(--border);
      background: #fff;
      font-size: .85rem;
      font-weight: 600;
      cursor: pointer;
      color: var(--text-sec);
      transition: all .2s;
    }
    .filter-pill:hover  { border-color: var(--brand); color: var(--brand); }
    .filter-pill.active { background: var(--brand); border-color: var(--brand); color: #fff; }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }
    .prod-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: transform .25s, box-shadow .25s;
      display: flex;
      flex-direction: column;
    }
    .prod-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
    .prod-img-wrap { overflow: hidden; }
    .prod-img { width: 100%; height: 190px; object-fit: cover; transition: transform .4s; }
    .prod-card:hover .prod-img { transform: scale(1.06); }
    .prod-body { padding: 1rem 1rem 1.1rem; flex: 1; display: flex; flex-direction: column; }
    .prod-cat  { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--brand); margin-bottom: .35rem; }
    .prod-body h3 { font-size: 1rem; margin-bottom: .35rem; }
    .prod-body p  { font-size: .83rem; color: var(--muted); flex: 1; margin-bottom: .85rem; }
    .prod-footer { display: flex; align-items: center; justify-content: space-between; }
    .prod-price { font-weight: 700; font-size: 1.05rem; color: var(--brand); }
    .add-btn {
      background: var(--brand-light);
      border: none;
      border-radius: 999px;
      color: var(--brand-dark);
      font-weight: 700;
      font-size: .78rem;
      padding: .4rem .9rem;
      cursor: pointer;
      transition: background .2s, transform .2s;
    }
    .add-btn:hover { background: var(--brand); color: #fff; transform: scale(1.05); }

    .empty-state {
      text-align: center;
      padding: 4rem 0;
      color: var(--muted);
    }

    @media (max-width: 1100px) { .products-grid { grid-template-columns: repeat(3,1fr); } }
    @media (max-width: 768px)  { .products-grid { grid-template-columns: repeat(2,1fr); } }
    @media (max-width: 480px)  { .products-grid { grid-template-columns: 1fr; } }
  `],
  template: `
    <div class="page-hero">
      <p class="eyebrow">Our Range</p>
      <h1>Product Catalogue</h1>
      <p>Cake boxes, brownie boxes, cupcake carriers, cake boards, and premium gift packaging — all in one place.</p>
    </div>

    <div class="filter-bar">
      @for (f of filters; track f) {
        <button class="filter-pill" [class.active]="activeFilter() === f" (click)="setFilter(f)">{{ f }}</button>
      }
    </div>

    @if (filtered().length > 0) {
      <div class="products-grid">
        @for (item of filtered(); track item.id) {
          <article class="prod-card">
            <div class="prod-img-wrap">
              <img class="prod-img" [src]="item.image" [alt]="item.name" loading="lazy">
            </div>
            <div class="prod-body">
              <span class="prod-cat">{{ item.category }}</span>
              <h3>{{ item.name }}</h3>
              <p>{{ item.description }}</p>
              <div class="prod-footer">
                <span class="prod-price">{{ item.price | currency:'INR':'symbol-narrow':'1.0-0' }}</span>
                <button class="add-btn">+ Add to Cart</button>
              </div>
            </div>
          </article>
        }
      </div>
    } @else {
      <div class="empty-state">
        <h3>No products found</h3>
        <p>Try a different category filter.</p>
      </div>
    }
  `
})
export class ProductsComponent {
  readonly filters     = FILTERS;
  readonly activeFilter = signal('All');
  readonly filtered    = computed(() =>
    this.activeFilter() === 'All'
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter(p => p.category === this.activeFilter())
  );
  setFilter(f: string) { this.activeFilter.set(f); }
}
