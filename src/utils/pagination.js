function paginate(page, limit) {
  const currentPage = Math.max(1, parseInt(page) || 1);
  // capping at 100 so nobody accidentally fetches the entire table
  const pageSize = Math.min(100, Math.max(1, parseInt(limit) || 20));
  const skip = (currentPage - 1) * pageSize;

  return {
    skip,
    take: pageSize,
    meta(total) {
      return {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      };
    },
  };
}

module.exports = { paginate };
