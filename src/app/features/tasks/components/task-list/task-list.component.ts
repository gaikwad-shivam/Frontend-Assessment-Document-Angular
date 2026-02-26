import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  tasks: Task[] = [];
  allTasks: Task[] = [];
  searchText: string = '';

  selectedTask: Task | null = null;
  showForm: boolean = false;

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks(): void {
    this.allTasks = this.taskService.getTasks();
    this.tasks = [...this.allTasks];
  }

  openForm(): void {
    this.selectedTask = null;
    this.showForm = true;
  }

  editTask(task: Task): void {
    this.selectedTask = { ...task };
    this.showForm = true;
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete?')) {
      this.taskService.deleteTask(id);
      this.loadTasks();
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.loadTasks();
  }

  filterTasks(): void {
    const value = this.searchText.toLowerCase();

    this.tasks = this.allTasks.filter(task =>
      task.assignedTo.toLowerCase().includes(value) ||
      task.status.toLowerCase().includes(value) ||
      task.priority.toLowerCase().includes(value) ||
      task.description.toLowerCase().includes(value)
    );
  }
}