import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DataViewModule } from 'primeng/dataview';
import { TagModule } from 'primeng/tag';
import { AuthStore } from '../../core/auth/auth.store';
import { AuthService } from '../../core/auth/auth.service';
import { Project } from '../../shared/models/project.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    DataViewModule,
    TagModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private readonly authStore = inject(AuthStore);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Mock data - replace with real API call later
  projects = signal<Project[]>([
    {
      id: '1',
      name: 'TaskFlow Development',
      description: 'Main project for TaskFlow app development',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-03-10'),
      ownerId: 'user1',
      memberCount: 3,
      taskCount: 24,
      status: 'active',
    },
    {
      id: '2',
      name: 'Marketing Campaign',
      description: 'Q1 marketing initiatives',
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date('2024-03-08'),
      ownerId: 'user1',
      memberCount: 5,
      taskCount: 18,
      status: 'active',
    },
    {
      id: '3',
      name: 'Legacy System Migration',
      description: 'Migrate from old system to new platform',
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-02-28'),
      ownerId: 'user1',
      memberCount: 8,
      taskCount: 45,
      status: 'archived',
    },
  ]);

  protected readonly user = this.authStore.user;
  protected readonly totalProjects = computed(() => this.projects().length);
  protected readonly activeProjects = computed(() =>
    this.projects().filter(p => p.status === 'active').length
  );

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  createProject(): void {
    // TODO: Open create project modal
    console.log('Create project clicked');
  }

  openProject(project: Project): void {
    // Navigate to project board
    this.router.navigate(['/board'], { queryParams: { projectId: project.id } });
  }
}
