from django.db import models


class Client(models.Model):
    name = models.CharField('nome', max_length=200)
    email = models.EmailField('e-mail', blank=True, null=True)
    phone = models.CharField('telefone', max_length=20, blank=True, null=True)
    document = models.CharField('documento', max_length=20, blank=True, null=True)
    active = models.BooleanField('ativo', default=True)
    created_at = models.DateTimeField('criado em', auto_now_add=True)
    updated_at = models.DateTimeField('atualizado em', auto_now=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name