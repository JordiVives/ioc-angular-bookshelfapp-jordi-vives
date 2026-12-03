import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { API_BASE_URL } from '../config/api.config';
import { map } from 'rxjs';
import { BookApi, CreateBookApi } from '../models/book-api';
import { adaptBook } from '../adapters/book.adapter';
import { HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: "root"
})

export class BookService {
    private http = inject(HttpClient);

    getBooks(searchTitle: string = '', selectedCategory: string = ''){
        let params = new HttpParams();

        if (selectedCategory) {
            params = params.set('category', selectedCategory);
        }
        if (searchTitle.trim()) {
            params = params.set('title:contains', searchTitle.trim());
        }

        return this.http.get<BookApi[]>(API_BASE_URL+"/books", {params}).pipe(map(books => books.map(adaptBook)));
    }

    addBook(book : CreateBookApi){
        return this.http.post<BookApi>(API_BASE_URL+"/books", book).pipe(map(adaptBook));
    }

    checkDuplicateTitle(title: string) {
        return this.getBooks().pipe(
            map(books => books.some(book =>
            book.title.trim().toLowerCase() === title.trim().toLowerCase()))
        );
    }

    getBookById(id: string){
        return this.http.get<BookApi>(API_BASE_URL+'/books/'+id).pipe(map(adaptBook));
    }
}



