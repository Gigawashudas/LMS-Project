from rest_framework import serializers
from .models import Category, Course, Enrollment


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = '__all__'
        read_only_fields = ['instructor', 'created_at', 'updated_at']


class EnrollmentSerializer(serializers.ModelSerializer):

    course_title = serializers.CharField(
        source='course.title',
        read_only=True
    )

    class Meta:
        model = Enrollment
        fields = [
            'id',
            'course',
            'course_title',
            'enrolled_at',
        ]

        read_only_fields = [
            'student',
            'enrolled_at',
        ]