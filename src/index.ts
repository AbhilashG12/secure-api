// This is the secure version of the code which is in vulnerable.ts file

import "dotenv/config";
import express ,{type Request,type Response} from "express";
import helmet  from "helmet";
import csrf from "csrf";
import rateLimit from "express-rate-limit";
import { body,validationResult } from "express-validator";
import bcrypt from "bcrypt";

const app = express();
//Helmet is used to add essential http headers so that to secure
app.use(helmet());
app.use(express.json());

// Added rate limiter , only allows 100 requests per 15 minutes 
const limiter = rateLimit({
    windowMs : 15*60*1000,
    max : 100,
    message : "Too many attempts , Try again later"
});

app.use("/api",limiter);

// CSRF protection
const csrfProtecttion = csrf({cookie : true})

app.post('/login', 
  limiter,
  csrfProtection,
  [
    body('username').isAlphanumeric().trim().escape(),
    body('password').isLength({ min: 8 }).trim()
  ],
  async (req:Request, res:Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { username, password } = req.body;
    
    const user = await db.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const valid = await bcrypt.compare(password, user.password);
    
    if (valid) {
      res.cookie('session', sessionId, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
      });
      res.json({ success: true });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
});


