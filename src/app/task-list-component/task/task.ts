import { Component, input } from '@angular/core';
import { TaskInterface } from '../../shared/models/task-interface';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  task = input.required<TaskInterface>();
}
