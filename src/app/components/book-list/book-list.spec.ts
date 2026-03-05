import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookListComponent } from './book-list'; // Fix: Changed BookList to BookListComponent

describe('BookListComponent', () => {
  let component: BookListComponent;
  let fixture: ComponentFixture<BookListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookListComponent] // Fix: Changed to BookListComponent
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Added to trigger initial data binding
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
