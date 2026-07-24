import { Component, input, inject } from '@angular/core';
import { TaskInterface } from '../../shared/models/task-interface';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  taskService = inject(TaskService);
  task = input.required<TaskInterface>();

  toggleTaskStatus() {
    this.task().checked = !this.task().checked;
    if (this.task().status === 'complete') {
      this.task().status = 'incomplete';
    } else {
      this.task().status = 'complete';
    }
    this.taskService.updateTask(this.task());
  }
}
