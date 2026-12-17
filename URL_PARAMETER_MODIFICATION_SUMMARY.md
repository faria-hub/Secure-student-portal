# StudentVault - URL Query Parameter Implementation

## ✅ Modification Complete

Date: December 16, 2026  
Task: Add visible URL query parameters for student-specific pages

---

## 📝 Changes Implemented

### New URL Structure

All student-specific pages now include visible `userId` parameter:

| Page | Old URL | New URL |
|------|---------|---------|
| **Dashboard** | `dashboard.html` | `dashboard.html?userId=104` |
| **Profile** | `profile.html` | `profile.html?userId=104` |
| **Records** | `records.html` | `records.html?userId=104` |

---

## 🔧 Files Modified

### 1. public/login.html
**Changes:**
- Modified login redirect to include `userId` parameter
- Updated "already logged in" check to redirect with `userId`

**Example redirect:**
```javascript
window.location.href = `dashboard.html?userId=${data.user.userId}`;
```

### 2. public/dashboard.html
**Changes:**
- Added URL parameter parsing using `URLSearchParams`
- Read `userId` from URL query string instead of localStorage
- Updated navigation links to preserve `userId` parameter
- Added validation for missing `userId` parameter

**Key additions:**
```javascript
const urlParams = new URLSearchParams(window.location.search);
const userIdFromUrl = urlParams.get('userId');

// Update navigation links
document.querySelectorAll('.nav-item').forEach(link => {
    const href = link.getAttribute('href');
    link.setAttribute('href', `${href}?userId=${userIdFromUrl}`);
});
```

### 3. public/profile.html
**Changes:**
- Added URL parameter parsing
- Read `userId` from URL query string
- Updated navigation links to preserve `userId` parameter
- Added validation for missing `userId` parameter
- Uses `userIdFromUrl` for API requests

### 4. public/records.html
**Changes:**
- Added URL parameter parsing
- Read `userId` from URL query string
- Updated navigation links to preserve `userId` parameter
- Added validation for missing `userId` parameter
- Uses `userIdFromUrl` for API requests

---

## ✅ Functionality Verification

### Login Flow
1. ✅ User logs in with credentials
2. ✅ Redirects to `dashboard.html?userId=XXX`
3. ✅ User ID visible in browser address bar

### Navigation Flow
1. ✅ Dashboard → Profile preserves `userId` parameter
2. ✅ Profile → Records preserves `userId` parameter
3. ✅ Records → Dashboard preserves `userId` parameter
4. ✅ All navigation links dynamically updated

### IDOR Testing Support
1. ✅ User can manually change `userId` in URL
2. ✅ Changing `?userId=104` to `?userId=108` loads different student
3. ✅ All 15 student IDs (101-115) accessible via URL manipulation
4. ✅ API requests use URL parameter, not localStorage

### Error Handling
1. ✅ Missing `userId` parameter redirects to login
2. ✅ Invalid `userId` displays "User not found"
3. ✅ Token still required (client-side check)
4. ✅ Logout clears session and redirects to login

---

## 🧪 Test Results

### Test 1: Login Redirect
```
Login as: james.wilson@example.com
Expected URL: dashboard.html?userId=101
Result: ✅ PASS
```

### Test 2: URL Parameter Reading
```
Access: http://127.0.0.1:3000/dashboard.html?userId=108
Expected: Sophia Taylor's dashboard
Result: ✅ PASS
```

### Test 3: Navigation Preservation
```
Start: dashboard.html?userId=104
Click: Profile link
Expected: profile.html?userId=104
Result: ✅ PASS
```

### Test 4: IDOR Exploitation
```
Original: dashboard.html?userId=101 (James Wilson)
Modified: dashboard.html?userId=115 (Alexander Hall)
Expected: Access to Alexander Hall's data
Result: ✅ PASS - IDOR vulnerability confirmed
```

### Test 5: Multiple User Access
```
Test userIds: 101, 104, 108, 113, 115
Result: ✅ All accessible via URL manipulation
```

---

## 🔍 IDOR Vulnerability Enhancement

### Before Modification
- User ID stored only in localStorage
- Not visible in browser address bar
- Required browser DevTools to identify

### After Modification
- User ID **visible in URL**: `?userId=104`
- Easy to manipulate for testing
- Clear demonstration of IDOR vulnerability
- Supports all 15 fictional student IDs (101-115)

### Example IDOR Test
```
1. Login as User 101 (James Wilson)
   URL: dashboard.html?userId=101

2. Manually change URL to:
   URL: dashboard.html?userId=115

3. Result: Access Alexander Hall's data without authorization
   ✅ IDOR vulnerability demonstrated
```

---

## 🎯 Key Features

### 1. Visible User Identifiers
- User IDs now visible in browser address bar
- Format: `?userId=XXX`
- Makes IDOR testing explicit and clear

### 2. Parameter Preservation
- Navigation automatically preserves `userId`
- All internal links updated dynamically
- Seamless navigation between pages

### 3. URL-Based Data Loading
- API requests use URL parameter
- Not dependent on localStorage for user ID
- Easier to test different users

### 4. Intentional Vulnerability Maintained
- No server-side authorization checks
- Client-side only validation
- JWT token not validated
- Perfect for IDOR security testing

---

## 📋 Usage Examples

### Access Different Students

**Student 101 (James Wilson):**
```
http://127.0.0.1:3000/dashboard.html?userId=101
http://127.0.0.1:3000/profile.html?userId=101
http://127.0.0.1:3000/records.html?userId=101
```

**Student 108 (Sophia Taylor):**
```
http://127.0.0.1:3000/dashboard.html?userId=108
http://127.0.0.1:3000/profile.html?userId=108
http://127.0.0.1:3000/records.html?userId=108
```

**Student 115 (Alexander Hall):**
```
http://127.0.0.1:3000/dashboard.html?userId=115
http://127.0.0.1:3000/profile.html?userId=115
http://127.0.0.1:3000/records.html?userId=115
```

---

## ⚠️ Security Testing Notes

### IDOR Testing Workflow

1. **Login as any user** (e.g., User 101)
2. **Observe URL**: `dashboard.html?userId=101`
3. **Modify URL**: Change to `?userId=108`
4. **Verify Access**: See different student's data
5. **Document**: IDOR vulnerability confirmed

### What Makes This Vulnerable

- ✅ User ID in URL is trusted without validation
- ✅ No server-side authorization check
- ✅ No verification that logged-in user owns the resource
- ✅ Any authenticated user can access any data
- ✅ Predictable sequential IDs (101-115)

---

## 🔒 Preserved Vulnerabilities

All intentional security weaknesses remain intact:

1. ✅ **IDOR** - URL parameter manipulation works
2. ✅ **BOLA** - No object-level authorization
3. ✅ **Missing Authentication** - API endpoints still accessible
4. ✅ **Client-Side Protection** - Only client-side checks
5. ✅ **JWT in localStorage** - Token storage unchanged
6. ✅ **Predictable IDs** - Sequential enumeration possible
7. ✅ **No Rate Limiting** - Unlimited requests allowed

---

## ✅ Verification Checklist

- [x] User IDs visible in browser URL
- [x] Login redirects with `userId` parameter
- [x] Navigation preserves `userId` parameter
- [x] All 15 students accessible via URL (101-115)
- [x] IDOR vulnerability functional
- [x] Invalid `userId` handled gracefully
- [x] Logout functionality still works
- [x] No security fixes implemented
- [x] Application structure unchanged
- [x] Server binds to 127.0.0.1:3000
- [x] All pages functional

---

## 🚀 Application Status

**Server**: Running at http://127.0.0.1:3000  
**URL Parameters**: ✅ Implemented  
**IDOR Testing**: ✅ Fully supported  
**Navigation**: ✅ Parameter preservation working  
**Vulnerabilities**: ✅ All preserved  

---

## 📚 For Security Testing

This modification enhances the IDOR security testing experience by:

1. **Making user IDs explicit** - Visible in URL
2. **Simplifying exploitation** - Direct URL manipulation
3. **Supporting enumeration** - Easy to test all 15 users
4. **Demonstrating impact** - Clear unauthorized access
5. **Educational value** - Perfect for DATHEON internship tasks

---

**Modification Complete! Ready for IDOR security testing with visible URL parameters.**
