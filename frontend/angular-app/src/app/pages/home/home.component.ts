import { Component, inject, signal } from '@angular/core';

import { HealthService } from '../../services/health.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private readonly healthService = inject(HealthService);

  readonly status = signal<string>('verificando...');
  readonly error = signal<string | null>(null);

  constructor() {
    this.healthService.checkHealth().subscribe({
      next: (response) => this.status.set(response.status),
      error: (err) => this.error.set(`Falha de conexão: ${err.status ?? err.message}`),
    });
  }
}