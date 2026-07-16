/**
 * Standardized API response class
 */
class ApiResponse {
  /**
   * @param {number} statusCode - HTTP status code
   * @param {*} data - Response data
   * @param {string} message - Response message
   */
  constructor(statusCode, data = null, message = 'Success') {
    this.statusCode = statusCode;
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
  }

  /**
   * Send as Express response
   * @param {object} res - Express response object
   * @returns {object} Express response
   */
  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }

  /**
   * 200 OK
   */
  static ok(data, message = 'Success') {
    return new ApiResponse(200, data, message);
  }

  /**
   * 201 Created
   */
  static created(data, message = 'Created successfully') {
    return new ApiResponse(201, data, message);
  }

  /**
   * 204 No Content
   */
  static noContent(message = 'Deleted successfully') {
    return new ApiResponse(204, null, message);
  }

  /**
   * Paginated response
   */
  static paginated(data, pagination, message = 'Success') {
    const response = new ApiResponse(200, data, message);
    response.pagination = pagination;
    return response;
  }

  /**
   * Send paginated response
   */
  sendPaginated(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
      pagination: this.pagination,
    });
  }
}

export default ApiResponse;
