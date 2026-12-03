import { Component, Input, Output, EventEmitter, inject, ChangeDetectionStrategy} from '@angular/core';
import { Book } from '../../models/book';
import { BookCard } from '../book-card/book-card.component';
import { BookFilterBar } from '../book-filter-bar/book-filter-bar.component';
import { Router } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  imports: [BookCard, BookFilterBar, ScrollingModule],
  selector: 'app-book-list',
  styleUrl: './book-list.component.scss',
  templateUrl: './book-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookList {

  private router = inject(Router);

  @Input({required: true}) books!: Book[];

  @Output() searchRequested = new EventEmitter<{selectedCategory: string, searchTitle: string}>();

  onBookSelected(book: Book) {
    this.router.navigate(['/books', book.id])
  }
  @Input() selectedCategory: string = "";
  @Input() titleToSearch: string = "";
  
  applyFilters(filters: { selectedCategory: string; searchTitle: string }) {
    this.searchRequested.emit(filters);
  }

  foundBooksCount(): number {
    return this.books.length;
  }
}
