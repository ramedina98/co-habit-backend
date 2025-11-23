interface DatabasePagination {
  getOffset(): number;
  getLimit(): number;
}

export default DatabasePagination;
