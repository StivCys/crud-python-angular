from rest_framework import status
from rest_framework.test import APITestCase

from .models import Client


class ClientAPITestCase(APITestCase):
    url = '/api/clients/'

    def make_client(self, **kwargs):
        payload = {'name': 'João Silva', 'email': 'joao@email.com', 'phone': '99999-9999'}
        payload.update(kwargs)
        return self.client.post(self.url, payload, format='json')

    def test_create_client(self):
        response = self.make_client()
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['name'], 'João Silva')
        self.assertEqual(response.data['active'], True)

    def test_list_clients(self):
        self.make_client()
        self.make_client(name='Maria Souza', email='maria@email.com')
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    def test_retrieve_client_by_id(self):
        created = self.make_client()
        response = self.client.get(f"{self.url}{created.data['id']}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['email'], 'joao@email.com')

    def test_update_client(self):
        created = self.make_client()
        response = self.client.put(
            f"{self.url}{created.data['id']}/",
            {'name': 'João Editado', 'email': 'joao@email.com', 'active': False},
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], 'João Editado')
        self.assertEqual(response.data['active'], False)

    def test_delete_client(self):
        created = self.make_client()
        response = self.client.delete(f"{self.url}{created.data['id']}/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Client.objects.filter(id=created.data['id']).exists())

    def test_name_is_required(self):
        response = self.client.post(self.url, {'email': 'joao@email.com'}, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('name', response.data)

    def test_invalid_email_is_rejected(self):
        response = self.make_client(email='email-invalido')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('email', response.data)