# StudentVault - Quick Start Guide

## 🚀 Installation (One-Time Setup)

```bash
npm install
```

## ▶️ Start the Server

```bash
npm start
```

## 🌐 Access the Application

Open your browser and go to: **http://127.0.0.1:3000**

## 🔐 Demo Login Credentials

All 15 accounts use the password: **`demo123`**

| Email | User ID | Name | Program |
|-------|---------|------|---------|
| james.wilson@example.com | 101 | James Wilson | Computer Science |
| olivia.martin@example.com | 102 | Olivia Martin | Software Engineering |
| ethan.brown@example.com | 103 | Ethan Brown | Cybersecurity |
| sarah.johnson@example.com | 104 | Sarah Johnson | Computer Science |
| michael.chen@example.com | 105 | Michael Chen | Information Systems |
| emily.rodriguez@example.com | 106 | Emily Rodriguez | Software Engineering |
| daniel.anderson@example.com | 107 | Daniel Anderson | Artificial Intelligence |
| sophia.taylor@example.com | 108 | Sophia Taylor | Data Science |
| noah.thompson@example.com | 109 | Noah Thompson | Cybersecurity |
| isabella.clark@example.com | 110 | Isabella Clark | Computer Science |
| lucas.walker@example.com | 111 | Lucas Walker | Software Engineering |
| mia.robinson@example.com | 112 | Mia Robinson | Information Technology |
| benjamin.lewis@example.com | 113 | Benjamin Lewis | Artificial Intelligence |
| amelia.scott@example.com | 114 | Amelia Scott | Data Science |
| alexander.hall@example.com | 115 | Alexander Hall | Computer Science |

## 📄 Available Pages

1. **Login** - `http://127.0.0.1:3000/login.html`
2. **Dashboard** - `http://127.0.0.1:3000/dashboard.html?userId=104`
3. **Profile** - `http://127.0.0.1:3000/profile.html?userId=104`
4. **Academic Records** - `http://127.0.0.1:3000/records.html?userId=104`

**Note**: User IDs are visible in URL parameters for IDOR testing.

## 🧪 Quick Vulnerability Tests

### Test IDOR (URL Parameter Manipulation):
```
1. Login as any user (e.g., james.wilson@example.com)
2. URL shows: dashboard.html?userId=101
3. Change to: dashboard.html?userId=115
4. Result: Access to Alexander Hall's data!
```

### Test IDOR via API (No Authentication Required):
```bash
curl http://127.0.0.1:3000/api/profile?userId=101
curl http://127.0.0.1:3000/api/profile?userId=108
curl http://127.0.0.1:3000/api/profile?userId=115
```

### Test BOLA (Access Private Data):
```bash
curl http://127.0.0.1:3000/api/records?userId=113
```

### Test Public Information Disclosure:
```bash
curl http://127.0.0.1:3000/api/verify?studentId=101
```

## ⚠️ Important Reminders

- This application is **intentionally vulnerable**
- For **local testing only** - never deploy publicly
- Server binds to **127.0.0.1** (localhost only)
- All student data is **fictional**
- **DO NOT fix vulnerabilities yet** - document them first

## 📚 Documentation

- **README.md** - Complete documentation
- **TESTING.md** - Detailed testing guide
- **QUICK_START.md** - This file

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal where the server is running.

---

**Happy Security Testing! 🔒**
