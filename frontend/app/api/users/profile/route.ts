import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { execute, queryOne } from '@/lib/db';
import { User } from '@/types/database';

export async function PUT(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    try {
        const body = await request.json();
        const { full_name, email, company } = body;

        // Validation
        if (!full_name || !email) {
            return NextResponse.json(
                { error: 'Full name and email are required' },
                { status: 400 }
            );
        }

        // Check if email is being changed and if it's already taken
        if (email !== user.email) {
            const existingUser = queryOne<User>(
                'SELECT * FROM users WHERE email = ? AND id != ?',
                [email, user.id]
            );

            if (existingUser) {
                return NextResponse.json(
                    { error: 'Email already in use by another account' },
                    { status: 400 }
                );
            }
        }

        // Update user profile
        execute(
            `UPDATE users 
       SET full_name = ?, email = ?, company = ?, updated_at = ?
       WHERE id = ?`,
            [full_name, email, company || '', new Date().toISOString(), user.id]
        );

        // Fetch updated user
        const updatedUser = queryOne<User>(
            'SELECT id, email, full_name, company, role, is_active FROM users WHERE id = ?',
            [user.id]
        );

        return NextResponse.json(updatedUser);

    } catch (error: any) {
        console.error('Profile update error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
