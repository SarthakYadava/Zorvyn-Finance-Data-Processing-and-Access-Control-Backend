const recordService = require('../services/record.service');

async function create(req, res, next) {
  try {
    const record = await recordService.create(req.body, req.user.id);
    res.status(201).json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
}

async function getAll(req, res, next) {
  try {
    const result = await recordService.getRecords(req.query);
    res.json({ success: true, data: result.records, meta: result.meta });
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const record = await recordService.getRecordById(req.params.id);
    res.json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);
    res.json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await recordService.deleteRecord(req.params.id);
    res.json({ success: true, data: { message: 'Record deleted successfully' } });
  } catch (err) {
    next(err);
  }
}

module.exports = { create, getAll, getById, update, remove };
