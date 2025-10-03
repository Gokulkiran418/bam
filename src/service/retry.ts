// Retry utility with exponential backoff
export interface RetryOptions {
  retries?: number;
  baseMs?: number;
  retryOn?: (error: any) => boolean;
}

const DEFAULT_RETRY_OPTIONS: Required<RetryOptions> = {
  retries: 3,
  baseMs: 1000,
  retryOn: (error: any) => {
    // Retry on network errors, timeouts, and specific HTTP status codes
    if (!error.response) return true; // Network error
    if (error.code === 'ECONNABORTED') return true; // Timeout
    if (error.response.status === 408) return true; // Request Timeout
    if (error.response.status === 429) return true; // Too Many Requests
    if (error.response.status === 503) return true; // Service Unavailable
    if (error.response.status === 504) return true; // Gateway Timeout
    return false;
  }
};

export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const { retries, baseMs, retryOn } = { ...DEFAULT_RETRY_OPTIONS, ...options };
  
  let lastError: any;
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      
      // Don't retry if we've exhausted retries or if error shouldn't be retried
      if (attempt === retries || !retryOn(error)) {
        throw error;
      }
      
      // Calculate delay with exponential backoff and jitter
      const delay = baseMs * Math.pow(2, attempt) + Math.random() * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
}

// Special retry for create operations - only retry on pure network timeout
export async function withCreateRetry<T>(
  fn: () => Promise<T>
): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    // Only retry if it's a network timeout with no server response
    if (error.code === 'ECONNABORTED' && !error.response) {
      // Single retry with short delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return await fn();
    }
    throw error;
  }
}
