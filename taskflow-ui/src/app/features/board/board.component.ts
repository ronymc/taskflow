import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';
import { DragDropModule } from 'primeng/dragdrop';
import { Task, BoardColumn } from '../../shared/models/task.models';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    TagModule,
    AvatarModule,
    DragDropModule,
  ],
  templateUrl: './board.component.html',
  styleUrl: './board.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // Mock project data - replace with route param later
  projectName = signal('TaskFlow Development');

  // Mock board data
  columns = signal<BoardColumn[]>([
    {
      id: 'todo',
      title: 'To Do',
      status: 'todo',
      color: '#f59e0b',
      tasks: [
        {
          id: '1',
          title: 'Setup Angular project',
          description: 'Initialize new Angular 21 project with SSR',
          status: 'todo',
          priority: 'high',
          assigneeId: 'user1',
          assigneeName: 'John Doe',
          createdAt: new Date('2024-03-01'),
          updatedAt: new Date('2024-03-01'),
          tags: ['setup', 'angular'],
        },
        {
          id: '2',
          title: 'Design database schema',
          description: 'Create PostgreSQL schema for users, projects, tasks',
          status: 'todo',
          priority: 'medium',
          createdAt: new Date('2024-03-02'),
          updatedAt: new Date('2024-03-02'),
          tags: ['database', 'design'],
        },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      status: 'in-progress',
      color: '#3b82f6',
      tasks: [
        {
          id: '3',
          title: 'Implement auth system',
          description: 'JWT authentication with Spring Security',
          status: 'in-progress',
          priority: 'high',
          assigneeId: 'user2',
          assigneeName: 'Jane Smith',
          createdAt: new Date('2024-03-03'),
          updatedAt: new Date('2024-03-08'),
          dueDate: new Date('2024-03-15'),
          tags: ['auth', 'security'],
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      status: 'done',
      color: '#10b981',
      tasks: [
        {
          id: '4',
          title: 'Project planning',
          description: 'Complete project requirements and timeline',
          status: 'done',
          priority: 'medium',
          assigneeId: 'user1',
          assigneeName: 'John Doe',
          createdAt: new Date('2024-02-28'),
          updatedAt: new Date('2024-03-05'),
          tags: ['planning'],
        },
      ],
    },
  ]);

  protected readonly totalTasks = computed(() =>
    this.columns().reduce((sum, col) => sum + col.tasks.length, 0)
  );

  onTaskDrop(event: any, targetColumn: BoardColumn): void {
    // TODO: Implement drag & drop logic
    console.log('Task dropped:', event, 'to column:', targetColumn.title);
  }

  createTask(): void {
    // TODO: Open create task modal
    console.log('Create task clicked');
  }

  openTask(task: Task): void {
    // TODO: Open task detail modal
    console.log('Open task:', task.title);
  }

  backToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  getPriorityColor(priority: Task['priority']): "success" | "info" | "warn" | "danger" | "secondary" | "contrast" {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warn';
      case 'low': return 'success';
      default: return 'info';
    }
  }
}
