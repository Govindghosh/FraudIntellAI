import { Router } from 'express';
import { RiskProfile, User } from '@fraud/database';
import { AuthService } from '../services/auth.service';

const router = Router();

// Registration
router.post('/register', async (req, res) => {
    const { email, password, externalId } = req.body;
    try {
        const hashedPassword = await AuthService.hashPassword(password);
        const user = await User.create({
            email,
            externalId,
            metadata: { password: hashedPassword } // Temporary for demo logic
        });

        // Create initial risk profile
        await RiskProfile.create({ userId: user.externalId });

        res.status(201).json({ message: 'User registered successfully', userId: user.externalId });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // In a real app, you'd compare the hashed password from a separate field
        const isValid = await AuthService.comparePassword(password, user.metadata.password);
        if (!isValid) return res.status(401).json({ message: 'Invalid credentials' });

        const accessToken = AuthService.generateAccessToken({ id: user.externalId, email: user.email });
        const refreshToken = AuthService.generateRefreshToken({ id: user.externalId });

        res.json({
            accessToken,
            refreshToken,
            user: { id: user.externalId, email: user.email }
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Logout (Client side mainly, but can blacklist on server)
router.post('/logout', (req, res) => {
    res.json({ message: 'Logged out successfully. Please clear your tokens client-side.' });
});

export default router;
