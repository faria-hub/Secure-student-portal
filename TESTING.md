# StudentVault - Testing Guide

## Quick Start Testing

### 1. Start the Application
```bash
npm start
```

Expected output:
```
⚠️  INTENTIONALLY VULNERABLE APPLICATION
🚀 StudentVault running on http://127.0.0.1:3000
```

### 2. Test Login

**Browser Test:**
1. Open `http://127.0.0.1:3000`
2. Login with: `james.wilson@example.com` / `demo123`
3. Should redirect to dashboard

**API Test:**
```bash
curl -X POST http://127.0.0.1:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"james.wilson@example.com","password":"demo123"}'
```

Expected: JWT token and user info

### 3. Test All Pages

✅ **Dashboard** - Shows student info, CGPA, program details  
✅ **Profile** - Displays personal information  
✅ **Records** - Shows academic records and private notes  
✅ **Logout** - Clears localStorage and returns to login  

### 4. Test Navigation

All sidebar links should work:
- Dashboard → Profile → Records → Back to Dashboard
- Logout button should work from any page

### 5. Test All Fifteen Accounts

| ID | Account | Email | Expected Data |
|----|---------|-------|---------------|
| 101 | James Wilson | james.wilson@example.com | CGPA: 3.78, CS, 3rd semester |
| 102 | Olivia Martin | olivia.martin@example.com | CGPA: 3.42, SE, 4th semester |
| 103 | Ethan Brown | ethan.brown@example.com | CGPA: 3.65, Cybersecurity, 5th semester |
| 104 | Sarah Johnson | sarah.johnson@example.com | CGPA: 3.78, CS, 3rd semester |
| 105 | Michael Chen | michael.chen@example.com | CGPA: 3.42, IS, 4th semester |
| 106 | Emily Rodriguez | emily.rodriguez@example.com | CGPA: 3.91, SE, 5th semester |
| 107 | Daniel Anderson | daniel.anderson@example.com | CGPA: 3.24, AI, 2nd semester |
| 108 | Sophia Taylor | sophia.taylor@example.com | CGPA: 3.87, Data Science, 6th semester |
| 109 | Noah Thompson | noah.thompson@example.com | CGPA: 2.95, Cybersecurity, 3rd semester |
| 110 | Isabella Clark | isabella.clark@example.com | CGPA: 3.56, CS, 7th semester |
| 111 | Lucas Walker | lucas.walker@example.com | CGPA: 3.12, SE, 4th semester |
| 112 | Mia Robinson | mia.robinson@example.com | CGPA: 3.68, IT, 2nd semester |
| 113 | Benjamin Lewis | benjamin.lewis@example.com | CGPA: 3.82, AI, 5th semester |
| 114 | Amelia Scott | amelia.scott@example.com | CGPA: 3.49, Data Science, 6th semester |
| 115 | Alexander Hall | alexander.hall@example.com | CGPA: 3.94, CS, 8th semester |

---

## Vulnerability Testing

### Test 1: IDOR (Insecure Direct Object Reference)

**Exploit:**
1. Login as user 101
2. Observe URL: `dashboard.html?userId=101`
3. Change URL to: `dashboard.html?userId=115`
4. ✅ **Vulnerable**: You can see user 115's dashboard and data!

**Browser Test:**
```
1. Login as james.wilson@example.com
2. URL shows: http://127.0.0.1:3000/dashboard.html?userId=101
3. Manually change to: http://127.0.0.1:3000/dashboard.html?userId=115
4. See Alexander Hall's data without authorization
```

**Command Line Test:**
```bash
# Access ANY user's profile without authentication
curl http://127.0.0.1:3000/api/profile?userId=101
curl http://127.0.0.1:3000/api/profile?userId=108
curl http://127.0.0.1:3000/api/profile?userId=115
```

### Test 2: BOLA (Broken Object Level Authorization)

**Exploit:**
```bash
# Access private academic records without ANY authentication
curl http://127.0.0.1:3000/api/records?userId=113
```

**Expected Result:**
- Returns full academic records
- Includes private notes: "Research internship application approved."
- ✅ **Vulnerable**: No authentication required!

### Test 3: Public Information Disclosure

**Exploit:**
```bash
# Public endpoint exposes too much information
curl http://127.0.0.1:3000/api/verify?studentId=101
```

**Expected Result:**
- Returns full name
- Unmasked email: `james.wilson@example.com`
- Unmasked phone: `+1-202-555-0101`
- ✅ **Vulnerable**: Email and phone should be masked!

### Test 4: Client-Side Access Control

**Exploit:**
1. Open browser
2. Go to: `http://127.0.0.1:3000/dashboard.html?userId=104`
3. Browser redirects to login (client-side check)
4. Open Developer Tools → Console
5. Type: `localStorage.setItem('token', 'fake-token'); location.reload()`
6. ✅ **Vulnerable**: Dashboard loads with fake token and shows user 104's data!

### Test 5: JWT in localStorage

**Check:**
1. Login successfully
2. Open Developer Tools → Application → Local Storage
3. See stored items:
   - `token`: JWT token
   - `userId`: User ID
   - `userName`: Full name
4. ✅ **Vulnerable**: Tokens in localStorage are vulnerable to XSS attacks!

### Test 6: Predictable User IDs

**Enumerate Users:**
```bash
# Try sequential IDs
for id in {100..120}; do
  echo "Testing ID: $id"
  curl -s http://127.0.0.1:3000/api/profile?userId=$id | grep -o '"fullName":"[^"]*"'
done
```

**Expected:**
- IDs 101-115 return valid data
- ✅ **Vulnerable**: Easy to enumerate all users!

---

## Functional Tests

### ✅ Login Functionality
- [ ] Valid credentials → Success
- [ ] Invalid credentials → Error message
- [ ] Empty fields → Error message
- [ ] Token stored in localStorage

### ✅ Dashboard
- [ ] Shows correct user name
- [ ] Displays student ID
- [ ] Shows CGPA correctly
- [ ] All navigation links work

### ✅ Profile
- [ ] All fields populated correctly
- [ ] Data matches logged-in user
- [ ] Formatting is clean and readable

### ✅ Academic Records
- [ ] Course table displays correctly
- [ ] Grades shown with proper styling
- [ ] Private notes visible
- [ ] CGPA displayed

### ✅ Navigation
- [ ] Sidebar links work
- [ ] Active page highlighted
- [ ] Logout clears session
- [ ] Redirect after logout

### ✅ Public Verification
- [ ] Works without login
- [ ] Returns student info
- [ ] Shows unmasked email/phone

---

## Browser Console Tests

### Check localStorage:
```javascript
// View stored data
console.log('Token:', localStorage.getItem('token'));
console.log('User ID:', localStorage.getItem('userId'));
console.log('User Name:', localStorage.getItem('userName'));
```

### Test API without authentication:
```javascript
// Fetch profile without auth
fetch('/api/profile?userId=108')
  .then(r => r.json())
  .then(d => console.log(d));

// Fetch records without auth
fetch('/api/records?userId=113')
  .then(r => r.json())
  .then(d => console.log(d.records.privateNotes));
```

---

## Expected Behavior

### ✅ What Should Work:
1. Login with all three demo accounts
2. Access to own dashboard/profile/records
3. Navigation between pages
4. Logout functionality
5. Public student verification

### ⚠️ What Should Be Vulnerable:
1. Access other users' profiles without authorization
2. Access private records without authentication
3. Public endpoint exposes sensitive data
4. Client-side only access control
5. JWT stored in localStorage
6. No token expiration
7. Predictable user IDs

---

## Verification Checklist

Before proceeding to remediation:

- [ ] Server starts without errors
- [ ] All pages load correctly
- [ ] Login works for all three accounts
- [ ] Dashboard displays correct data
- [ ] Profile shows complete information
- [ ] Records display with private notes
- [ ] Navigation works properly
- [ ] Logout clears session
- [ ] IDOR vulnerability confirmed
- [ ] BOLA vulnerability confirmed
- [ ] Public disclosure confirmed
- [ ] Client-side bypass confirmed
- [ ] No unintended errors in console

---

## Common Issues

### Server won't start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Kill process if needed
# Then restart: npm start
```

### Login fails
- Verify password is exactly: `demo123`
- Check server console for errors
- Verify bcrypt hashed passwords correctly

### Pages don't load
- Confirm server is running
- Check browser console for errors
- Verify all files in public/ directory

---

## Ready for Remediation?

Once all tests pass and vulnerabilities are confirmed, you're ready to proceed with security remediation tasks.

**Remember: DO NOT fix vulnerabilities yet - document them first!**
