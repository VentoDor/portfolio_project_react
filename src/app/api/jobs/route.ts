
import { NextRequest, NextResponse } from 'next/server';
import db from '@/server/db';
import { v4 as uuid } from 'uuid';

export async function GET() {
  const rows = db.prepare('SELECT * FROM jobs LIMIT 200').all();
  return NextResponse.json(rows);
}
export async function POST(req: NextRequest) {
  const body = await req.json();
  const id = uuid();
  const stmt = db.prepare('INSERT INTO jobs (id,title,company,status,userId) VALUES (?,?,?,?,?)');
  stmt.run(id, body.title, body.company, body.status ?? 'applied', 'demo-user');
  return NextResponse.json({ id, ...body, status: body.status ?? 'applied' });
}
