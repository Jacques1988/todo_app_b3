import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header-component/header-component';
import { FilterComponent } from './filter-component/filter-component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, FilterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo_app_b3');
}
