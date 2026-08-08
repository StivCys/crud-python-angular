from django.contrib import admin

from .models import Client


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'phone', 'active', 'created_at']
    list_filter = ['active']
    search_fields = ['name', 'email', 'phone', 'document']
    list_editable = ['active']