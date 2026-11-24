import { Component, signal, inject, DestroyRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Book } from './models/book';
import { BookList } from './components/book-list/book-list.component';
import { BookFilterBar } from './components/book-filter-bar/book-filter-bar.component';
import { BookService } from './services/book.service';
import { CreateBookApi } from './models/book-api';
import { BookForm } from './components/book-form/book-form.component';
import { Subject, switchMap, catchError, of, debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
  imports: [RouterOutlet, BookList, BookFilterBar, BookForm],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})

export class App {
  protected readonly title = signal('ioc-angular-bookshelfapp-jordi-vives');
  public appName: string = "BookShelfApp";
  private bookService = inject(BookService);
  private destroyRef = inject(DestroyRef);
  private readonly historyKey = 'bookshelf-search-history';
  
  books = signal<Book[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  showBookForm = signal(false);

  searchHistory = signal<{
    selectedCategory: string;
    searchTitle: string;
  }[]>([]);

  ngOnInit() {
    this.loadSearchHistory();
    this.loadBooks();

    this.searchSubject.pipe(
      debounceTime(300),

      distinctUntilChanged((anterior, actual) =>
        !this.error() &&
        anterior.searchTitle === actual.searchTitle &&
        anterior.selectedCategory === actual.selectedCategory
      ),

      switchMap(filters => {
        this.error.set(null);

        return this.bookService.getBooks(
          filters.searchTitle,
          filters.selectedCategory
        ).pipe(
          catchError(err => {
            this.error.set("No s'ha pogut completar la cerca");
            return of([]);
          })
        );
      }),

      takeUntilDestroyed(this.destroyRef)

    ).subscribe(books => {
      this.books.set(books);
    });
  }

  loadBooks(){
    this.loading.set(true);
    this.error.set(null);
    this.bookService.getBooks().subscribe({next: books =>{
      this.books.set(books);
      this.loading.set(false);},
      error: err =>{
        this.loading.set(false);
        this.error.set("No s'han pogut carregar els llibres")
      }})
  }

  addBook(nouLlibre: CreateBookApi){
    this.bookService.addBook(nouLlibre).subscribe({
      next: book => {this.books.update(actuals => [...actuals, book]);
      this.showBookForm.set(false);},
      error: err => {this.error.set("No s'ha pogut afegir el llibre");}
    });
  }

  toggleBookForm(){
    this.showBookForm.update(visible => !visible);
  }

  
  searchBooks(filters: {
    selectedCategory: string;
    searchTitle: string;
  }) {
    this.saveSearchHistory(filters);
    this.searchSubject.next(filters);
  }

  private searchSubject = new Subject<{
    selectedCategory: string;
    searchTitle: string;
  }>();

  loadSearchHistory() {
    try {
      const history = localStorage.getItem(this.historyKey);

      if (history) {
        this.searchHistory.set(JSON.parse(history));
      }
    } catch (error) {
      console.error("Error recuperant l'historial", error);
      this.searchHistory.set([]);
    }
  }

  saveSearchHistory(filters: {
    selectedCategory: string;
    searchTitle: string;
  }) {
    if (!filters.searchTitle.trim() && !filters.selectedCategory) {
      return;
    }

    const history = this.searchHistory().filter(item =>
      item.searchTitle !== filters.searchTitle ||
      item.selectedCategory !== filters.selectedCategory
    );

    const updatedHistory = [filters, ...history].slice(0, 5);

    this.searchHistory.set(updatedHistory);

    try {
      localStorage.setItem(
        this.historyKey,
        JSON.stringify(updatedHistory)
      );
    } catch (error) {
      console.error("Error desant l'historial", error);
    }
  }

}