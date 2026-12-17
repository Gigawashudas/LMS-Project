from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import PasswordResetForm

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'password',
            'first_name',
            'last_name',
        ]

    def create(self, validated_data):
        password = validated_data.pop('password')

        user = User(**validated_data)
        user.set_password(password)
        user.save()

        return user


class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'phone',
            'bio',
            'avatar',
            'date_joined',
        ]

        read_only_fields = [
            'id',
            'username',
            'role',
            'date_joined',
        ]


class ForgotPasswordSerializer(serializers.Serializer):

    email = serializers.EmailField()

    def save(self):
        form = PasswordResetForm(
            data={"email": self.validated_data["email"]}
        )

        if form.is_valid():
            form.save(
                request=self.context.get("request"),
                use_https=False,
                domain_override="localhost:5173",
                email_template_name="accounts/password_reset_email.txt",
                html_email_template_name="accounts/password_reset_email.html",
                subject_template_name="accounts/password_reset_subject.txt",
            )
