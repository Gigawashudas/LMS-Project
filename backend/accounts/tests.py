
from django.test import TestCase
from rest_framework.test import APIRequestFactory, force_authenticate

from .models import User
from .permissions import IsAdmin, IsInstructor, IsStudent

from rest_framework.request import Request


class RolePermissionTests(TestCase):

    def setUp(self):
        self.factory = APIRequestFactory()

        self.admin = User.objects.create_user(
            username="admin_test",
            email="admin_test@example.com",
            password="TestPass123!",
            role="ADMIN"
        )

        self.instructor = User.objects.create_user(
            username="instructor_test",
            email="instructor_test@example.com",
            password="TestPass123!",
            role="INSTRUCTOR"
        )

        self.student = User.objects.create_user(
            username="student_test",
            email="student_test@example.com",
            password="TestPass123!",
            role="STUDENT"
        )

    def check_permission(self, permission_class, user):
        request = self.factory.get("/")
        force_authenticate(request, user=user)

        drf_request = Request(request)
        drf_request._user = user

        permission = permission_class()
        return permission.has_permission(drf_request, None)

    def test_admin_permission(self):
        self.assertTrue(
            self.check_permission(IsAdmin, self.admin)
        )

    def test_instructor_permission(self):
        self.assertTrue(
            self.check_permission(IsInstructor, self.instructor)
        )

    def test_student_permission(self):
        self.assertTrue(
            self.check_permission(IsStudent, self.student)
        )

    def test_student_cannot_access_admin_permission(self):
        self.assertFalse(
            self.check_permission(IsAdmin, self.student)
        )
