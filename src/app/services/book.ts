import { Injectable, signal } from '@angular/core';
import { of, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookService {
  // Fix: Add userRole signal for the "Logged in as" header
  userRole = signal<'Admin' | 'Student'>('Student');

  getBooks(): Observable<any[]> {
    const data = [
      { id: 1, title: 'Angular SSR Guide', author: 'FST Lab', status: 'Available' },
      { id: 2, title: 'SEO Best Practices', author: 'Google', status: 'Available' },
      { id: 3, title: 'TypeScript Deep Dive', author: 'Anders', status: 'Issued' }
    ];
    return of(data);
  }
}
