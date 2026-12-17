# StudentVault - Intentionally Vulnerable Student Portal

⚠️ **WARNING: This is an INTENTIONALLY VULNERABLE application for local security testing and education purposes ONLY.**

**DO NOT deploy to production or expose to the internet.**

---

## Overview

StudentVault is a deliberately insecure student portal web application designed as a cybersecurity training lab. It contains multiple security vulnerabilities for educational purposes and penetration testing practice.

## Technology Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: JSON file (`data/students.json`)

## Features

- User authentication with JWT
- Student dashboard
- Personal profile management
- Academic records viewing
- Public student verification

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Access the application**:
   Open your browser and navigate to `http://127.0.0.1:3000`

## Demo Accounts

All accounts use the password: **`demo123`**

| User ID | Email | Name | Program |
|---------|-------|------|---------|
| 101 | james.wilson@example.com | James Wilson | Computer Science |
| 102 | olivia.martin@example.com | Olivia Martin | Software Engineering |
| 103 | ethan.brown@example.com | Ethan Brown | Cybersecurity |
| 104 | sarah.johnson@example.com | Sarah Johnson | Computer Science |
| 105 | michael.chen@example.com | Michael Chen | Information Systems |
| 106 | emily.rodriguez@example.com | Emily Rodriguez | Software Engineering |
| 107 | daniel.anderson@example.com | Daniel Anderson | Artificial Intelligence |
| 108 | sophia.taylor@example.com | Sophia Taylor | Data Science |
| 109 | noah.thompson@example.com | Noah Thompson | Cybersecurity |
| 110 | isabella.clark@example.com | Isabella Clark | Computer Science |
| 111 | lucas.walker@example.com | Lucas Walker | Software Engineering |
| 112 | mia.robinson@example.com | Mia Robinson | Information Technology |
| 113 | benjamin.lewis@example.com | Benjamin Lewis | Artificial Intelligence |
| 114 | amelia.scott@example.com | Amelia Scott | Data Science |
| 115 | alexander.hall@example.com | Alexander Hall | Computer Science |

**Note**: All student records are entirely fictional and intended exclusively for authorized local security testing.

## Application Pages

1. **Login** (`/login.html`) - Authentication page with public student verification
2. **Dashboard** (`/dashboard.html?userId=XXX`) - Student overview and statistics
3. **Profile** (`/profile.html?userId=XXX`) - Personal information
4. **Academic Records** (`/records.html?userId=XXX`) - Course history and private notes

**Note**: User IDs are visible in URL query parameters for IDOR testing (e.g., `?userId=104`).

## API Endpoints

### POST /api/login
Authenticate user and receive JWT token.

**Request:**
```json
{
  "email": "sarah.johnson@example.com",
  "password": "demo123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "userId": 104,
    "fullName": "Sarah Johnson",
    "email": "sarah.johnson@example.com"
  }
}
```

### GET /api/profile?userId=104
Retrieve student profile information.

### GET /api/records?userId=104
Retrieve academic records including private notes.

### GET /api/verify?studentId=104
Public student verification endpoint.

---

## Intentional Security Vulnerabilities

This application contains the following security weaknesses **by design**:

### 1. Insecure Direct Object Reference (IDOR)
- API endpoints use predictable user IDs (101-115)
- **User IDs visible in URL**: `dashboard.html?userId=104`
- No validation that the requesting user owns the resource
- Users can access other students' data by changing the `userId` parameter in URL or API

**Example:**
```
# Access someone else's profile
GET /api/profile?userId=101
GET /api/profile?userId=115
```

### 2. Broken Object Level Authorization (BOLA)
- No authentication required on sensitive endpoints
- Missing server-side authorization checks
- Any user can access any resource without authentication

**Test:**
```bash
curl http://127.0.0.1:3000/api/records?userId=104
# Returns private academic notes without authentication
```

### 3. Missing Authentication
- `/api/profile`, `/api/records`, and `/api/verify` endpoints don't require authentication
- JWT token is generated but never validated

### 4. Client-Side Only Access Control
- Dashboard pages only check for token in `localStorage`
- No server-side session validation
- Users can bypass by manually navigating to pages

### 5. JWT in localStorage
- Tokens stored in browser localStorage (vulnerable to XSS)
- No httpOnly cookies
- No token expiration

### 6. Excessive Information Disclosure
- Public verification endpoint exposes email and phone numbers
- Private academic notes accessible via API
- No data masking or redaction

### 7. Predictable Identifiers
- Sequential user IDs (101-115)
- Easy to enumerate all users

### 8. Missing Security Headers
- No CSRF protection
- No security headers (CSP, X-Frame-Options, etc.)
- No rate limiting

### 9. No Token Rotation
- JWT tokens never expire
- No refresh token mechanism

---

## Security Testing Tasks

This application is designed for four cybersecurity internship tasks:

1. **Identify and exploit IDOR vulnerabilities**
2. **Demonstrate BOLA attacks**
3. **Document missing authentication controls**
4. **Propose and implement security remediations**

---

## Project Structure

```
StudentVault/
├── data/
│   └── students.json          # Student database (do not expose)
├── public/
│   ├── login.html            # Login page
│   ├── dashboard.html        # Dashboard
│   ├── profile.html          # Profile page
│   ├── records.html          # Academic records
│   └── style.css             # Styling
├── server.js                 # Express server
├── package.json              # Dependencies
└── README.md                 # This file
```

---

## Important Notes

### ⚠️ Security Warnings

1. **Local Use Only**: This application binds to `127.0.0.1` - never change this
2. **Do Not Deploy**: Never deploy this to a public server or cloud platform
3. **Educational Purpose**: These vulnerabilities exist for learning only
4. **No Real Data**: Use only fictional student information
5. **Isolated Environment**: Run in a VM or isolated testing environment

### Database Information

- Student passwords are properly hashed with bcrypt
- Password hashes are never returned in API responses
- Database file is located outside the public directory
- All student data is fictional

---

## Testing the Vulnerabilities

### Test IDOR:
```bash
# Login as user 101
# Then access user 115's profile by changing URL parameter
# Browser: http://127.0.0.1:3000/dashboard.html?userId=115

# Or via API:
curl http://127.0.0.1:3000/api/profile?userId=115
```

### Test BOLA:
```bash
# Access private records without any authentication
curl http://127.0.0.1:3000/api/records?userId=113
```

### Test Public Information Disclosure:
```bash
# Access unmasked email and phone via public endpoint
curl http://127.0.0.1:3000/api/verify?studentId=101
```

---

## Completion Checklist

✅ All four pages implemented and functional  
✅ Three demo accounts with different data  
✅ All navigation links work  
✅ Login authentication functional  
✅ Logout functionality works  
✅ All API endpoints return expected data  
✅ Intentional vulnerabilities preserved  
✅ No syntax errors  
✅ Server binds only to 127.0.0.1  
✅ Warning banners displayed  

---

## Next Steps

**DO NOT proceed with remediation yet.** This application should remain vulnerable for security testing exercises.

When ready for remediation tasks:
1. Document each vulnerability with evidence
2. Propose security fixes for each issue
3. Implement remediations systematically
4. Verify fixes with security testing
5. Create security reports

---

## License

MIT License - For educational use only.

## Disclaimer

This application is intentionally vulnerable and must not be used in production or exposed to the internet. It is designed solely for cybersecurity education and training in controlled, local environments.
