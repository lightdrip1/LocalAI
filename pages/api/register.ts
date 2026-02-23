import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../db';
import { users } from '../../schema';
import { hash } from 'bcrypt';
import { eq } from 'drizzle-orm';
import { logger } from '../../utils/logger';

const BCRYPT_SALT_ROUNDS = 10;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    logger.warn('Method not allowed for registration', { method: req.method });
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    logger.warn('Missing email or password for registration');
    return res.status(400).json({ error: 'Email and password are required' });
  }

  // Basic email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    logger.warn('Invalid email format for registration', { email });
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Basic password strength validation
  if (password.length < 8) {
    logger.warn('Password too short for registration');
    return res.status(400).json({ error: 'Password must be at least 8 characters long' });
  }

  try {
    const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (existingUser.length > 0) {
      logger.warn('Attempted to register with existing email', { email });
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const hashedPassword = await hash(password, BCRYPT_SALT_ROUNDS);

    const newUser = {
      id: crypto.randomUUID(),
      email,
      hashed_password: hashedPassword,
    };

    await db.insert(users).values(newUser);

    logger.info('User registered successfully', { email });
    return res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    logger.error('Registration error', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
}
