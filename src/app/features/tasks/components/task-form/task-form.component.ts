import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'] 
})
export class TaskFormComponent implements OnChanges {

  @Input() task: Task | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  formData: Task = {
    id: 0,
    assignedTo: '',
    status: '',
    priority: '',
    dueDate: '',
    description: ''
  };

  constructor(private taskService: TaskService) {}

  ngOnChanges(): void {
    if (this.task) {
      this.formData = { ...this.task };
    }
  }

  save(): void {
    if (this.formData.id) {
      this.taskService.updateTask(this.formData);
    } else {
      this.taskService.addTask(this.formData);
    }
    this.saved.emit();
  }

  cancel(): void {
    this.cancelled.emit();
  }
}