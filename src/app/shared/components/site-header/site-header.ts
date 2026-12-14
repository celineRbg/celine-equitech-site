import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css'
})
export class SiteHeader {

  router = inject(Router);

  get currentRoute(): string {
    return this.router.url;
  }

}