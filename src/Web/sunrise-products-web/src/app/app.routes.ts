import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { TestimonialsComponent } from './pages/testimonials/testimonials.component';
import { CartComponent } from './pages/cart/cart.component';
import { AdminComponent } from './pages/admin/admin.component';
import { AboutComponent } from './pages/about/about-component';
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    data: { label: 'Home', showInMenu: true }
  },
  {
    path: 'products',
    component: ProductsComponent,
    data: { label: 'Products', showInMenu: true }
  },
  {
    path: 'testimonials',
    component: TestimonialsComponent,
    data: { label: 'Testimonials', showInMenu: true }
  },
  {
    path: 'cart',
    component: CartComponent,
    data: { label: 'Cart', showInMenu: true }
  },
  {
    path: 'about',
    component: AboutComponent,
    data: { label: 'About', showInMenu: true }
  },
  {
    path: 'admin',
    component: AdminComponent,
    data: { label: 'Admin', showInMenu: true }
  }
];