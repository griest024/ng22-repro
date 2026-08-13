import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child } from './child/child';

@Component({
  selector: 'app-root',
  imports: [Child],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng22');

  items = signal(Array(100).fill(null).map((_, i) => i))

  getNewData() {
    this.items.update((v) => v.map((e) => e + 100))
  }
}
