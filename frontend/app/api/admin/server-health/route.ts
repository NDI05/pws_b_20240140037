import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-helpers';
import { query } from '@/lib/db';
import * as os from 'os';
import * as si from 'systeminformation';

export async function GET(request: NextRequest) {
    const authResult = await requireAdmin(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    try {
        // Get CPU usage
        const cpuLoad = await si.currentLoad();
        const cpuUsage = cpuLoad.currentLoad;

        // Get Memory usage
        const totalMem = os.totalmem();
        const freeMem = os.freemem();
        const usedMem = totalMem - freeMem;
        const memoryUsage = (usedMem / totalMem) * 100;

        // Get Disk usage
        const fsSize = await si.fsSize();
        const mainDisk = fsSize[0]; // Get primary disk
        const diskUsage = mainDisk ? mainDisk.use : 0;

        // Calculate requests per minute from last minute
        const oneMinuteAgo = new Date(Date.now() - 60 * 1000).toISOString();
        const recentRequests = query<{ count: number }>(
            `SELECT COUNT(*) as count FROM usage_logs WHERE created_at >= ?`,
            [oneMinuteAgo]
        );
        const requestsPerMin = recentRequests && recentRequests.length > 0
            ? recentRequests[0].count
            : 0;

        return NextResponse.json({
            cpu: Math.round(cpuUsage),
            memory: Math.round(memoryUsage),
            disk: Math.round(diskUsage),
            requestsPerMin
        });

    } catch (error: any) {
        console.error('Server health fetch error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
