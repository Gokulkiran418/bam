// Custom error classes for typed error handling
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(401, 'UNAUTHORIZED', message);
    this.name = 'UnauthorizedError';
  }
}

export class NetworkError extends ApiError {
  constructor(message = 'Network error occurred') {
    super(0, 'NETWORK_ERROR', message);
    this.name = 'NetworkError';
  }
}

export class TimeoutError extends ApiError {
  constructor(message = 'Request timed out') {
    super(408, 'TIMEOUT', message);
    this.name = 'TimeoutError';
  }
}

export class DuplicateResourceError extends ApiError {
  constructor(message = 'Resource already exists') {
    super(409, 'DUPLICATE_RESOURCE', message);
    this.name = 'DuplicateResourceError';
  }
}

export class ValidationError extends ApiError {
  constructor(
    message = 'Validation failed',
    public fields?: Record<string, string>
  ) {
    super(400, 'VALIDATION_ERROR', message);
    this.name = 'ValidationError';
  }
}

export class UploadError extends ApiError {
  constructor(
    message = 'Upload failed',
    public results?: Array<{ originalFilename: string; documentId?: string; status: string; error?: string; errorCode?: string }>
  ) {
    super(400, 'UPLOAD_ERROR', message);
    this.name = 'UploadError';
  }
}

// Helper to map axios errors to our custom error types
export function mapAxiosError(error: any): ApiError {
  if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
    return new TimeoutError();
  }
  
  if (!error.response) {
    return new NetworkError();
  }
  
  const { status, data } = error.response;
  const code = data?.code || 'UNKNOWN_ERROR';
  const message = data?.message || error.message || 'An error occurred';
  
  switch (status) {
    case 400:
      if (code === 'DUPLICATE_CLIENT_EMAIL') {
        return new DuplicateResourceError(message);
      }
      if (code === 'VALIDATION_ERROR') {
        return new ValidationError(message, data?.fields);
      }
      if (code === 'UPLOAD_ERROR') {
        return new UploadError(message, data?.results);
      }
      return new ValidationError(message);
    case 401:
      return new UnauthorizedError(message);
    case 409:
      return new DuplicateResourceError(message);
    case 500:
      return new ApiError(status, 'SERVER_ERROR', message);
    default:
      return new ApiError(status, code, message, data);
  }
}
