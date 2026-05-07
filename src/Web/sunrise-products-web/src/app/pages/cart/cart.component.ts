import { Component, signal, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

interface CartItem {
  id: number;
  name: string;
  image: string;
  price: number;
  qty: number;
  sku: string;
}

const SAMPLE_ITEMS: CartItem[] = [
  { id:1, name:'Classic White Cake Box',  sku:'CB-001', price:45,  qty:10, image:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&q=80' },
  { id:2, name:'Brownie Gift Box',         sku:'BB-002', price:38,  qty:5,  image:'assets/brownie-gift-box.jpg' },
  { id:3, name:'Cupcake Carrier — 6 Cav.', sku:'CC-003', price:55,  qty:3,  image:'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=200&q=80' },
];

@Component({
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  styles: [`
    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 2rem;
      align-items: start;
      padding: 2rem 0 4rem;
    }

    .page-title { margin-bottom: 1.5rem; }
    .page-title p { color: var(--muted); font-size: .95rem; margin-top: .35rem; }

    /* Cart items */
    .cart-items { display: flex; flex-direction: column; gap: .75rem; }
    .cart-item {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      background: #fff;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1rem 1.25rem;
      transition: box-shadow .2s;
    }
    .cart-item:hover { box-shadow: var(--shadow-sm); }
    .item-img {
      width: 72px;
      height: 72px;
      border-radius: var(--radius);
      object-fit: cover;
      flex-shrink: 0;
    }
    .item-info { flex: 1; min-width: 0; }
    .item-name { font-weight: 700; font-size: .98rem; margin-bottom: .2rem; }
    .item-sku  { font-size: .78rem; color: var(--muted); }
    .item-unit { font-size: .85rem; color: var(--text-sec); margin-top: .3rem; }

    .qty-control {
      display: flex;
      align-items: center;
      gap: .5rem;
      background: var(--bg-alt);
      border-radius: 999px;
      padding: .25rem .5rem;
    }
    .qty-btn {
      width: 28px;
      height: 28px;
      border: none;
      border-radius: 50%;
      background: #fff;
      border: 1px solid var(--border);
      cursor: pointer;
      font-size: 1rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background .2s;
    }
    .qty-btn:hover { background: var(--brand); color: #fff; border-color: var(--brand); }
    .qty-num { min-width: 24px; text-align: center; font-weight: 700; font-size: .95rem; }

    .item-total { font-weight: 700; font-size: 1rem; min-width: 60px; text-align: right; }
    .remove-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--muted);
      font-size: 1.2rem;
      padding: .25rem;
      border-radius: 50%;
      transition: color .2s, background .2s;
      line-height: 1;
    }
    .remove-btn:hover { color: #e74c3c; background: #fdecea; }

    /* Summary card */
    .summary-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.75rem;
      position: sticky;
      top: 90px;
    }
    .summary-card h3 { margin-bottom: 1.25rem; font-size: 1.15rem; }
    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: .9rem;
      margin-bottom: .65rem;
      color: var(--text-sec);
    }
    .summary-row.total {
      font-weight: 700;
      font-size: 1.1rem;
      color: var(--text);
      border-top: 1px solid var(--border);
      padding-top: .9rem;
      margin-top: .5rem;
    }
    .checkout-btn {
      width: 100%;
      justify-content: center;
      margin-top: 1.25rem;
      font-size: 1rem;
      padding: .9rem;
    }
    .promo-row {
      display: flex;
      gap: .5rem;
      margin-top: 1rem;
    }
    .promo-input {
      flex: 1;
      border: 1.5px solid var(--border);
      border-radius: 999px;
      padding: .5rem 1rem;
      font-size: .88rem;
      outline: none;
      font-family: inherit;
    }
    .promo-input:focus { border-color: var(--brand); }
    .promo-btn {
      border: none;
      background: var(--brand-light);
      color: var(--brand-dark);
      font-weight: 700;
      font-size: .85rem;
      border-radius: 999px;
      padding: .5rem 1rem;
      cursor: pointer;
    }
    .trust-row {
      display: flex;
      gap: .5rem;
      flex-wrap: wrap;
      margin-top: 1rem;
    }
    .trust-chip {
      font-size: .73rem;
      color: var(--muted);
      background: var(--bg-alt);
      border-radius: 999px;
      padding: .25rem .7rem;
    }

    /* Empty state */
    .empty-wrap {
      text-align: center;
      padding: 5rem 1rem;
    }
    .empty-icon { font-size: 4rem; margin-bottom: 1rem; opacity: .3; }
    .empty-wrap h2 { margin-bottom: .5rem; }
    .empty-wrap p  { color: var(--muted); margin-bottom: 1.5rem; }

    @media (max-width: 860px) {
      .cart-layout { grid-template-columns: 1fr; }
      .summary-card { position: static; }
    }
    @media (max-width: 540px) {
      .cart-item { flex-wrap: wrap; }
      .item-img  { width: 56px; height: 56px; }
    }
  `],
  template: `
    @if (items().length > 0) {
      <div class="cart-layout">
        <!-- Left: items -->
        <div>
          <div class="page-title">
            <h1>Your Cart</h1>
            <p>{{ items().length }} item{{ items().length !== 1 ? 's' : '' }} in your cart</p>
          </div>

          <div class="cart-items">
            @for (item of items(); track item.id) {
              <div class="cart-item">
                <img class="item-img" [src]="item.image" [alt]="item.name" loading="lazy">
                <div class="item-info">
                  <div class="item-name">{{ item.name }}</div>
                  <div class="item-sku">SKU: {{ item.sku }}</div>
                  <div class="item-unit">{{ item.price | currency:'INR':'symbol-narrow':'1.0-0' }} / unit</div>
                </div>
                <div class="qty-control">
                  <button class="qty-btn" (click)="decQty(item)">−</button>
                  <span class="qty-num">{{ item.qty }}</span>
                  <button class="qty-btn" (click)="incQty(item)">+</button>
                </div>
                <div class="item-total">{{ item.price * item.qty | currency:'INR':'symbol-narrow':'1.0-0' }}</div>
                <button class="remove-btn" (click)="remove(item)" title="Remove">&#10005;</button>
              </div>
            }
          </div>

          <div style="margin-top:1.5rem">
            <a routerLink="/products" class="btn btn-outline" style="font-size:.9rem">&#8592; Continue Shopping</a>
          </div>
        </div>

        <!-- Right: summary -->
        <div class="summary-card">
          <h3>Order Summary</h3>
          <div class="summary-row"><span>Subtotal ({{ totalQty() }} units)</span><span>{{ subtotal() | currency:'INR':'symbol-narrow':'1.0-0' }}</span></div>
          <div class="summary-row"><span>Shipping</span><span style="color:var(--brand);font-weight:600">Free</span></div>
          <div class="summary-row"><span>GST (18%)</span><span>{{ gst() | currency:'INR':'symbol-narrow':'1.0-0' }}</span></div>
          <div class="summary-row total"><span>Total</span><span>{{ total() | currency:'INR':'symbol-narrow':'1.0-0' }}</span></div>

          <div class="promo-row">
            <input class="promo-input" placeholder="Promo code" type="text">
            <button class="promo-btn">Apply</button>
          </div>

          <button class="btn btn-primary checkout-btn">Proceed to Checkout</button>

          <div class="trust-row">
            <span class="trust-chip">Secure checkout</span>
            <span class="trust-chip">Free shipping</span>
            <span class="trust-chip">Easy returns</span>
          </div>
        </div>
      </div>
    } @else {
      <div class="empty-wrap">
        <div class="empty-icon">&#128722;</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any products yet.</p>
        <a routerLink="/products" class="btn btn-primary">Browse Products</a>
      </div>
    }
  `
})
export class CartComponent {
  readonly items    = signal<CartItem[]>(SAMPLE_ITEMS.map(i => ({ ...i })));
  readonly subtotal = computed(() => this.items().reduce((s, i) => s + i.price * i.qty, 0));
  readonly gst      = computed(() => Math.round(this.subtotal() * 0.18));
  readonly total    = computed(() => this.subtotal() + this.gst());
  readonly totalQty = computed(() => this.items().reduce((s, i) => s + i.qty, 0));

  incQty(item: CartItem) {
    this.items.update(arr => arr.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
  }
  decQty(item: CartItem) {
    this.items.update(arr =>
      arr.map(i => i.id === item.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i)
    );
  }
  remove(item: CartItem) {
    this.items.update(arr => arr.filter(i => i.id !== item.id));
  }
}
