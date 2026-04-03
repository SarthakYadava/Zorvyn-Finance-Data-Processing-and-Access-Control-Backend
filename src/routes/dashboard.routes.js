const router = require('express').Router();
const controller = require('../controllers/dashboard.controller');
const authenticate = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Summary and analytics endpoints
 */

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get total income, expenses, and net balance (All roles)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Financial summary
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 totalIncome: 165000
 *                 totalExpenses: 82400
 *                 netBalance: 82600
 */
router.get('/summary', authenticate, controller.getSummary);

/**
 * @swagger
 * /api/dashboard/category-summary:
 *   get:
 *     summary: Get totals grouped by category (Analyst, Admin)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Category-wise totals
 */
router.get('/category-summary', authenticate, roleGuard('admin', 'analyst'), controller.getCategorySummary);

/**
 * @swagger
 * /api/dashboard/recent:
 *   get:
 *     summary: Get 10 most recent transactions (All roles)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recent transactions
 */
router.get('/recent', authenticate, controller.getRecent);

/**
 * @swagger
 * /api/dashboard/trends:
 *   get:
 *     summary: Get monthly income/expense trends for last 12 months (Analyst, Admin)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly trends
 */
router.get('/trends', authenticate, roleGuard('admin', 'analyst'), controller.getTrends);

/**
 * @swagger
 * /api/dashboard/reset-demo:
 *   post:
 *     summary: Reset users and financial records to the default seeded dataset (Admin only)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Demo data reset successfully
 *       403:
 *         description: Insufficient permissions
 */
router.post('/reset-demo', authenticate, roleGuard('admin'), controller.resetDemoData);

module.exports = router;
