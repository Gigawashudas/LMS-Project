from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Category, Course, Enrollment
from .serializers import CategorySerializer, CourseSerializer, EnrollmentSerializer

from accounts.permissions import IsInstructorOrReadOnly, IsStudent, IsAdminOrReadOnly


class CategoryListCreateAPIView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]


class CourseListCreateAPIView(generics.ListCreateAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [IsInstructorOrReadOnly]

    def get_queryset(self):
        if self.request.user.is_authenticated and self.request.user.role == "INSTRUCTOR":
            return Course.objects.filter(instructor=self.request.user)

        return Course.objects.all()

    def perform_create(self, serializer):
        serializer.save(instructor=self.request.user)


class CourseDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [IsInstructorOrReadOnly]

    def get_queryset(self):
        if (
        self.request.user.is_authenticated
        and self.request.user.role == "INSTRUCTOR"
    ):
            return Course.objects.filter(instructor=self.request.user)

        return Course.objects.all()


class EnrollmentCreateAPIView(generics.CreateAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [IsStudent]

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class MyEnrollmentsAPIView(generics.ListAPIView):

    serializer_class = EnrollmentSerializer
    permission_classes = [IsStudent]

    def get_queryset(self):
        return Enrollment.objects.filter(
            student=self.request.user
        ).select_related('course')


class CategoryDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]