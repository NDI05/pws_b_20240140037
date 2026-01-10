import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { execute, queryOne } from '@/lib/db';
import { generateToken } from '@/lib/jwt';
import { User } from '@/types/database';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password, full_name, company } = body;

        // Validation
        if (!email || !password || !full_name) {
            return NextResponse.json(
                { error: 'Email, password, and full name are required' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = queryOne<User>(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (existingUser) {
            return NextResponse.json(
                { error: 'Email already registered' },
                { status: 400 }
            );
        }

        // Hash password
        const password_hash = await bcrypt.hash(password, 10);

        // Create user
        const userId = uuidv4();
        const now = new Date().toISOString();

        execute(
            `INSERT INTO users (id, email, password_hash, full_name, company, role, is_active, is_verified, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, email, password_hash, full_name, company || '', 'USER', 1, 0, now, now]
        );

        // Fetch created user
        const user = queryOne<User>(
            'SELECT id, email, full_name, company, role, is_active, created_at FROM users WHERE id = ?',
            [userId]
        );

        if (!user) {
            return NextResponse.json(
                { error: 'Failed to create user' },
                { status: 500 }
            );
        }

        // Generate JWT
        // Add password_hash for token generation
        const userWithHash = { ...user, password_hash };
        const token = generateToken(userWithHash as User);

        return NextResponse.json({
            user: {
                id: user.id,
                email: user.email,
                full_name: user.full_name,
                company: user.company,
                role: user.role
            },
            token
        }, { status: 201 });

    } catch (error: any) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
