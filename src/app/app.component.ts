import { Component, inject, signal, DestroyRef } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink, Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})

export class App {
  public appName: string = "BookShelfApp";
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  breadCrumb = signal<string>('');

  ngOnInit(){
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef)
    ).subscribe(() => {
        const description = this.activatedRoute.firstChild?.snapshot.data['breadCrumb'];
        this.breadCrumb.set(description);
    });
  }
}