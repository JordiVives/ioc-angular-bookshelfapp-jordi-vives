import { Component, inject, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AsyncValidatorFn } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { CreateBookApi } from '../../models/book-api';
import { BookService } from '../../services/book.service';
import { timer, switchMap, map, catchError, of } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-book-form',
  styleUrl: './book-form.component.scss',
  templateUrl: './book-form.component.html',
})
export class BookForm {

  private bookService = inject(BookService);

  private duplicateTitleValidator(): AsyncValidatorFn {
    return control => {
      return timer(300).pipe(
        switchMap(() =>
          this.bookService.checkDuplicateTitle(control.value)),
        map(exists => {
          console.log('Existeix el llibre:', exists);
          return exists ? { duplicateTitle: true } : null;
        }),
        catchError(() => of({ validationError: true }))
      );
    };
  }

  bookForm = new FormGroup({
  title: new FormControl('', {nonNullable: true, validators: Validators.required, asyncValidators: this.duplicateTitleValidator()}),
  description: new FormControl('', {nonNullable: true, validators: Validators.required}),
  author: new FormControl('', {nonNullable: true, validators: Validators.required}),
  category: new FormControl('', {nonNullable: true, validators: Validators.required}),
  publishedDate: new FormControl('', {nonNullable: true, validators: Validators.required}),
  numberOfPages: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
  isRead: new FormControl<boolean | null>(null, Validators.required)
});

  categories = [
    'Fantasia',
    'Ciència-ficció',
    'Terror',
    'Novel·la històrica',
    'Misteri',
    'Distopia'
  ];

  bookCreated = output<CreateBookApi>();

  onSubmit() {
  if (this.bookForm.valid) {
    const dades = this.bookForm.getRawValue();

    this.bookCreated.emit({
      ...dades,
      title: dades.title.trim(),
      numberOfPages: dades.numberOfPages!,
      isRead: dades.isRead!
    });
  }
}

}
