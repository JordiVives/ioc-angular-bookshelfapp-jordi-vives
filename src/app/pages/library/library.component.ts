import { Component, inject, signal } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';
import { BookCard } from '../../components/book-card/book-card.component';

@Component({
  imports: [BookCard],
  selector: 'app-library',
  styleUrl: './library.component.scss',
  templateUrl: './library.component.html',
})
export class Library {

  bookService = inject(BookService);

  books = signal<Book[]>([]);

  ngOnInit(){

    this.bookService.getBooks().subscribe(books => this.books.set(books.filter(book => book.isRead === true)));
    }
  }



