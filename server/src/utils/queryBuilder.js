/**
 * Query builder utility for building dynamic Mongoose queries
 */
class QueryBuilder {
  /**
   * @param {object} query - Mongoose query
   * @param {object} queryParams - Request query parameters
   */
  constructor(query, queryParams) {
    this.query = query;
    this.queryParams = queryParams;
  }

  /**
   * Apply search filter (text search on specified fields)
   * @param {string[]} fields - Fields to search
   * @returns {QueryBuilder}
   */
  search(fields = []) {
    if (this.queryParams.search && fields.length > 0) {
      const searchRegex = new RegExp(this.queryParams.search, 'i');
      const searchConditions = fields.map((field) => ({
        [field]: searchRegex,
      }));
      this.query = this.query.find({ $or: searchConditions });
    }
    return this;
  }

  /**
   * Apply filter conditions
   * @param {object} filterMap - Map of query param names to field names
   * @returns {QueryBuilder}
   */
  filter(filterMap = {}) {
    const filterObj = {};

    for (const [paramName, fieldName] of Object.entries(filterMap)) {
      if (this.queryParams[paramName] !== undefined && this.queryParams[paramName] !== '') {
        filterObj[fieldName] = this.queryParams[paramName];
      }
    }

    if (Object.keys(filterObj).length > 0) {
      this.query = this.query.find(filterObj);
    }

    return this;
  }

  /**
   * Apply date range filter
   * @param {string} field - Date field name
   * @param {string} fromParam - Query param name for start date
   * @param {string} toParam - Query param name for end date
   * @returns {QueryBuilder}
   */
  dateRange(field, fromParam = 'from', toParam = 'to') {
    const dateFilter = {};

    if (this.queryParams[fromParam]) {
      dateFilter.$gte = new Date(this.queryParams[fromParam]);
    }
    if (this.queryParams[toParam]) {
      dateFilter.$lte = new Date(this.queryParams[toParam]);
    }

    if (Object.keys(dateFilter).length > 0) {
      this.query = this.query.find({ [field]: dateFilter });
    }

    return this;
  }

  /**
   * Apply sorting
   * @param {string} defaultSort - Default sort field
   * @returns {QueryBuilder}
   */
  sort(defaultSort = '-createdAt') {
    if (this.queryParams.sort) {
      const sortFields = this.queryParams.sort.split(',').join(' ');
      this.query = this.query.sort(sortFields);
    } else {
      this.query = this.query.sort(defaultSort);
    }
    return this;
  }

  /**
   * Select specific fields
   * @param {string} defaultFields - Default fields to select
   * @returns {QueryBuilder}
   */
  select(defaultFields = '') {
    if (this.queryParams.fields) {
      const fields = this.queryParams.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else if (defaultFields) {
      this.query = this.query.select(defaultFields);
    }
    return this;
  }

  /**
   * Apply population
   * @param {string|object|Array} populateFields - Fields to populate
   * @returns {QueryBuilder}
   */
  populate(populateFields) {
    if (populateFields) {
      if (Array.isArray(populateFields)) {
        populateFields.forEach((field) => {
          this.query = this.query.populate(field);
        });
      } else {
        this.query = this.query.populate(populateFields);
      }
    }
    return this;
  }

  /**
   * Apply pagination
   * @param {number} skip
   * @param {number} limit
   * @returns {QueryBuilder}
   */
  paginate(skip, limit) {
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }

  /**
   * Build and return the query
   * @returns {object} Mongoose query
   */
  build() {
    return this.query;
  }
}

export default QueryBuilder;
