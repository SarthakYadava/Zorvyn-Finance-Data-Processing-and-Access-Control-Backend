const dashboardService = require('../services/dashboard.service');
const demoResetService = require('../services/demoReset.service');

async function getSummary(req, res, next) {
  try {
    const data = await dashboardService.getSummary();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getCategorySummary(req, res, next) {
  try {
    const data = await dashboardService.getCategorySummary();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getRecent(req, res, next) {
  try {
    const data = await dashboardService.getRecentTransactions();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getTrends(req, res, next) {
  try {
    const data = await dashboardService.getMonthlyTrends();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function resetDemoData(req, res, next) {
  try {
    const data = await demoResetService.resetDemoData();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

module.exports = { getSummary, getCategorySummary, getRecent, getTrends, resetDemoData };
