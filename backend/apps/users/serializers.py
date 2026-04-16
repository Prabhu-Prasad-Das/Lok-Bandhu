from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    department_name = serializers.CharField(source='department.name', read_only=True)
    assigned_issues_count = serializers.IntegerField(read_only=True, default=0)
    
    class Meta:
        model = User
        fields = [
            'id', 'email', 'name', 'role', 'department', 'department_name', 
            'authority_level', 'location', 'latitude', 'longitude', 
            'assigned_issues_count', 'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'department_name', 'assigned_issues_count']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    
    class Meta:
        model = User
        fields = ['email', 'name', 'password', 'role', 'department', 'authority_level']
    
    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    role = serializers.CharField()
