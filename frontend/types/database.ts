// Database type definitions matching SQLAlchemy models

export enum UserRole {
    USER = 'USER',
    ADMIN = 'ADMIN'
}

export interface User {
    id: string;
    email: string;
    password_hash: string;
    full_name: string;
    company: string;
    role: UserRole;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface APIKey {
    id: string;
    user_id: string;
    key: string;
    name: string;
    key_prefix: string;
    usage_limit: number;
    usage_count: number;
    is_active: boolean;
    created_at: string;
    last_used: string | null;
    expires_at: string | null;
}

export interface UsageLog {
    id: string;
    user_id: string;
    api_key_id: string;
    endpoint: string;
    method: string;
    keyword: string | null;
    status_code: number;
    response_time: number;
    data_points: number;
    error_message: string | null;
    ip_address: string | null;
    user_agent: string | null;
    created_at: string;
}

export interface SentimentAnalysis {
    id: number;
    keyword: string;
    source: string;
    data: string; // JSON string
    cached_at: string;
    expires_at: string;
}

// API Response types
export interface DashboardStats {
    totalApiCalls: number;
    activeApiKeys: number;
    successRate: number;
    avgResponseTime: number;
}

export interface RecentActivity {
    endpoint: string;
    keyword: string | null;
    status_code: number;
    response_time: number;
    created_at: string;
}
