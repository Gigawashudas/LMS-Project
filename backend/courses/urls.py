from django.urls import path
from .views import (
    CategoryListCreateAPIView,
    CategoryDetailAPIView,
    CourseListCreateAPIView,
    CourseDetailAPIView,
    EnrollmentCreateAPIView,
    MyEnrollmentsAPIView,
)

urlpatterns = [
    path('categories/', CategoryListCreateAPIView.as_view(), name='category-list-create'),
    path('', CourseListCreateAPIView.as_view(), name='course-list-create'),
    path('<int:pk>/', CourseDetailAPIView.as_view(), name='course-detail'),
    path('enroll/', EnrollmentCreateAPIView.as_view(), name='enroll-course'),
    path('my-enrollments/', MyEnrollmentsAPIView.as_view(), name='my-enrollments'),
    path('categories/<int:pk>/',CategoryDetailAPIView.as_view(),name='category-detail'),
]