# User Flow Guide - Three-Tier System

## User Types & Access Levels

### 1. Citizen (PUBLIC)
**Role**: `PUBLIC`  
**Authority Level**: `null`  
**Badge Color**: 🟢 Green

#### Capabilities:
- Report new issues
- View their own submissions
- Track issue status
- Access citizen portal

#### Login Flow:
```
Login Page → Select "Citizen" → Enter credentials → Redirected to /loksabha
```

#### UI Access:
- ✅ Lok Sabha (Citizen Portal)
- ✅ Profile Settings
- ❌ Dashboard
- ❌ Analytics
- ❌ Manage Officials

---

### 2. Official (ADMIN Level 1-2)
**Role**: `ADMIN`  
**Authority Level**: `1` (Junior) or `2` (Senior)  
**Badge Color**: 🔵 Blue

#### Capabilities:
- View assigned issues
- Update issue status
- View all issues (read-only)
- Access analytics
- Manage their profile

#### Login Flow:
```
Login Page → Select "Official" → Enter credentials → Redirected to /dashboard
```

#### UI Access:
- ✅ Dashboard (My Assigned Issues + All Issues)
- ✅ Analytics
- ✅ Profile Settings
- ❌ Manage Officials
- ❌ Lok Sabha

#### Dashboard Features:
- **My Assigned Issues Tab**: Can edit status (dropdown)
- **All Issues Tab**: Read-only view
- Stats cards showing their performance
- Filter by category/status

---

### 3. Admin (ADMIN Level 3)
**Role**: `ADMIN`  
**Authority Level**: `3` (Department Head)  
**Badge Color**: 🟣 Purple

#### Capabilities:
- All Official capabilities +
- Manage other officials (CRUD)
- View system-wide analytics
- Department management

#### Login Flow:
```
Login Page → Select "Admin" → Enter credentials → Redirected to /dashboard
```

#### UI Access:
- ✅ Dashboard (My Assigned Issues + All Issues)
- ✅ Analytics
- ✅ Profile Settings
- ✅ **Manage Officials** (Exclusive)
- ❌ Lok Sabha

#### Exclusive Features:
- **Manage Officials Menu**: Visible in dropdown
- **Admin Management Page**: Full CRUD on officials
  - Add new officials
  - Edit official details
  - Delete officials
  - Assign departments
  - Set authority levels

---

## Visual User Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     http://localhost:5173/                   │
│                    (Automatically redirects)                 │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      /login (Login Page)                     │
│                                                              │
│  Email: _______________                                      │
│  Password: _______________                                   │
│  Role: [Citizen ▼] [Official] [Admin]                       │
│                                                              │
│                    [Login Button]                            │
└────────────────────────┬────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
         ▼               ▼               ▼
    [Citizen]       [Official]       [Admin]
         │               │               │
         │               │               │
         ▼               ▼               ▼
   /loksabha       /dashboard      /dashboard
         │               │               │
         │               │               │
         ▼               ▼               ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Citizen   │  │  Official   │  │    Admin    │
│   Portal    │  │  Dashboard  │  │  Dashboard  │
│             │  │             │  │             │
│ • Report    │  │ • Assigned  │  │ • Assigned  │
│   Issues    │  │   Issues    │  │   Issues    │
│ • Track     │  │ • All Issues│  │ • All Issues│
│   Status    │  │ • Analytics │  │ • Analytics │
│ • Profile   │  │ • Profile   │  │ • Profile   │
│             │  │             │  │ • Manage    │
│             │  │             │  │   Officials │
└─────────────┘  └─────────────┘  └──────┬──────┘
                                          │
                                          ▼
                                  ┌───────────────┐
                                  │    Manage     │
                                  │   Officials   │
                                  │               │
                                  │ • View All    │
                                  │ • Add New     │
                                  │ • Edit        │
                                  │ • Delete      │
                                  └───────────────┘
```

---

## Dashboard Views by User Type

### Citizen View (N/A - No Dashboard Access)
Citizens don't access the dashboard. They use the Lok Sabha portal.

### Official View (Level 1-2)
```
┌─────────────────────────────────────────────────────────────┐
│  Dashboard                                    [Profile ▼]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  [My Assigned Issues] [All Issues]                          │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Total: 5 │ │Progress:2│ │Resolved:1│ │Pending:2 │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
│  Issues Table:                                               │
│  ┌────┬────────┬──────┬──────────┬──────────┬────────┐    │
│  │ ID │ Title  │ Type │ Location │ Status ▼ │Priority│    │
│  ├────┼────────┼──────┼──────────┼──────────┼────────┤    │
│  │ 1  │ Pothole│ Road │ Delhi    │[Edit ▼] │  High  │    │
│  └────┴────────┴──────┴──────────┴──────────┴────────┘    │
│                                                              │
│  Dropdown Menu:                                              │
│  ┌──────────────────┐                                       │
│  │ 🔵 Official      │                                       │
│  │ Junior Officer   │                                       │
│  ├──────────────────┤                                       │
│  │ 📊 Analytics     │                                       │
│  │ 👤 Profile       │                                       │
│  │ 🚪 Logout        │                                       │
│  └──────────────────┘                                       │
└─────────────────────────────────────────────────────────────┘
```

### Admin View (Level 3)
```
┌─────────────────────────────────────────────────────────────┐
│  Dashboard                                    [Profile ▼]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  [My Assigned Issues] [All Issues]                          │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Total: 5 │ │Progress:2│ │Resolved:1│ │Pending:2 │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
│  Issues Table:                                               │
│  ┌────┬────────┬──────┬──────────┬──────────┬────────┐    │
│  │ ID │ Title  │ Type │ Location │ Status ▼ │Priority│    │
│  ├────┼────────┼──────┼──────────┼──────────┼────────┤    │
│  │ 1  │ Pothole│ Road │ Delhi    │[Edit ▼] │  High  │    │
│  └────┴────────┴──────┴──────────┴──────────┴────────┘    │
│                                                              │
│  Dropdown Menu:                                              │
│  ┌──────────────────────┐                                   │
│  │ 🟣 Admin             │                                   │
│  │ Department Head      │                                   │
│  ├──────────────────────┤                                   │
│  │ 👥 Manage Officials  │ ← EXCLUSIVE                       │
│  ├──────────────────────┤                                   │
│  │ 📊 Analytics         │                                   │
│  │ 👤 Profile           │                                   │
│  │ 🚪 Logout            │                                   │
│  └──────────────────────┘                                   │
└─────────────────────────────────────────────────────────────┘
```

---

## Admin Management Interface

### Access Path:
```
Dashboard → Profile Dropdown → "Manage Officials" → Admin Management Page
```

### Admin Management Page Layout:
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back    Officials Management              [Profile ▼]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Manage all officials across departments    [+ Add Official]│
│                                                              │
│  Officials Table:                                            │
│  ┌──────────┬─────────────┬────────────┬──────────┬────────┐
│  │   Name   │    Email    │ Department │  Level   │ Actions│
│  ├──────────┼─────────────┼────────────┼──────────┼────────┤
│  │ John Doe │ john@gov.in │ Sanitation │ Level 2  │[Edit]  │
│  │          │             │            │          │[Delete]│
│  ├──────────┼─────────────┼────────────┼──────────┼────────┤
│  │ Jane Doe │ jane@gov.in │ Water      │ Level 1  │[Edit]  │
│  │          │             │            │          │[Delete]│
│  └──────────┴─────────────┴────────────┴──────────┴────────┘
│                                                              │
└─────────────────────────────────────────────────────────────┘

Add/Edit Modal:
┌─────────────────────────────────────┐
│  Add New Official                   │
├─────────────────────────────────────┤
│  Name: ___________________          │
│  Email: ___________________         │
│  Password: ___________________      │
│  Department: [Select ▼]            │
│  Authority Level: [Select ▼]       │
│    • Level 1 - Junior Officer       │
│    • Level 2 - Senior Officer       │
│    • Level 3 - Department Head      │
│                                     │
│  [Cancel]  [Create]                 │
└─────────────────────────────────────┘
```

---

## Key Differences Summary

| Feature | Citizen | Official | Admin |
|---------|---------|----------|-------|
| **Badge Color** | 🟢 Green | 🔵 Blue | 🟣 Purple |
| **Landing Page** | /loksabha | /dashboard | /dashboard |
| **Report Issues** | ✅ Yes | ❌ No | ❌ No |
| **View Assigned Issues** | ❌ No | ✅ Yes | ✅ Yes |
| **Edit Issue Status** | ❌ No | ✅ Yes | ✅ Yes |
| **View All Issues** | ❌ No | ✅ Read-only | ✅ Read-only |
| **Analytics** | ❌ No | ✅ Yes | ✅ Yes |
| **Manage Officials** | ❌ No | ❌ No | ✅ Yes |
| **Department** | None | Assigned | Assigned |
| **Authority Level** | None | 1 or 2 | 3 |

---

## Navigation Menu Comparison

### Citizen Menu:
```
┌──────────────────┐
│ 🟢 Citizen       │
│ citizen@mail.com │
├──────────────────┤
│ 👤 Profile       │
│ 🚪 Logout        │
└──────────────────┘
```

### Official Menu:
```
┌──────────────────┐
│ 🔵 Official      │
│ Junior Officer   │
│ official@gov.in  │
├──────────────────┤
│ 📊 Analytics     │
│ 👤 Profile       │
│ 🚪 Logout        │
└──────────────────┘
```

### Admin Menu:
```
┌──────────────────┐
│ 🟣 Admin         │
│ Department Head  │
│ admin@gov.in     │
├──────────────────┤
│ 👥 Manage        │
│    Officials     │
├──────────────────┤
│ 📊 Analytics     │
│ 👤 Profile       │
│ 🚪 Logout        │
└──────────────────┘
```

---

## Profile Page Differences

### Citizen Profile:
- Name
- Email
- Role: 🟢 Citizen
- Password change

### Official Profile:
- Name
- Email
- Department: [Department Name]
- Position: Junior/Senior Officer
- Role: 🔵 Official
- Password change

### Admin Profile:
- Name
- Email
- Department: [Department Name]
- Position: Department Head
- Role: 🟣 Admin (Department Head)
- Password change

---

## Testing Scenarios

### Scenario 1: Citizen Login
1. Go to http://localhost:5173/
2. Automatically redirected to /login
3. Select "Citizen" role
4. Enter credentials
5. Click Login
6. ✅ Should redirect to /loksabha
7. ✅ Should see citizen portal
8. ✅ Should NOT see dashboard link

### Scenario 2: Official Login
1. Go to http://localhost:5173/
2. Select "Official" role
3. Enter credentials
4. Click Login
5. ✅ Should redirect to /dashboard
6. ✅ Should see "My Assigned Issues" tab
7. ✅ Should be able to edit status
8. ✅ Should see "All Issues" tab (read-only)
9. ✅ Should NOT see "Manage Officials" in menu

### Scenario 3: Admin Login
1. Go to http://localhost:5173/
2. Select "Admin" role
3. Enter credentials (level 3 user)
4. Click Login
5. ✅ Should redirect to /dashboard
6. ✅ Should see purple "Admin" badge
7. ✅ Should see "Manage Officials" in dropdown
8. ✅ Click "Manage Officials"
9. ✅ Should see list of all officials
10. ✅ Should be able to add/edit/delete officials

### Scenario 4: Reporter Column Removed
1. Login as Official or Admin
2. Go to Dashboard
3. ✅ Desktop table should have 8 columns (no Reporter)
4. ✅ Mobile cards should not show "Reporter: Name"
5. ✅ Table should display properly without gaps

---

This guide provides a complete overview of the three-tier user system and how each user type interacts with the application.
