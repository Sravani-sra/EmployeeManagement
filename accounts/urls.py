from django.urls import path

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import (
    RegisterView,
    ProfileView,
    ChangePasswordView,
    LogoutView,
)


urlpatterns = [

    # Register
    path(
        "register/",
        RegisterView.as_view(),
        name="register",
    ),

    # Login
    path(
        "login/",
        TokenObtainPairView.as_view(),
        name="login",
    ),

    # Refresh Token
    path(
        "refresh/",
        TokenRefreshView.as_view(),
        name="refresh",
    ),

    # Profile
    path(
        "profile/",
        ProfileView.as_view(),
        name="profile",
    ),

    # Change Password
    path(
        "change-password/",
        ChangePasswordView.as_view(),
        name="change_password",
    ),

    # Logout
    path(
        "logout/",
        LogoutView.as_view(),
        name="logout",
    ),
]