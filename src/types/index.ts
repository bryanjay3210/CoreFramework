/**
 * Shared TypeScript type definitions
 * Add your custom types here
 */

/**
 * User type matching Prisma schema
 */
export type User = {
  id: string;
  clerkId: string;
  email: string;
  name: string | null;
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
};

/**
 * Post type matching Prisma schema
 */
export type Post = {
  id: string;
  title: string;
  content: string;
  published: boolean;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
};

/**
 * API response wrapper type
 */
export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Pagination params
 */
export type PaginationParams = {
  page?: number;
  pageSize?: number;
};

/**
 * Paginated response
 */
export type PaginatedResponse<T> = {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
};