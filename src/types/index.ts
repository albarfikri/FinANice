export interface ApiReponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface PaginationParams {
    page: number;
    limit: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

export interface PaginatedReponse<T> extends ApiReponse<T> {
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

export interface AuthUser {
    id: string;
    email: string;
    name: string;
    role: string;
}