from django.urls import path
from .views import RegisterAPIView, LogoutAPIView, ForgotPasswordAPIView

from django.contrib.auth.views import PasswordResetConfirmView
from .views import ResetPasswordAPIView

from .views import (
    RegisterAPIView,
    LogoutAPIView,
    ForgotPasswordAPIView,
    ResetPasswordAPIView,
    ProfileAPIView,
)

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('register/', RegisterAPIView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('logout/', LogoutAPIView.as_view(), name='logout'),
    path('forgot-password/', ForgotPasswordAPIView.as_view(), name='forgot_password'),
    path('reset/<uidb64>/<token>/', PasswordResetConfirmView.as_view(), name='password_reset_confirm'),
    path('reset-password/', ResetPasswordAPIView.as_view(), name='reset_password'),
    path('profile/', ProfileAPIView.as_view(), name='profile'),
    ]