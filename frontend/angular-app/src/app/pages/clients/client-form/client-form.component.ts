import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientService } from '../../../services/client.service';
import { ClientCreatePayload, ClientUpdatePayload } from '../../../models/client';

@Component({
  selector: 'app-client-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './client-form.component.html',
})
export class ClientFormComponent implements OnInit {
  form: FormGroup;
  editing = false;
  clientId = 0;
  loading = false;
  submitting = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.email]],
      phone: [''],
      document: [''],
      active: [true],
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editing = true;
      this.clientId = Number(id);
      this.loading = true;
      this.clientService.getById(this.clientId).subscribe({
        next: (client) => {
          this.form.patchValue({
            name: client.name,
            email: client.email ?? '',
            phone: client.phone ?? '',
            document: client.document ?? '',
            active: client.active,
          });
          this.loading = false;
        },
        error: () => {
          this.error = 'Não foi possível carregar o cliente.';
          this.loading = false;
        },
      });
    }
  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitting = true;
    this.error = '';
    const payload: ClientCreatePayload = {
      name: this.f['name'].value ?? '',
      email: this.f['email'].value || null,
      phone: this.f['phone'].value || null,
      document: this.f['document'].value || null,
      active: this.f['active'].value ?? true,
    };
    const request = this.editing
      ? this.clientService.update(this.clientId, payload as ClientUpdatePayload)
      : this.clientService.create(payload);
    request.subscribe({
      next: () => this.router.navigate(['/clientes']),
      error: () => {
        this.submitting = false;
        this.error = this.editing
          ? 'Não foi possível atualizar o cliente.'
          : 'Não foi possível criar o cliente.';
      },
    });
  }
}