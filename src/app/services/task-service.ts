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

  addNewTask(todo: string) {
    const newTask = {
      id: this.taskList.length + 1,
      name: todo,
      status: 'incomplete',
      checked: false,
    };
    this.taskList.push(newTask);
  }

  updateTask(todo: TaskInterface) {
    this.taskList.map((task) => {
      if (task.id === todo.id) {
        return todo;
      }
      return task;
    });
  }
}
