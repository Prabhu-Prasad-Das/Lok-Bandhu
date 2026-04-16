from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from apps.issues.models import Issue
from apps.issues.serializers import IssueSerializer
from apps.issues.permissions import IsAdmin
from apps.users.models import User
from apps.users.serializers import UserSerializer

class AdminAssignedIssuesView(generics.ListAPIView):
    serializer_class = IssueSerializer
    permission_classes = [IsAdmin]
    
    def get_queryset(self):
        return Issue.objects.filter(current_authority=self.request.user)

@api_view(['GET'])
@permission_classes([IsAdmin])
def admin_dashboard(request):
    user = request.user
    
    # Get statistics
    total_assigned = Issue.objects.filter(current_authority=user).count()
    in_progress = Issue.objects.filter(current_authority=user, status='IN_PROGRESS').count()
    resolved = Issue.objects.filter(current_authority=user, status='RESOLVED').count()
    pending = Issue.objects.filter(current_authority=user, status__in=['REPORTED', 'ASSIGNED']).count()
    
    return Response({
        'total_assigned': total_assigned,
        'in_progress': in_progress,
        'resolved': resolved,
        'pending': pending,
    })

@api_view(['GET'])
@permission_classes([IsAdmin])
def analytics_data(request):
    """Get analytics data for maps and charts"""
    from django.db.models import Count
    from datetime import datetime
    
    # Get all issues with location data for map
    issues = Issue.objects.filter(
        latitude__isnull=False,
        longitude__isnull=False
    ).values(
        'id', 'title', 'description', 'issue_type', 
        'latitude', 'longitude', 'priority_score', 'status'
    )
    
    # Get issues by category over years for chart
    issues_by_year = Issue.objects.extra(
        select={'year': "strftime('%%Y', created_at)"}
    ).values('year', 'issue_type').annotate(count=Count('id')).order_by('year')
    
    # Transform data for chart
    chart_data = {}
    for item in issues_by_year:
        year = int(item['year'])
        issue_type = item['issue_type']
        count = item['count']
        
        if year not in chart_data:
            chart_data[year] = {'year': year}
        
        chart_data[year][issue_type] = count
    
    chart_list = list(chart_data.values())
    
    return Response({
        'map_data': list(issues),
        'chart_data': chart_list,
    })

@api_view(['GET', 'POST'])
@permission_classes([IsAdmin])
def manage_officials(request):
    # Only allow level 3 admins (super admins) to manage officials
    if request.user.authority_level != 3:
        return Response(
            {'error': 'Only super admins can manage officials'},
            status=status.HTTP_403_FORBIDDEN
        )
    
    if request.method == 'GET':
        # Get all officials grouped by department with problem counts
        from django.db.models import Count
        
        officials = User.objects.filter(role='ADMIN').select_related('department').annotate(
            assigned_issues_count=Count('assigned_issues')
        ).order_by('department', 'authority_level')
        
        serializer = UserSerializer(officials, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        # Create new official
        data = request.data.copy()
        data['role'] = 'ADMIN'  # Force role to be ADMIN
        
        serializer = UserSerializer(data=data)
        if serializer.is_valid():
            user = User.objects.create_user(
                email=data['email'],
                password=data['password'],
                name=data['name'],
                role='ADMIN',
                department_id=data.get('department'),
                authority_level=data.get('authority_level', 1),
                location=data.get('location'),
                latitude=data.get('latitude'),
                longitude=data.get('longitude')
            )
            return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAdmin])
def get_departments_with_officials(request):
    """Get all departments with their officials and problem counts"""
    # Only allow level 3 admins (super admins)
    if request.user.authority_level != 3:
        return Response(
            {'error': 'Only super admins can access this'},
            status=status.HTTP_403_FORBIDDEN
        )
    
    from apps.departments.models import Department
    from django.db.models import Count
    
    departments = Department.objects.all()
    
    result = []
    for dept in departments:
        officials = User.objects.filter(
            department=dept,
            role='ADMIN'
        ).order_by('authority_level')
        
        # Manually add assigned_issues_count for each official
        officials_data = []
        for official in officials:
            official_dict = UserSerializer(official).data
            official_dict['assigned_issues_count'] = Issue.objects.filter(current_authority=official).count()
            officials_data.append(official_dict)
        
        dept_data = {
            'id': dept.id,
            'name': dept.name,
            'officials': officials_data
        }
        result.append(dept_data)
    
    return Response(result)

@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([IsAdmin])
def manage_official_detail(request, pk):
    # Only allow level 3 admins to manage officials
    if request.user.authority_level != 3:
        return Response(
            {'error': 'Only super admins can manage officials'},
            status=status.HTTP_403_FORBIDDEN
        )
    
    try:
        official = User.objects.get(pk=pk, role='ADMIN')
    except User.DoesNotExist:
        return Response({'error': 'Official not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = UserSerializer(official)
        return Response(serializer.data)
    
    elif request.method == 'PATCH':
        data = request.data.copy()
        
        # Update fields
        if 'name' in data:
            official.name = data['name']
        if 'email' in data:
            official.email = data['email']
        if 'department' in data:
            official.department_id = data['department']
        if 'authority_level' in data:
            official.authority_level = data['authority_level']
        if 'location' in data:
            official.location = data['location']
        if 'latitude' in data:
            official.latitude = data['latitude']
        if 'longitude' in data:
            official.longitude = data['longitude']
        if 'password' in data and data['password']:
            official.set_password(data['password'])
        
        official.save()
        return Response(UserSerializer(official).data)
    
    elif request.method == 'DELETE':
        official.delete()
        return Response({'message': 'Official deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
