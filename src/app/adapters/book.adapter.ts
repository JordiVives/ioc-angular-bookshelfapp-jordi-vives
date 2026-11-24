import { BookApi } from "../models/book-api";
import { Book } from "../models/book";

export function adaptBook(book : BookApi): Book {

    return{
        id: book.id,
        title: book.title.trim(),
        description: book.description.trim(),
        author: book.author.trim(),
        category: book.category.trim(),
        publishedDate: new Date(book.publishedDate),
        numberOfPages: Number(book.numberOfPages),
        isRead: book.isRead
    }

}