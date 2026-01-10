import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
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
        const { current_password, new_password } = body;

        // Validation
        if (!current_password || !new_password) {
            return NextResponse.json(
                { error: 'Current password and new password are required' },
                { status: 400 }
            );
        }

        if (new_password.length < 6) {
            return NextResponse.json(
                { error: 'New password must be at least 6 characters' },
                { status: 400 }
            );
        }

        // Fetch user with password hash
        const userWithHash = queryOne<User>(
            'SELECT * FROM users WHERE id = ?',
            [user.id]
        );

        if (!userWithHash) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Verify current password
        const isValidPassword = await bcrypt.compare(current_password, userWithHash.password_hash);

        if (!isValidPassword) {
            return NextResponse.json(
                { error: 'Current password is incorrect' },
                { status: 401 }
            );
        }

        // Hash new password
        const newPasswordHash = await bcrypt.hash(new_password, 10);

        // Update password
        execute(
            `UPDATE users 
       SET password_hash = ?, updated_at = ?
       WHERE id = ?`,
            [newPasswordHash, new Date().toISOString(), user.id]
        );

        return NextResponse.json({
            message: 'Password updated successfully'
        });

    } catch (error: any) {
        console.error('Password update error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
