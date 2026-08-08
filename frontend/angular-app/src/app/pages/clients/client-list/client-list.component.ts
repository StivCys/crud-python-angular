import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClientService } from '../../../services/client.service';
import { Client } from '../../../models/client';

@Component({
  selector: 'app-client-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './client-list.component.html',
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  loading = true;
  error = '';

  constructor(private clientService: ClientService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = '';
    this.clientService.getAll().subscribe({
      next: (clients) => {
        this.clients = clients;
        this.loading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar os clientes.';
        this.loading = false;
      },
    });
  }

  deleteClient(client: Client) {
    if (!confirm(`Excluir o cliente "${client.name}"?`)) return;
    this.clientService.delete(client.id).subscribe({
      next: () => {
        this.clients = this.clients.filter((c) => c.id !== client.id);
      },
      error: () => {
        this.error = 'Não foi possível excluir o cliente.';
      },
    });
  }
}