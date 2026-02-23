
import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../db';
import { subscriptions, purchases } from '../../schema';
import { eq } from 'drizzle-orm';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  const token = authorization.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

    const userSubscriptions = await db.select().from(subscriptions).where(eq(subscriptions.user_id, decoded.userId));
    const userPurchases = await db.select().from(purchases).where(eq(purchases.user_id, decoded.userId));

    return res.status(200).json({ subscriptions: userSubscriptions, purchases: userPurchases });
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
