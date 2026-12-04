export type AppErrorCategory =
  | 'network'
  | 'validation'
  | 'unauthenticated'
  | 'forbidden'
  | 'not_found'
  | 'rate_limited'
  | 'server'
  | 'unknown';

export class AppError extends Error {
  readonly category: AppErrorCategory;
  readonly retryable: boolean;

  constructor(
    message: string,
    category: AppErrorCategory = 'unknown',
    retryable = true,
  ) {
    super(message);
    this.name = 'AppError';
    this.category = category;
    this.retryable = retryable;
  }
}

export function normalizeError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('network') || msg.includes('fetch') || msg.includes('timeout')) {
      return new AppError(
        'Connection looks unstable. Please check your internet and try again.',
        'network',
        true,
      );
    }
    return new AppError(
      'Something went wrong while loading content. Please try again.',
      'unknown',
      true,
    );
  }
  return new AppError(
    'An unexpected error occurred. Please try again.',
    'unknown',
    true,
  );
}
