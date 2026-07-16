/**
 * Pagination utility for offset-based pagination
 */

/**
 * Parse pagination parameters from query string
 * @param {object} query - Express query object
 * @returns {object} { page, limit, skip }
 */
export const parsePagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

/**
 * Build pagination metadata from results
 * @param {number} total - Total number of documents
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @returns {object} Pagination metadata
 */
export const buildPaginationMeta = (total, page, limit) => {
  const totalPages = Math.ceil(total / limit);

  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

/**
 * Apply pagination to a Mongoose query
 * @param {object} query - Mongoose query
 * @param {number} skip - Number of docs to skip
 * @param {number} limit - Number of docs to return
 * @returns {object} Modified query
 */
export const applyPagination = (query, skip, limit) => {
  return query.skip(skip).limit(limit);
};
