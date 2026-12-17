from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from accounts.models import User
from courses.models import Course, Enrollment
from accounts.permissions import IsAdmin


class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        data = {
            'total_users': User.objects.count(),
            'total_courses': Course.objects.count(),
            'total_enrollments': Enrollment.objects.count(),

            'admin_count': User.objects.filter(role='ADMIN').count(),
            'instructor_count': User.objects.filter(role='INSTRUCTOR').count(),
            'student_count': User.objects.filter(role='STUDENT').count(),
        }

        return Response(data)