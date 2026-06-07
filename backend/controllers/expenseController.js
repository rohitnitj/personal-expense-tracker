const Expense = require('../models/Expense');
const { convertToCSV } = require('../utils/csvExport');

/**
 * @desc    Get all expenses (paginated, filtered, sorted, searchable)
 * @route   GET /api/expenses
 * @access  Private
 */
const getExpenses = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = '-date',
      category,
      startDate,
      endDate,
      minAmount,
      maxAmount,
      search,
    } = req.query;

    // Build filter query
    const filter = { userId: req.user._id };

    if (category) {
      filter.category = category;
    }

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    if (minAmount || maxAmount) {
      filter.amount = {};
      if (minAmount) filter.amount.$gte = Number(minAmount);
      if (maxAmount) filter.amount.$lte = Number(maxAmount);
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { notes: { $regex: search, $options: 'i' } },
      ];
    }

    // Sort mapping for user-friendly sort params
    const sortMap = {
      '-date': { date: -1 },
      'date': { date: 1 },
      '-amount': { amount: -1 },
      'amount': { amount: 1 },
      '-createdAt': { createdAt: -1 },
      'createdAt': { createdAt: 1 },
    };

    const sortOption = sortMap[sort] || { date: -1 };
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Execute query with pagination
    const [expenses, total] = await Promise.all([
      Expense.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Expense.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        expenses,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single expense by ID
 * @route   GET /api/expenses/:id
 * @access  Private
 */
const getExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    res.json({
      success: true,
      data: { expense },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new expense
 * @route   POST /api/expenses
 * @access  Private
 */
const createExpense = async (req, res, next) => {
  try {
    const { title, amount, category, date, notes } = req.body;

    const expense = await Expense.create({
      userId: req.user._id,
      title,
      amount,
      category,
      date: date || Date.now(),
      notes,
    });

    res.status(201).json({
      success: true,
      data: { expense },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an expense
 * @route   PUT /api/expenses/:id
 * @access  Private
 */
const updateExpense = async (req, res, next) => {
  try {
    const { title, amount, category, date, notes } = req.body;

    let expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    expense = await Expense.findByIdAndUpdate(
      req.params.id,
      { title, amount, category, date, notes },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: { expense },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an expense
 * @route   DELETE /api/expenses/:id
 * @access  Private
 */
const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    await Expense.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard stats (total, monthly, by category, recent)
 * @route   GET /api/expenses/stats
 * @access  Private
 */
const getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Current month boundaries
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    // Run all aggregations in parallel
    const [totalResult, monthlyResult, categoryResult, recentExpenses, expenseCount] =
      await Promise.all([
        // Total expenses all time
        Expense.aggregate([
          { $match: { userId } },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ]),
        // This month's expenses
        Expense.aggregate([
          {
            $match: {
              userId,
              date: { $gte: startOfMonth, $lte: endOfMonth },
            },
          },
          { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
        ]),
        // Category breakdown
        Expense.aggregate([
          { $match: { userId } },
          {
            $group: {
              _id: '$category',
              total: { $sum: '$amount' },
              count: { $sum: 1 },
            },
          },
          { $sort: { total: -1 } },
        ]),
        // Recent 5 transactions
        Expense.find({ userId })
          .sort({ date: -1 })
          .limit(5)
          .lean(),
        // Total expense count
        Expense.countDocuments({ userId }),
      ]);

    res.json({
      success: true,
      data: {
        totalExpenses: totalResult[0]?.total || 0,
        monthlyExpenses: monthlyResult[0]?.total || 0,
        monthlyCount: monthlyResult[0]?.count || 0,
        categoryBreakdown: categoryResult.map((cat) => ({
          category: cat._id,
          total: cat.total,
          count: cat.count,
        })),
        recentTransactions: recentExpenses,
        totalCount: expenseCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get monthly trend analytics
 * @route   GET /api/expenses/analytics
 * @access  Private
 */
const getAnalytics = async (req, res, next) => {
  try {
    const { months = 6 } = req.query;
    const userId = req.user._id;

    // Calculate start date (N months ago)
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - parseInt(months) + 1);
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);

    const monthlyTrend = await Expense.aggregate([
      {
        $match: {
          userId,
          date: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
          },
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 },
      },
    ]);

    // Fill in missing months with zero values
    const result = [];
    const now = new Date();
    for (let i = parseInt(months) - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = d.getFullYear();
      const month = d.getMonth() + 1;

      const found = monthlyTrend.find(
        (m) => m._id.year === year && m._id.month === month
      );

      result.push({
        year,
        month,
        label: d.toLocaleString('default', { month: 'short', year: 'numeric' }),
        total: found?.total || 0,
        count: found?.count || 0,
      });
    }

    res.json({
      success: true,
      data: { monthlyTrend: result },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Export expenses as CSV
 * @route   GET /api/expenses/export
 * @access  Private
 */
const exportExpenses = async (req, res, next) => {
  try {
    const { category, startDate, endDate, minAmount, maxAmount, search } =
      req.query;

    // Build filter (same as getExpenses)
    const filter = { userId: req.user._id };

    if (category) filter.category = category;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    if (minAmount || maxAmount) {
      filter.amount = {};
      if (minAmount) filter.amount.$gte = Number(minAmount);
      if (maxAmount) filter.amount.$lte = Number(maxAmount);
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { notes: { $regex: search, $options: 'i' } },
      ];
    }

    const expenses = await Expense.find(filter)
      .sort({ date: -1 })
      .lean();

    const csv = convertToCSV(expenses);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=expenses_${Date.now()}.csv`
    );
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
  getStats,
  getAnalytics,
  exportExpenses,
};
