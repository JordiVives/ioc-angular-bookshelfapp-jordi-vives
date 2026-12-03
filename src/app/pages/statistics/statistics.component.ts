import { Component, inject, signal } from '@angular/core';
import { BookService } from '../../services/book.service';

@Component({
  imports: [],
  selector: 'app-statistics',
  styleUrl: './statistics.component.scss',
  templateUrl: './statistics.component.html',
})
export class Statistics {

bookService = inject(BookService);

totalBooks = signal<number>(0);
readBooks = signal<number>(0);
percentage = signal<number>(0);

ngOnInit(){
  this.bookService.getBooks().subscribe(books =>{
    this.totalBooks.set(books.length);
    this.readBooks.set(books.filter(book => book.isRead === true).length);
    if(this.totalBooks()>0){
      this.percentage.set((this.readBooks()/this.totalBooks())*100);
    }
  })
}

}
