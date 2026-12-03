import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';
import { of, switchMap } from 'rxjs';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-book-info-page',
  styleUrl: './book-info-page.component.scss',
  templateUrl: './book-info-page.component.html',
})
export class BookInfoPage {

  private activatedRoute = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book = signal<Book | null>(null);
  selectedTab = signal<string>('description');
  router = inject(Router);

  ngOnInit(){
    this.activatedRoute.paramMap.pipe(
      switchMap(params =>{
        const id = params.get('id');
        if(id){
          return this.bookService.getBookById(id);
        } else{
          return of(null);
        }
      })
    ).subscribe(book =>{
      this.book.set(book);
    });
    
    this.activatedRoute.queryParamMap.subscribe(params=>{
      const tab = params.get('tab');
      this.selectedTab.set(tab === 'description' || tab === 'info' ? tab : 'description')
    })
  }

  changeTab(tab: string){
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: {tab}
    });
  }

}



