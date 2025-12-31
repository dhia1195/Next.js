export const runtime = 'nodejs';

import { db } from '@/lib/db';
import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const [rows]: any = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 401 }
      );
    }

    const user = rows[0];

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return NextResponse.json(
        { message: 'Invalid password' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      id: user.id,
      email: user.email,
      username: user.username,
    });

  } catch (error: any) {
    console.error('LOGIN ERROR 👉', error);

    return NextResponse.json(
      { message: 'Server error', error: error.message },
      { status: 500 }
    );
  }
}
