export interface Client {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  document: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export type ClientCreatePayload = Pick<Client, 'name' | 'email' | 'phone' | 'document' | 'active'>;
export type ClientUpdatePayload = ClientCreatePayload;