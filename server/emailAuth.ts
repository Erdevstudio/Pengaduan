import bcryptjs from 'bcryptjs';
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import session from 'express-session';
import type { Express, RequestHandler } from 'express';
import connectPg from 'connect-pg-simple';
import { storage } from './storage';
import { z } from 'zod';
import type { User } from '@shared/schema';

// Validation schemas
export const registerSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  firstName: z.string().min(1, 'Nama depan wajib diisi'),
  lastName: z.string().min(1, 'Nama belakang wajib diisi'),
});

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
});

// User sanitizer function to remove sensitive data
export function sanitizeUser(user: User | undefined | null): Omit<User, 'password'> | null {
  if (!user) return null;
  const { password, ...sanitizedUser } = user;
  return sanitizedUser;
}

export function getSession() {
  // Require SESSION_SECRET for security
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    throw new Error('SESSION_SECRET environment variable is required for security');
  }

  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true, // Allow table creation if missing
    ttl: sessionTtl,
    tableName: 'sessions',
  });
  
  // Determine if we're in production
  const isProduction = process.env.NODE_ENV === 'production';
  
  return session({
    secret: sessionSecret,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction, // Secure cookies in production only
      sameSite: 'strict', // Prevent CSRF attacks
      maxAge: sessionTtl,
    },
  });
}

export async function setupAuth(app: Express) {
  app.set('trust proxy', 1);
  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  // Setup local strategy
  passport.use(new LocalStrategy(
    { usernameField: 'email' },
    async (email, password, done) => {
      try {
        const user = await storage.getUserByEmail(email);
        if (!user) {
          return done(null, false, { message: 'Email tidak terdaftar' });
        }

        // Check if user has a password (legacy OAuth users might not have passwords)
        if (!user.password) {
          return done(null, false, { message: 'Akun ini tidak memiliki password. Silakan reset password atau gunakan metode login lain.' });
        }

        const isValidPassword = await bcryptjs.compare(password, user.password);
        if (!isValidPassword) {
          return done(null, false, { message: 'Password salah' });
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  ));

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Register endpoint
  app.post('/api/register', async (req, res) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: 'Email sudah terdaftar' });
      }

      // Hash password
      const hashedPassword = await bcryptjs.hash(validatedData.password, 10);

      // Create user
      const newUser = await storage.createUser({
        email: validatedData.email,
        password: hashedPassword,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
      });

      // Auto login after registration
      req.login(newUser, (err) => {
        if (err) {
          return res.status(500).json({ message: 'Registrasi berhasil, tapi gagal login otomatis' });
        }
        res.status(201).json({ 
          message: 'Registrasi berhasil',
          user: sanitizeUser(newUser)
        });
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: 'Data tidak valid', 
          errors: error.errors.map(e => e.message) 
        });
      }
      console.error('Register error:', error);
      res.status(500).json({ message: 'Terjadi kesalahan saat registrasi' });
    }
  });

  // Login endpoint
  app.post('/api/login', (req, res, next) => {
    try {
      loginSchema.parse(req.body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: 'Data tidak valid', 
          errors: error.errors.map(e => e.message) 
        });
      }
    }

    passport.authenticate('local', (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: 'Terjadi kesalahan saat login' });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || 'Login gagal' });
      }

      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: 'Terjadi kesalahan saat login' });
        }
        res.json({ 
          message: 'Login berhasil',
          user: sanitizeUser(user)
        });
      });
    })(req, res, next);
  });

  // Logout endpoint
  app.post('/api/logout', (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: 'Terjadi kesalahan saat logout' });
      }
      res.json({ message: 'Logout berhasil' });
    });
  });
}

export const isAuthenticated: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ message: 'Silakan login terlebih dahulu' });
};