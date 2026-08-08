import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientService } from '../../../services/client.service';
import { Client } from '../../../models/client';

@Component({
  selector: 'app-client-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './client-detail.component.html',
})
export class ClientDetailComponent implements OnInit {
  client: Client | null = null;
  loading = true;
  error = '';

  constructor(
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.clientService.getById(id).subscribe({
      next: (client) => {
        this.client = client;
        this.loading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar o cliente.';
        this.loading = false;
      },
    });
  }

  deleteClient() {
    if (!this.client) return;
    if (!confirm(`Excluir o cliente "${this.client.name}"?`)) return;
    this.clientService.delete(this.client.id).subscribe({
      next: () => this.router.navigate(['/clientes']),
      error: () => {
        this.error = 'Não foi possível excluir o cliente.';
      },
    });
  }
}