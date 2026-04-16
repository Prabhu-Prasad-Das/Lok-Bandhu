from django.urls import path
from . import views

urlpatterns = [
    path('issues/', views.AdminAssignedIssuesView.as_view(), name='admin-issues'),
    path('dashboard/', views.admin_dashboard, name='admin-dashboard'),
    path('analytics/', views.analytics_data, name='analytics-data'),
    path('departments/', views.get_departments_with_officials, name='departments-with-officials'),
    path('officials/', views.manage_officials, name='manage-officials'),
    path('officials/<int:pk>/', views.manage_official_detail, name='manage-official-detail'),
]
