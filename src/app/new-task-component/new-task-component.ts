import { Component, ElementRef, viewChild, inject } from '@angular/core';
import { Teaser } from '../shared/components/teaser/teaser';
import { Button } from '../shared/components/button/button';
import { TaskService } from '../services/task-service';

@Component({
  selector: 'app-new-task-component',
  imports: [Teaser, Button],
  templateUrl: './new-task-component.html',
  styleUrl: './new-task-component.css',
})
export class NewTaskComponent {
  taskService = inject(TaskService);
  taskInput = viewChild<ElementRef<HTMLInputElement>>('taskInput');

  addNewTask() {
    const taskName = this.taskInput()!.nativeElement.value;
    this.taskService.addNewTask(taskName);
    this.taskInput()!.nativeElement.value = '';
  }
}
