import { ApiError } from './errors';

// User-friendly error message mappings
const ERROR_MESSAGES: Record<string, string> = {
  // Client creation errors
  DUPLICATE_CLIENT_EMAIL: "A client with this email already exists. Open the existing record or use a different email.",
  CLIENT_CREATE_FAILED: "Failed to create client. Please check your information and try again.",
  
  // Upload errors
  MAX_FILES_EXCEEDED: "You can upload up to 10 files per upload.",
  TOTAL_SIZE_EXCEEDED: "Total upload size exceeds 100MB.",
  NO_VALID_FILES: "No valid files to upload.",
  UPLOAD_FAILED: "Upload failed. Please try again.",
  INVALID_CLIENT_ID: "Invalid client ID format.",
  NO_FILES: "No files provided.",
  UNAUTHORIZED: "Your session has expired. Please sign in again.",
  CLIENT_NOT_FOUND: "Client not found.",
  UNSUPPORTED_FILE_TYPE: "Unsupported file type (PDF, JPG/JPEG, PNG, TXT only).",
  
  // Network and server errors
  NETWORK_ERROR: "Network issue. Check your connection and try again.",
  TIMEOUT: "Request timed out. Please try again.",
  SERVER_ERROR: "Server error. Please try again later.",
  
  // Generic errors
  UNKNOWN_ERROR: "An unexpected error occurred. Please try again.",
  VALIDATION_ERROR: "Please check your input and try again.",
};

// Helper to convert API errors to user-friendly messages
export function toUserMessage(error: ApiError): string {
  // Check for specific error codes first
  if (error.code && ERROR_MESSAGES[error.code]) {
    return ERROR_MESSAGES[error.code];
  }
  
  // Check for specific status codes
  if (error.status === 401) {
    return ERROR_MESSAGES.UNAUTHORIZED;
  }
  
  if (error.status === 0) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }
  
  if (error.status === 408) {
    return ERROR_MESSAGES.TIMEOUT;
  }
  
  if (error.status >= 500) {
    return ERROR_MESSAGES.SERVER_ERROR;
  }
  
  // Return the error message if it's user-friendly, otherwise use generic
  if (error.message && !error.message.includes('Internal server error')) {
    return error.message;
  }
  
  return ERROR_MESSAGES.UNKNOWN_ERROR;
}

// Specific error message getters for common scenarios
export function getUploadErrorMessage(errorCode?: string, originalMessage?: string): string {
  if (!errorCode) return originalMessage || ERROR_MESSAGES.UPLOAD_FAILED;
  
  switch (errorCode) {
    case 'MAX_FILES_EXCEEDED':
      return ERROR_MESSAGES.MAX_FILES_EXCEEDED;
    case 'TOTAL_SIZE_EXCEEDED':
      return ERROR_MESSAGES.TOTAL_SIZE_EXCEEDED;
    case 'NO_VALID_FILES':
      return ERROR_MESSAGES.NO_VALID_FILES;
    case 'UNSUPPORTED_FILE_TYPE':
      return ERROR_MESSAGES.UNSUPPORTED_FILE_TYPE;
    case 'INVALID_CLIENT_ID':
      return ERROR_MESSAGES.INVALID_CLIENT_ID;
    case 'NO_FILES':
      return ERROR_MESSAGES.NO_FILES;
    case 'UNAUTHORIZED':
      return ERROR_MESSAGES.UNAUTHORIZED;
    case 'CLIENT_NOT_FOUND':
      return ERROR_MESSAGES.CLIENT_NOT_FOUND;
    default:
      return originalMessage || ERROR_MESSAGES.UPLOAD_FAILED;
  }
}
