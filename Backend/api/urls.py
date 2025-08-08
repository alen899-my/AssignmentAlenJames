from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from .views import display_user,all_doctors,create_appointment,all_appointments
urlpatterns=[
    path('login/',TokenObtainPairView.as_view(),name="token_geting"),
    path('token/refresh/',TokenRefreshView.as_view(),name="token_refreshing"),
    path('user/',display_user,name="display_user"),
    path('doctors/',all_doctors,name="all_doctors"),
    path('appointment/create',create_appointment,name="create_appointment"),
    path('appointments/',all_appointments,name="all_appointments"),
]