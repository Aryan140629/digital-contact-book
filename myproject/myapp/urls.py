from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    ContactViewSet,
    CategoryViewSet,
    export_contacts
)

router = DefaultRouter()

router.register('contacts', ContactViewSet)
router.register('categories', CategoryViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('export/', export_contacts),
]