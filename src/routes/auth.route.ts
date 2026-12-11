import {Router } from 'express';
import { handleLogin ,checkCookieLogin,changePassword} from '../controller/auth.controller.js';
import {body} from 'express-validator';
import { authenticate } from '../middleware/authenticate.js';

const authRouter = Router();
authRouter.post('/login',[body('email').isEmail().withMessage('Invalid email address'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
]
,
    handleLogin
);
authRouter.get("/me",authenticate,checkCookieLogin);
authRouter.put("/change-password", authenticate, changePassword);
export default authRouter;
