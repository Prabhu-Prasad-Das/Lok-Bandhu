# Quick Reference - Three-Tier User System

## User Types at a Glance

| Type | Role Value | Authority Level | Badge | Landing Page |
|------|-----------|----------------|-------|--------------|
| **Citizen** | `PUBLIC` | `null` | 🟢 Green | `/loksabha` |
| **Official** | `ADMIN` | `1` or `2` | 🔵 Blue | `/dashboard` |
| **Admin** | `ADMIN` | `3` | 🟣 Purple | `/dashboard` |

---

## Backend API Endpoints

### User Management
```
POST   /api/users/login              - Login (all users)
POST   /api/users/register           - Register (all users)
GET    /api/users/me                 - Get current user
```

### Issue Management
```
GET    /api/issues/                  - List issues
POST   /api/issues/                  - Create issue (citizens)
PATCH  /api/issues/<id>/status/      - Update status (officials/admins)
```

### Admin Endpoints (Officials & Admins)
```
GET    /api/admin/issues/            - Get assigned issues
GET    /api/admin/dashboard/         - Get dashboard stats
```

### Admin-Only Endpoints (Level 3 Only)
```
GET    /api/admin/officials/         - List all officials
POST   /api/admin/officials/         - Create official
GET    /api/admin/officials/<id>/    - Get official
PATCH  /api/admin/officials/<id>/    - Update official
DELETE /api/admin/officials/<id>/    - Delete official
```

### Department Endpoints
```
GET    /api/departments/             - List departments
```

---

## Frontend Routes

```javascript
/                      → Redirect to /login
/login                 → Login page
/loksabha              → Citizen portal
/dashboard             → Official/Admin dashboard
/profile               → Profile settings
/analysis              → Analytics page
/admin-management      → Admin management (Level 3 only)
```

---

## User Object Structure

```javascript
{
  id: 1,
  email: "user@example.com",
  name: "John Doe",
  role: "ADMIN",                    // "PUBLIC" or "ADMIN"
  department: 1,                    // Department ID
  department_name: "Sanitation",    // Department name (read-only)
  authority_level: 2,               // 1, 2, or 3 (null for citizens)
  created_at: "2024-01-01T00:00:00Z"
}
```

---

## Role Check Functions

### Frontend (JavaScript)
```javascript
// Check if user is citizen
const isCitizen = (user) => user.role === "PUBLIC";

// Check if user is official (any level)
const isOfficial = (user) => user.role === "ADMIN";

// Check if user is admin (level 3)
const isAdmin = (user) => user.role === "ADMIN" && user.authority_level === 3;

// Get display name
const getUserRoleDisplay = (role, level) => {
  if (role === "PUBLIC") return "Citizen";
  if (role === "ADMIN") {
    if (level === 3) return "Admin";
    return "Official";
  }
  return "User";
};

// Get position name
const getPositionName = (level) => {
  const positions = {
    1: "Junior Officer",
    2: "Senior Officer",
    3: "Department Head"
  };
  return positions[level] || `Level ${level} Officer`;
};
```

### Backend (Python)
```python
# Check if user is admin (level 3)
user.is_admin  # Property on User model

# Check if user is official
user.role == 'ADMIN'

# Check if user is citizen
user.role == 'PUBLIC'

# Check authority level
user.authority_level == 3  # Admin
user.authority_level == 2  # Senior Officer
user.authority_level == 1  # Junior Officer
```

---

## Permission Decorators

### Backend
```python
from apps.issues.permissions import IsAdmin

# Require official/admin role
@permission_classes([IsAdmin])
def my_view(request):
    pass

# Require level 3 admin
@permission_classes([IsAdmin])
def admin_only_view(request):
    if request.user.authority_level != 3:
        return Response({'error': 'Forbidden'}, status=403)
    # ... rest of view
```

---

## Common UI Patterns

### Role Badge Component
```jsx
<span className={`px-2 py-1 rounded-full text-xs font-semibold ${
  user.role === "ADMIN" 
    ? user.authority_level === 3 
      ? "bg-purple-500/20 text-purple-400"  // Admin
      : "bg-blue-500/20 text-blue-400"      // Official
    : "bg-green-500/20 text-green-400"      // Citizen
}`}>
  {getUserRoleDisplay(user.role, user.authority_level)}
</span>
```

### Conditional Menu Item
```jsx
{user && user.role === "ADMIN" && user.authority_level === 3 && (
  <button onClick={() => navigate("/admin-management")}>
    Manage Officials
  </button>
)}
```

### Login Redirect Logic
```javascript
if (res.user.role === "ADMIN") {
  navigate("/dashboard");
} else {
  navigate("/loksabha");
}
```

---

## Database Schema

### User Model Fields
```python
email              CharField (unique)
name               CharField
role               CharField (choices: PUBLIC, ADMIN)
department         ForeignKey (Department, nullable)
authority_level    IntegerField (nullable, 1-3)
is_active          BooleanField
is_staff           BooleanField
created_at         DateTimeField
updated_at         DateTimeField
```

### Department Model Fields
```python
name               CharField (unique)
created_at         DateTimeField
updated_at         DateTimeField
```

---

## API Request Examples

### Login
```javascript
POST /api/users/login
{
  "email": "admin@gov.in",
  "password": "password123",
  "role": "ADMIN"  // "CITIZEN", "GOVT", or "ADMIN"
}

Response:
{
  "user": { ... },
  "access": "jwt_token",
  "refresh": "refresh_token"
}
```

### Create Official (Admin Only)
```javascript
POST /api/admin/officials/
Headers: { Authorization: "Bearer <token>" }
{
  "name": "John Doe",
  "email": "john@gov.in",
  "password": "password123",
  "department": 1,
  "authority_level": 2
}
```

### Update Official (Admin Only)
```javascript
PATCH /api/admin/officials/5/
Headers: { Authorization: "Bearer <token>" }
{
  "name": "John Smith",
  "authority_level": 3
}
```

### Update Issue Status (Official/Admin)
```javascript
PATCH /api/issues/10/status/
Headers: { Authorization: "Bearer <token>" }
{
  "status": "IN_PROGRESS"
}
```

---

## Status Values

### Issue Status
```
REPORTED      - Initial state
ASSIGNED      - Assigned to official
IN_PROGRESS   - Being worked on
RESOLVED      - Completed
ESCALATED     - Escalated to higher level
```

---

## Color Scheme

### Role Colors
```css
Citizen:  bg-green-500/20 text-green-400
Official: bg-blue-500/20 text-blue-400
Admin:    bg-purple-500/20 text-purple-400
```

### Status Colors
```css
Reported:    bg-gray-700 text-gray-300
Assigned:    bg-gray-700 text-gray-300
In Progress: bg-yellow-500/20 text-yellow-400
Resolved:    bg-green-500/20 text-green-400
Escalated:   bg-red-500/20 text-red-400
```

### Department Colors
```css
Department:  bg-blue-500/20 text-blue-400
Level:       bg-orange-500/20 text-orange-400
Priority:    bg-purple-500/20 text-purple-400
```

---

## Environment Setup

### Backend
```bash
cd backend
source venv/bin/activate  # or: ./venv/bin/activate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Create Superuser (Admin)
```bash
cd backend
./venv/bin/python manage.py createsuperuser
# This creates a level 3 admin automatically
```

---

## Common Tasks

### Add New Official via Admin Panel
1. Login as level 3 admin
2. Go to Dashboard
3. Click profile dropdown
4. Click "Manage Officials"
5. Click "+ Add Official"
6. Fill form and submit

### Check User Permissions
```javascript
// Frontend
const canManageOfficials = user?.role === "ADMIN" && user?.authority_level === 3;
const canEditIssues = user?.role === "ADMIN";
const canReportIssues = user?.role === "PUBLIC";
```

### Debug User Role
```javascript
// Frontend console
console.log("User:", useUserStore.getState().user);

// Backend shell
python manage.py shell
>>> from apps.users.models import User
>>> user = User.objects.get(email="admin@gov.in")
>>> print(f"Role: {user.role}, Level: {user.authority_level}")
```

---

## Troubleshooting

### Issue: "Manage Officials" not showing
- Check: `user.role === "ADMIN"` ✓
- Check: `user.authority_level === 3` ✓
- Check: User object loaded in store ✓

### Issue: Can't create officials
- Check: Backend endpoint `/api/admin/officials/` exists ✓
- Check: User has level 3 authority ✓
- Check: JWT token in request headers ✓
- Check: Department ID is valid ✓

### Issue: Reporter column still showing
- Check: Dashboard.jsx updated ✓
- Check: `colSpan` changed from 9 to 8 ✓
- Check: Mobile cards updated ✓
- Clear browser cache and reload

### Issue: Root URL not redirecting
- Check: App.jsx has `<Navigate to="/login" replace />` ✓
- Check: Route path is `"/"` with `index: true` ✓

---

## Testing Credentials

Create test users with these commands:

```python
# Backend shell
python manage.py shell

from apps.users.models import User
from apps.departments.models import Department

# Create department
dept = Department.objects.create(name="Sanitation")

# Create citizen
User.objects.create_user(
    email="citizen@test.com",
    password="test123",
    name="Test Citizen",
    role="PUBLIC"
)

# Create official (level 1)
User.objects.create_user(
    email="official@test.com",
    password="test123",
    name="Test Official",
    role="ADMIN",
    department=dept,
    authority_level=1
)

# Create admin (level 3)
User.objects.create_user(
    email="admin@test.com",
    password="test123",
    name="Test Admin",
    role="ADMIN",
    department=dept,
    authority_level=3
)
```

---

This quick reference provides all the essential information for working with the three-tier user system.
