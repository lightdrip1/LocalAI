
import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../db';
import { users } from '../../schema';
import { compare } from 'bcrypt';
import { eq } from 'drizzle-orm';
import jwt from 'jsonwebtoken';
import { logger } from '../../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key'; // It's important to use an environment variable for this

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    logger.warn('Method not allowed for login', { method: req.method });
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    logger.warn('Missing email or password for login');
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (user.length === 0) {
      logger.warn('Login attempt with non-existent email', { email });
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordMatch = await compare(password, user[0].hashed_password);

    if (!passwordMatch) {
      logger.warn('Invalid password for login attempt', { email });
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user[0].id, email: user[0].email }, JWT_SECRET, { expiresIn: '1h' });

    logger.info('User logged in successfully', { email });
    return res.status(200).json({ token });
  } catch (error) {
    logger.error('Login error', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
}
