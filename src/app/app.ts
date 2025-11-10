import { Component } from '@angular/core';
import { TaskBoardComponent } from './task-board/task-board';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskBoardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'task-manager';
}
