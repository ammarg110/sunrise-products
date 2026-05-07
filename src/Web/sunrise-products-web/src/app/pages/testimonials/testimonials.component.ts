import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

const TESTIMONIALS = [
  {
    customer: 'Aditi Sharma',
    company: 'Home Baker, Mumbai',
    initials: 'AS',
    stars: 5,
    testimony: 'The boxes are absolutely stunning — sturdy, elegant, and exactly what my premium cakes deserve. My customers always comment on the beautiful packaging before they even see the cake!'
  },
  {
    customer: 'Monginis Procurement',
    company: 'Monginis Foods Pvt. Ltd.',
    initials: 'MF',
    stars: 5,
    testimony: 'Sunrise Products has been our preferred packaging partner for festival runs. Consistent quality, dependable deliveries, and a team that understands the urgency of bulk orders.'
  },
  {
    customer: 'Vijayalakshmi T.',
    company: 'Boutique Baking Studio, Bangalore',
    initials: 'VT',
    stars: 5,
    testimony: 'Affordable without compromising on quality. The kraft brownie boxes have become a signature part of our brand presentation. We receive compliments on our packaging every single day.'
  },
  {
    customer: 'Ritu Kapoor',
    company: 'Home Baker, Delhi',
    initials: 'RK',
    stars: 5,
    testimony: 'I ordered just 20 boxes to start — no minimum order hassle, no pressure. The quality blew me away. I placed a 200-unit order the very next week!'
  },
  {
    customer: 'Sweet Bliss Patisserie',
    company: 'Patisserie Chain, Pune',
    initials: 'SB',
    stars: 5,
    testimony: 'The window cake boxes are a game-changer for our display counter. Customers can see the product beautifully, and our walk-in conversions have noticeably improved.'
  },
  {
    customer: 'Ananya Krishnan',
    company: 'Wedding Cake Designer, Chennai',
    initials: 'AK',
    stars: 5,
    testimony: 'For weddings, presentation is everything. Sunrise\'s luxury black gift boxes with gold foil have become the standard we set our pricing around. Worth every rupee.'
  },
];

@Component({
  standalone: true,
  imports: [RouterLink],
  styles: [`
    .page-hero {
      background: linear-gradient(135deg, var(--bg-alt) 0%, #fdeee7 100%);
      padding: 3.5rem 0 2.5rem;
      text-align: center;
      margin: 0 -1.25rem 3rem;
    }
    .page-hero p { color: var(--muted); max-width: 520px; margin: .5rem auto 0; }

    .trust-bar {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-bottom: 3rem;
    }
    .trust-item {
      background: var(--bg-alt);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      text-align: center;
    }
    .trust-num  { font-family: 'Playfair Display', serif; font-size: 2.2rem; font-weight: 700; color: var(--brand); }
    .trust-label { font-size: .85rem; color: var(--muted); margin-top: .25rem; }

    .testi-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }
    .testi-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.75rem;
      position: relative;
      transition: transform .25s, box-shadow .25s;
    }
    .testi-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
    .testi-card::before {
      content: '\u201C';
      position: absolute;
      top: 1rem;
      right: 1.5rem;
      font-family: 'Playfair Display', serif;
      font-size: 5rem;
      line-height: 1;
      color: var(--brand-light);
    }
    .stars { color: #f5a623; font-size: 1rem; letter-spacing: .1em; margin-bottom: .85rem; }
    .testi-text {
      font-size: .95rem;
      line-height: 1.75;
      color: var(--text-sec);
      margin-bottom: 1.25rem;
      font-style: italic;
    }
    .testi-author { display: flex; align-items: center; gap: .85rem; }
    .avatar {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--brand);
      color: #fff;
      font-weight: 700;
      font-size: .9rem;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .author-name { font-weight: 700; font-size: .95rem; }
    .author-co   { font-size: .82rem; color: var(--muted); }

    .cta-row { text-align: center; margin-top: 3rem; padding: 3rem; background: var(--brand-light); border-radius: var(--radius-lg); }
    .cta-row h2 { margin-bottom: .5rem; }
    .cta-row p  { color: var(--text-sec); margin-bottom: 1.5rem; }

    @media (max-width: 768px) {
      .testi-grid  { grid-template-columns: 1fr; }
      .trust-bar   { grid-template-columns: 1fr; gap: .75rem; }
    }
  `],
  template: `
    <div class="page-hero">
      <p class="eyebrow">Customer Stories</p>
      <h1>What Our Customers Say</h1>
      <p>From home bakers to large bakery chains — hear from the people who trust Sunrise Products every day.</p>
    </div>

    <div class="trust-bar">
      <div class="trust-item">
        <div class="trust-num">10,000+</div>
        <div class="trust-label">Happy Customers</div>
      </div>
      <div class="trust-item">
        <div class="trust-num">4.9 / 5</div>
        <div class="trust-label">Average Rating</div>
      </div>
      <div class="trust-item">
        <div class="trust-num">98%</div>
        <div class="trust-label">Repeat Order Rate</div>
      </div>
    </div>

    <div class="testi-grid">
      @for (t of testimonials; track t.customer) {
        <div class="testi-card">
          <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="testi-text">{{ t.testimony }}</p>
          <div class="testi-author">
            <div class="avatar">{{ t.initials }}</div>
            <div>
              <div class="author-name">{{ t.customer }}</div>
              <div class="author-co">{{ t.company }}</div>
            </div>
          </div>
        </div>
      }
    </div>

    <div class="cta-row">
      <h2>Ready to Join Thousands of Happy Bakers?</h2>
      <p>Browse our catalogue and place your first order — no minimums, fast dispatch.</p>
      <a routerLink="/products" class="btn btn-primary">Shop the Collection</a>
    </div>
  `
})
export class TestimonialsComponent {
  readonly testimonials = TESTIMONIALS;
}
