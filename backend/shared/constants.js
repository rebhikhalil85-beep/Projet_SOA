module.exports = {
  // HTTP Status Codes
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
  },

  // Error Messages
  ERROR_MESSAGES: {
    DATABASE_CONNECTION: 'Database connection failed',
    USER_NOT_FOUND: 'User not found',
    PRODUCT_NOT_FOUND: 'Product not found',
    INVALID_EMAIL: 'Invalid email format',
    EMAIL_ALREADY_EXISTS: 'Email already exists',
    INVALID_PRICE: 'Price must be a positive number',
    REQUIRED_FIELD: 'This field is required',
    UNAUTHORIZED_ACCESS: 'Unauthorized access'
  },

  // Success Messages
  SUCCESS_MESSAGES: {
    USER_CREATED: 'User created successfully',
    USER_UPDATED: 'User updated successfully',
    USER_DELETED: 'User deleted successfully',
    PRODUCT_CREATED: 'Product created successfully',
    PRODUCT_UPDATED: 'Product updated successfully',
    PRODUCT_DELETED: 'Product deleted successfully'
  },

  // Validation Rules
  VALIDATION: {
    USER: {
      NAME_MIN_LENGTH: 2,
      NAME_MAX_LENGTH: 50,
      EMAIL_MAX_LENGTH: 100
    },
    PRODUCT: {
      NAME_MIN_LENGTH: 2,
      NAME_MAX_LENGTH: 100,
      DESCRIPTION_MAX_LENGTH: 500,
      PRICE_MIN: 0,
      PRICE_MAX: 1000000
    }
  },

  // Service Names
  SERVICES: {
    USER: 'user-service',
    PRODUCT: 'product-service',
    GATEWAY: 'api-gateway'
  }
};