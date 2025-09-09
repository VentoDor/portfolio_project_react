
import { NextRequest, NextResponse } from 'next/server';
import db from '@/server/db';
import { v4 as uuid } from 'uuid';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const user = db.prepare('SELECT * FROM users WHERE email=?').get(email);
  if (!user) {
    const id = uuid();
    db.prepare('INSERT INTO users (id,email,password) VALUES (?,?,?)').run(id, email, password);
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set('token', 'fake-jwt', { httpOnly: true, sameSite: 'lax', path: '/' });
  return res;
}
