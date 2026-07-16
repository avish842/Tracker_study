/**
 * BaseRepository - Generic data access layer with soft delete, pagination,
 * filtering, sorting, and population support.
 */
export default class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data) {
    const doc = await this.model.create(data);
    return doc;
  }

  async findById(id, populateFields = []) {
    let query = this.model.findOne({ _id: id, isDeleted: false });
    populateFields.forEach((field) => {
      query = query.populate(field);
    });
    return query.lean();
  }

  async findOne(filter = {}, populateFields = []) {
    let query = this.model.findOne({ ...filter, isDeleted: false });
    populateFields.forEach((field) => {
      query = query.populate(field);
    });
    return query.lean();
  }

  async findAll({
    filter = {},
    sort = { createdAt: -1 },
    page = 1,
    limit = 20,
    populate = [],
    select = '',
  } = {}) {
    const skip = (page - 1) * limit;
    const queryFilter = { ...filter, isDeleted: false };

    let query = this.model
      .find(queryFilter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    if (select) query = query.select(select);
    populate.forEach((field) => {
      query = query.populate(field);
    });

    const [docs, total] = await Promise.all([
      query.lean(),
      this.model.countDocuments(queryFilter),
    ]);

    return {
      data: docs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }

  async update(id, data) {
    const doc = await this.model.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { $set: data },
      { new: true, runValidators: true }
    );
    return doc;
  }

  async softDelete(id) {
    return this.model.findByIdAndUpdate(
      id,
      { $set: { isDeleted: true, deletedAt: new Date() } },
      { new: true }
    );
  }

  async hardDelete(id) {
    return this.model.findByIdAndDelete(id);
  }

  async count(filter = {}) {
    return this.model.countDocuments({ ...filter, isDeleted: false });
  }

  async exists(filter = {}) {
    const doc = await this.model.exists({ ...filter, isDeleted: false });
    return !!doc;
  }

  async aggregate(pipeline) {
    return this.model.aggregate(pipeline);
  }

  async bulkUpdate(filter, data) {
    return this.model.updateMany(filter, { $set: data });
  }

  async findByIdAndPopulate(id, populateFields) {
    let query = this.model.findOne({ _id: id, isDeleted: false });
    populateFields.forEach((p) => {
      query = query.populate(p);
    });
    return query;
  }

  async search(searchQuery, fields, { page = 1, limit = 20 } = {}) {
    const skip = (page - 1) * limit;
    const regex = new RegExp(searchQuery, 'i');
    const orConditions = fields.map((field) => ({ [field]: regex }));

    const filter = { $or: orConditions, isDeleted: false };

    const [docs, total] = await Promise.all([
      this.model.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      this.model.countDocuments(filter),
    ]);

    return {
      data: docs,
      pagination: {
        page, limit, total,
        pages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }
}
