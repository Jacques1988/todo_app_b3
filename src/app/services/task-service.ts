import { Injectable, signal } from '@angular/core';
import { tasks } from '../shared/data/tasks';
import { TaskInterface } from '../shared/models/task-interface';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  taskList = tasks;
  tasks = signal<TaskInterface[]>(this.taskList);

  getAllTasks() {
    return this.tasks;
  }
}
