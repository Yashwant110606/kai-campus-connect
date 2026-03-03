const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory array for Users
let users = [];

const generateId = () => Math.random().toString(36).substr(2, 9);

exports.signup = async (req, res) => {
    try {
        const { fullName, email, password, year, role } = req.body;

        let user = users.find(u => u.email === email);
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = {
            id: generateId(),
            fullName,
            email,
            password: hashedPassword,
            year,
            role: role || 'Student',
            createdAt: new Date()
        };

        users.push(user);

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET || 'secret123', { expiresIn: '5h' }, (err, token) => {
            if (err) throw err;
            res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
        });
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        let user = users.find(u => u.email === email);
        if (!user) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET || 'secret123', { expiresIn: '5h' }, (err, token) => {
            if (err) throw err;
            res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
        });
    } catch (err) {
        res.status(500).send('Server error');
    }
};

// Exporting users array so other controllers can access it (like populate createdBy)
exports.users = users;
