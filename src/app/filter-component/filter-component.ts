import { Component, inject } from '@angular/core';
import { Teaser } from '../shared/components/teaser/teaser';
import { Button } from '../shared/components/button/button';
import { TaskService } from '../services/task-service';

@Component({
  selector: 'app-filter-component',
  imports: [Teaser, Button],
  templateUrl: './filter-component.html',
  styleUrl: './filter-component.css',
})
export class FilterComponent {
  taskService = inject(TaskService);
}
