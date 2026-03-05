import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for ngModel
import { BookService } from '../../services/book';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-list.html'
})
export class BookListComponent implements OnInit {
  // Fix: Make service public so HTML can see it
  public service = inject(BookService); 
  private title = inject(Title);
  private meta = inject(Meta);

  // Fix: Define properties for Search and Filters
  searchTerm = signal('');
  books = signal<any[]>([]);

  // Fix: Create the filtered list for the search bar
  filteredBooks = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.books().filter(b => 
      b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term)
    );
  });

  ngOnInit() {
    this.title.setTitle('LMS Catalog - Search');
    this.meta.updateTag({ name: 'description', content: 'Search books via SSR' });
    
    // Load initial data
    this.service.getBooks().subscribe((data: any[]) => {
      this.books.set(data);
    });
  }

  // Fix: Add the missing toggleStatus function
  toggleStatus(book: any) {
    book.status = book.status === 'Available' ? 'Issued' : 'Available';
  }
}
