import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './task-board.html',
  styleUrl: './task-board.css'
})
export class TaskBoardComponent {
  taskForm: FormGroup;
  tasks = {
    todo: [] as any[],
    inProgress: [] as any[],
    done: [] as any[]
  };

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['']
    });
  }

  addTask() {
    const title = this.taskForm.value.title.trim();
    if (title) {
      this.tasks.todo.push({ title, editing: false });
      this.taskForm.reset();
    }
  }

  editTask(task: any) {
    task.editing = !task.editing;
  }

  deleteTask(column: 'todo' | 'inProgress' | 'done', task: any) {
    this.tasks[column] = this.tasks[column].filter(t => t !== task);
  }

  moveTask(from: 'todo' | 'inProgress' | 'done', to: 'todo' | 'inProgress' | 'done', task: any) {
    this.deleteTask(from, task);
    this.tasks[to].push(task);
  }
}
