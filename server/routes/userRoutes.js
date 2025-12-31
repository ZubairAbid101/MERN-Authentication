import express from 'express';
import { getUserDetails, isAuthenticated, loginUser, logoutUser, registerUser, resetPassword, sendPasswordResetOtp, sendVerifyOtp, verifyEmail } from '../controllers/userController.js';
import userAuth from '../middlewares/userAuth.js';

const userRouter = express.Router();
userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/logout', logoutUser);
userRouter.post('/send-verify-otp', userAuth, sendVerifyOtp);
userRouter.post('/verify-email', userAuth, verifyEmail);
userRouter.get('/is-auth', userAuth, isAuthenticated);
userRouter.post('/send-password-reset-otp', sendPasswordResetOtp);
userRouter.post('/reset-password', resetPassword);
userRouter.get('/data', userAuth, getUserDetails);

export default userRouter;