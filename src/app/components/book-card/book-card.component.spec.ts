import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookCard } from './book-card.component';
import { Book } from '../../models/book';

describe('BookCard', () => {
  let component: BookCard;
  let fixture: ComponentFixture<BookCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCard]
    }).compileComponents();

    fixture = TestBed.createComponent(BookCard);
    component = fixture.componentInstance;

    const book: Book = {
      id: '1',
      title: 'Llibre de prova',
      description: 'Descripció de prova',
      author: 'Autor de prova',
      category: 'Fantasia',
      publishedDate: new Date('2020-01-01'),
      numberOfPages: 200,
      isRead: false
    };

    fixture.componentRef.setInput('book', book);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});