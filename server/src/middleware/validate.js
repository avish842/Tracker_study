import ApiError from '../utils/ApiError.js';

/**
 * Zod validation middleware factory
 * @param {object} schema - Zod schema object with body, params, query properties
 * @returns {Function} Express middleware
 */
const validate = (schema) => {
  return (req, res, next) => {
    const errors = [];

    // Validate request body
    if (schema.body) {
      const result = schema.body.safeParse(req.body);
      if (!result.success) {
        result.error.issues.forEach((issue) => {
          errors.push({
            field: issue.path.join('.'),
            message: issue.message,
            location: 'body',
          });
        });
      } else {
        req.body = result.data;
      }
    }

    // Validate request params
    if (schema.params) {
      const result = schema.params.safeParse(req.params);
      if (!result.success) {
        result.error.issues.forEach((issue) => {
          errors.push({
            field: issue.path.join('.'),
            message: issue.message,
            location: 'params',
          });
        });
      } else {
        req.params = result.data;
      }
    }

    // Validate request query
    if (schema.query) {
      const result = schema.query.safeParse(req.query);
      if (!result.success) {
        result.error.issues.forEach((issue) => {
          errors.push({
            field: issue.path.join('.'),
            message: issue.message,
            location: 'query',
          });
        });
      } else {
        req.query = result.data;
      }
    }

    if (errors.length > 0) {
      throw ApiError.badRequest('Validation failed', errors);
    }

    next();
  };
};

export { validate };
export default validate;
