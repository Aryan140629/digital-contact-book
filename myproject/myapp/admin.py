from django.contrib import admin
from .models import Contact, Category

# This tells Django to show your Contact Book in the Admin panel
admin.site.register(Contact)
admin.site.register(Category)