class ServiceError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ServiceError';
  }
}

class ValidationError extends ServiceError {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

class ConflictError extends ServiceError {
  constructor(message) {
    super(message);
    this.name = 'ConflictError';
  }
}

class NotFoundError extends ServiceError {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

class ForbiddenError extends ServiceError {
  constructor(message) {
    super(message);
    this.name = 'ForbiddenError';
  }
}

export function errMsg(err) {
  if (!err) return null;
  if (err instanceof ValidationError) return err.message;
  if (err instanceof ConflictError) return err.message;
  if (err instanceof NotFoundError) return err.message;
  if (err instanceof ForbiddenError) return err.message;
  // fallback
  console.error(err);
  return 'An unexpected error occurred. Please try again.';
}

export { ValidationError, ConflictError, NotFoundError, ForbiddenError, ServiceError };