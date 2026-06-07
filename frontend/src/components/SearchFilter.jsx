import { HiOutlineMagnifyingGlass, HiOutlineFunnel, HiOutlineXMark } from 'react-icons/hi2';
import { CATEGORIES, SORT_OPTIONS } from '../utils/constants';
import { useState } from 'react';

const SearchFilter = ({ filters, onFilterChange, onClear }) => {
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    filters.category || filters.startDate || filters.endDate || filters.minAmount || filters.maxAmount;

  return (
    <div className="space-y-3 animate-fade-in">
      {/* Search & Sort Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <HiOutlineMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={filters.search || ''}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="input !pl-10"
            id="search-input"
          />
        </div>

        {/* Sort */}
        <select
          value={filters.sort || '-date'}
          onChange={(e) => onFilterChange('sort', e.target.value)}
          className="input select w-full sm:w-48"
          id="sort-select"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn ${hasActiveFilters ? 'btn-primary' : 'btn-secondary'} whitespace-nowrap`}
          id="filter-toggle-btn"
        >
          <HiOutlineFunnel className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-white" />
          )}
        </button>
      </div>

      {/* Expandable Filters */}
      {showFilters && (
        <div className="card p-4 animate-slide-in-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category */}
            <div>
              <label className="label">Category</label>
              <select
                value={filters.category || ''}
                onChange={(e) => onFilterChange('category', e.target.value)}
                className="input select"
                id="filter-category"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div>
              <label className="label">From Date</label>
              <input
                type="date"
                value={filters.startDate || ''}
                onChange={(e) => onFilterChange('startDate', e.target.value)}
                className="input"
                id="filter-start-date"
              />
            </div>

            {/* End Date */}
            <div>
              <label className="label">To Date</label>
              <input
                type="date"
                value={filters.endDate || ''}
                onChange={(e) => onFilterChange('endDate', e.target.value)}
                className="input"
                id="filter-end-date"
              />
            </div>

            {/* Amount Range */}
            <div>
              <label className="label">Amount Range</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minAmount || ''}
                  onChange={(e) => onFilterChange('minAmount', e.target.value)}
                  className="input"
                  min="0"
                  id="filter-min-amount"
                />
                <span className="text-slate-400">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxAmount || ''}
                  onChange={(e) => onFilterChange('maxAmount', e.target.value)}
                  className="input"
                  min="0"
                  id="filter-max-amount"
                />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={onClear}
                className="btn btn-ghost text-xs"
                id="clear-filters-btn"
              >
                <HiOutlineXMark className="w-3.5 h-3.5" />
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
