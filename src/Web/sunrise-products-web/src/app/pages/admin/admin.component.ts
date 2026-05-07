import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sp-admin',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  readonly stats = [
    { label: 'Total Orders',    value: '1,284',      sub: '+12% this month', icon: 'orders',   color: 'brand'  },
    { label: 'Revenue (MTD)',   value: '₹4,72,500',  sub: '+8% vs last month', icon: 'revenue',  color: 'gold'   },
    { label: 'Products',        value: '512',         sub: '18 low stock',   icon: 'products', color: 'green'  },
    { label: 'Pending Dispatch',value: '34',          sub: 'Needs attention', icon: 'dispatch', color: 'orange' },
  ];

  readonly orders = [
    { id:'#SP-20041', customer:'Aditi Sharma',       items:'Classic Cake Box ×20',    status:'Dispatched', date:'12 Apr 2024', total:900   },
    { id:'#SP-20040', customer:'Sweet Bliss Pune',   items:'Brownie Box ×50, CB-001 ×30', status:'Processing', date:'12 Apr 2024', total:4150  },
    { id:'#SP-20039', customer:'Monginis (Mumbai)',  items:'Festive Hamper ×200',     status:'Dispatched', date:'11 Apr 2024', total:37000 },
    { id:'#SP-20038', customer:'Ritu Kapoor',        items:'Cupcake Carrier ×15',     status:'Pending',    date:'11 Apr 2024', total:825   },
    { id:'#SP-20037', customer:'Vijayalakshmi T.',   items:'Macaron Gift Box ×25',    status:'Dispatched', date:'10 Apr 2024', total:1800  },
    { id:'#SP-20036', customer:'Ananya Krishnan',    items:'Luxury Black Box ×10',    status:'Processing', date:'10 Apr 2024', total:950   },
  ];

  readonly lowStock = [
    { name: 'Classic White Cake Box', sku: 'CB-001', stock: 48,  threshold: 50 },
    { name: 'Macaron Gift Box',        sku: 'MG-004', stock: 12,  threshold: 30 },
    { name: 'Luxury Black Gift Box',   sku: 'LB-011', stock: 7,   threshold: 20 },
  ];

  statusClass(s: string) {
    return { 'Dispatched': 'status-dispatched', 'Processing': 'status-processing', 'Pending': 'status-pending' }[s] ?? '';
  }
}
