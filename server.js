/**
 * StudentVault - Intentionally Vulnerable Student Portal
 * 
 * ⚠️ WARNING: This is an INTENTIONALLY VULNERABLE application
 * For LOCAL SECURITY TESTING and EDUCATION PURPOSES ONLY
 * DO NOT deploy to production or expose to the internet
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const HOST = '127.0.0.1'; // Bind only to localhost

// JWT Secret (intentionally weak for testing)
const JWT_SECRET = 'student_vault_secret_key_2024';

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Load students database
function loadStudents() {
    const data = fs.readFileSync(path.join(__dirname, 'data', 'students.json'), 'utf8');
    return JSON.parse(data);
}

// ============================================
// API ENDPOINTS
// ============================================

/**
 * POST /api/login
 * Authenticate user and return JWT token
 */
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'Email and password are required' 
        });
    }

    const db = loadStudents();
    const student = db.students.find(s => s.email === email);

    if (!student) {
        return res.status(401).json({ 
            success: false, 
            message: 'Invalid email or password' 
        });
    }

    // Compare password
    const isValidPassword = await bcrypt.compare(password, student.password);

    if (!isValidPassword) {
        return res.status(401).json({ 
            success: false, 
            message: 'Invalid email or password' 
        });
    }

    // Generate JWT token (no expiration for simplicity)
    const token = jwt.sign(
        { 
            userId: student.userId,
            email: student.email,
            fullName: student.fullName
        },
        JWT_SECRET
    );

    // Return token and basic user info (no password)
    res.json({
        success: true,
        token: token,
        user: {
            userId: student.userId,
            fullName: student.fullName,
            email: student.email
        }
    });
});

/**
 * GET /api/profile?userId=104
 * 
 * VULNERABILITY: Insecure Direct Object Reference (IDOR)
 * - No authentication required
 * - No authorization check
 * - User can access any profile by changing userId parameter
 */
app.get('/api/profile', (req, res) => {
    const { userId } = req.query;

    if (!userId) {
        return res.status(400).json({ 
            success: false, 
            message: 'userId parameter is required' 
        });
    }

    const db = loadStudents();
    const student = db.students.find(s => s.userId === parseInt(userId));

    if (!student) {
        return res.status(404).json({ 
            success: false, 
            message: 'Student not found' 
        });
    }

    // Return full profile (excluding password)
    const { password, ...profile } = student;
    
    res.json({
        success: true,
        profile: profile
    });
});

/**
 * GET /api/records?userId=104
 * 
 * VULNERABILITY: Broken Object Level Authorization (BOLA)
 * - No authentication required
 * - No authorization check
 * - Exposes private academic notes
 * - User can access anyone's records
 */
app.get('/api/records', (req, res) => {
    const { userId } = req.query;

    if (!userId) {
        return res.status(400).json({ 
            success: false, 
            message: 'userId parameter is required' 
        });
    }

    const db = loadStudents();
    const student = db.students.find(s => s.userId === parseInt(userId));

    if (!student) {
        return res.status(404).json({ 
            success: false, 
            message: 'Student not found' 
        });
    }

    // Return academic records including private notes
    res.json({
        success: true,
        records: {
            studentId: student.studentId,
            fullName: student.fullName,
            degreeProgram: student.degreeProgram,
            semester: student.semester,
            cgpa: student.cgpa,
            academicRecords: student.academicRecords,
            privateNotes: student.privateNotes // Should be restricted!
        }
    });
});

/**
 * GET /api/verify?studentId=104
 * 
 * VULNERABILITY: Public Student Verification with Excessive Information
 * - No authentication required
 * - Exposes email and phone without masking
 * - Predictable student IDs
 */
app.get('/api/verify', (req, res) => {
    const { studentId } = req.query;

    if (!studentId) {
        return res.status(400).json({ 
            success: false, 
            message: 'studentId parameter is required' 
        });
    }

    const db = loadStudents();
    const student = db.students.find(s => s.userId === parseInt(studentId));

    if (!student) {
        return res.status(404).json({ 
            success: false, 
            message: 'Student not found' 
        });
    }

    // Return too much information for public verification
    res.json({
        success: true,
        verified: true,
        student: {
            studentId: student.studentId,
            fullName: student.fullName,
            email: student.email, // Should be masked
            phone: student.phone, // Should be masked
            degreeProgram: student.degreeProgram,
            semester: student.semester
        }
    });
});

// Serve index page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Start server
app.listen(PORT, HOST, () => {
    console.log('\n='.repeat(60));
    console.log('⚠️  INTENTIONALLY VULNERABLE APPLICATION');
    console.log('   Local Security Testing Lab Only');
    console.log('='.repeat(60));
    console.log(`\n🚀 StudentVault running on http://${HOST}:${PORT}`);
    console.log('\n📝 Demo Accounts (password: demo123):');
    console.log('   • james.wilson@example.com (User ID: 101)');
    console.log('   • sarah.johnson@example.com (User ID: 104)');
    console.log('   • sophia.taylor@example.com (User ID: 108)');
    console.log('   • benjamin.lewis@example.com (User ID: 113)');
    console.log('   • alexander.hall@example.com (User ID: 115)');
    console.log('   • ...and 10 more (IDs 101-115)');
    console.log('\n⚠️  Known Vulnerabilities (DO NOT FIX YET):');
    console.log('   • IDOR (Insecure Direct Object Reference)');
    console.log('   • BOLA (Broken Object Level Authorization)');
    console.log('   • Missing authentication on API endpoints');
    console.log('   • Client-side only access control');
    console.log('   • JWT in localStorage');
    console.log('   • Excessive information disclosure');
    console.log('   • No rate limiting');
    console.log('\n' + '='.repeat(60) + '\n');
});
