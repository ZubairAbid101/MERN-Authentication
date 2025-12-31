import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import transporter from '../config/nodemailer.js';
import {EMAIL_VERIFY_TEMPLATE, PASSWORD_RESET_TEMPLATE} from '../config/emailTemplates.js';

// Controller for user registration
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    // Fields not provided
    if (!name || !email || !password) {
        return res.json({ success: false, message: 'Please provide name, email, and password' });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: 'User with this email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

        // Generate JWT token
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token,
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
                maxAge: 3600000 // 1 hour
            });

        // Send welcome email
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Welcome to Our Service',
            text: `Hello ${name},\n\nThank you for registering at our service!\n\nBest regards,\nTeam`
        }

        await transporter.sendMail(mailOptions);

        return res.json({ success: true, message: 'Registration successful' });
    } catch (error) {
        res.json({ success: false, message: 'Registration failed', error: error.message });
    }
};

// Controller for user login
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Fields not provided
    if (!email || !password) {
        return res.json({ success: false, message: 'Please provide email and password' });
    }

    try {
        const user = await User.findOne({ email });

        // User not found
        if (!user) {
            return res.json({ success: false, message: 'Invalid email' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: 'Invalid password' });
        }

        // Generate JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token,
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
                maxAge: 3600000 // 1 hour
            });

        return res.json({ success: true, message: 'Login successful' });
    } catch (error) {
        return res.json({ success: false, message: 'Login failed', error: error.message });
    }
}

// Controller for user logout
export const logoutUser = (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict'
        });

        return res.json({ success: true, message: 'Logout successful' });
    } catch (error) {
        return res.json({ success: false, message: 'Logout failed', error: error.message });
    }
}

// Controller for user email verification
export const sendVerifyOtp = async (req, res) => {
    try {
        const {userId} = req.body;
        const user = await User.findById(userId);

        // Account already verified
        if (user.isVerified) {
            return res.json({ success: false, message: 'User already verified' });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000)); // Generate 6-digit OTP
        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
        await user.save();

        // Send OTP email
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Email Verification OTP', 
            html: EMAIL_VERIFY_TEMPLATE.replace('{{email}}', user.email).replace('{{otp}}', otp)
        }

        await transporter.sendMail(mailOptions);

        return res.json({ success: true, message: 'OTP sent successfully' });

    } catch (error) {
        return res.json({ success: false, message: 'Failed to send OTP', error: error.message });
    }
}

// Controller for verifying OTP
export const verifyEmail = async (req, res) => {
    const { userId, otp } = req.body;

    if (!userId || !otp) {
        return res.json({ success: false, message: 'Please provide userId and OTP' });
    }

    try {
        const user = await User.findById(userId);

        // User not found
        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }

        // Check if OTP is valid and not expired
        if (user.verifyOtp !== otp || user.verifyOtp === '') {
            return res.json({ success: false, message: 'Invalid OTP' });
        }

        if (Date.now() > user.verifyOtpExpireAt) {
            return res.json({ success: false, message: 'OTP has expired' });
        }

        user.isVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;
        await user.save();

        return res.json({ success: true, message: 'Email verified successfully' });

    } catch (error) {
        return res.json({ success: false, message: 'Email verification failed', error: error.message });
    }
}

// Controller for checking authentication status
export const isAuthenticated = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId);

        if (user) {
            if (user.isVerified) {
                return res.json({ success: true, message: 'User is authenticated and verified' });
            } else {
                return res.json({ success: true, message: 'User is authenticated but not verified' });
            }
        } else {
            return res.json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        return res.json({ success: false, message: 'Authentication check failed', error: error.message });
    }
}

// Controller for sending password reset OTP
export const sendPasswordResetOtp = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.json({ success: false, message: 'Please provide email' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'User with this email does not exist' });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000)); // Generate 6-digit OTP
        user.resetPasswordOtp = otp;
        user.resetPasswordOtpExpireAt = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
        await user.save();

        const mathOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Password Reset OTP',
            html: PASSWORD_RESET_TEMPLATE.replace('{{email}}', user.email).replace('{{otp}}', otp)
        }

        await transporter.sendMail(mathOptions);

        return res.json({ success: true, message: 'Password reset OTP sent successfully' });
    } catch (error) {
        return res.json({ success: false, message: 'Failed to send password reset OTP', error: error.message });
    }
}

// Controller for resetting password
export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: 'Please provide email, OTP, and new password' });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'User with this email does not exist' });
        }

        if (user.resetPasswordOtp !== otp || user.resetPasswordOtp === '') {
            return res.json({ success: false, message: 'Invalid OTP' });
        }

        if (Date.now() > user.resetPasswordOtpExpireAt) {
            return res.json({ success: false, message: 'OTP has expired' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetPasswordOtp = '';
        user.resetPasswordOtpExpireAt = 0;
        await user.save();

        return res.json({ success: true, message: 'Password reset successful' });

    } catch (error) {
        return res.json({ success: false, message: 'Password reset failed', error: error.message });
    }
}

// Controller for getting user details
export const getUserDetails = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId);

        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }

        return res.json({ success: true, user: { name: user.name, email: user.email, isVerified: user.isVerified } });
    } catch (error) {
        return res.json({ success: false, message: 'Failed to get user details', error: error.message });
    }
}