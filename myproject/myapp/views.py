from rest_framework import viewsets
from rest_framework.filters import SearchFilter

from django.http import HttpResponse

from .models import Contact, Category
from .serializers import ContactSerializer, CategorySerializer


class ContactViewSet(viewsets.ModelViewSet):

    queryset = Contact.objects.all()
    serializer_class = ContactSerializer

    filter_backends = [SearchFilter]
    search_fields = ['name', 'phone', 'email']


class CategoryViewSet(viewsets.ModelViewSet):

    queryset = Category.objects.all()
    serializer_class = CategorySerializer


def export_contacts(request):

    contacts = Contact.objects.all()

    response = HttpResponse(
        content_type='text/plain'
    )

    response['Content-Disposition'] = (
        'attachment; filename="contacts.txt"'
    )

    for c in contacts:

        response.write(
            f"{c.name} - {c.phone} - {c.email}\n"
        )

    return response