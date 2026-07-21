import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header-component/header-component';
import { FilterComponent } from './filter-component/filter-component';
import { NewTaskComponent } from './new-task-component/new-task-component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, FilterComponent, NewTaskComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo_app_b3');
}
