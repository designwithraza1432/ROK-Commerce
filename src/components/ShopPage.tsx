import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Grid2x2, Grid3x3, LayoutGrid, List } from 'lucide-react';
import { ARCHIVE_MONTHS, PRODUCTS, SHOP_TAGS, STORE_CATEGORIES } from '../data/catalog';
import type {
  CategoryName,
  PageRoute,
  Product,
  ShopViewMode,
  SortOption,
} from '../types/store';
import {
  MAX_STORE_PRICE,
  MIN_STORE_PRICE,
  filterAndSortProducts,
  formatPKR,
  paginateItems,
} from '../utils/storeLogic';
import { RevealSection, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  onNavigate: (page: PageRoute) => void;
  searchQuery: string;
  onClearSearch: () => void;
  selectedCategory: CategoryName;
  onSelectCategory: (cat: CategoryName) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: Set<string>;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onNavigate,
  searchQuery,
  onClearSearch,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [sliderPrice, setSliderPrice] = useState<number>(MAX_STORE_PRICE);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(MAX_STORE_PRICE);
  const [selectedArchive, setSelectedArchive] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<ShopViewMode>('grid-4');
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(PRODUCTS, {
      searchQuery,
      category: selectedCategory,
      minPrice: MIN_STORE_PRICE,
      maxPrice: appliedMaxPrice,
      archiveMonth: selectedArchive,
      tag: selectedTag,
      sortBy,
    });
  }, [searchQuery, selectedCategory, appliedMaxPrice, selectedArchive, selectedTag, sortBy]);

  const pageSize = 12;
  const paginated = useMemo(
    () => paginateItems(filteredProducts, currentPage, pageSize),
    [filteredProducts, currentPage]
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'All Categories' ||
    appliedMaxPrice < MAX_STORE_PRICE ||
    Boolean(selectedArchive) ||
    Boolean(selectedTag);

  const resetAllFilters = () => {
    onClearSearch();
    onSelectCategory('All Categories');
    setSliderPrice(MAX_STORE_PRICE);
    setAppliedMaxPrice(MAX_STORE_PRICE);
    setSelectedArchive(null);
    setSelectedTag(null);
    setSortBy('default');
    setCurrentPage(1);
  };

  const gridClass =
    viewMode === 'list'
      ? 'grid grid-cols-1 gap-4'
      : viewMode === 'grid-2'
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-6'
      : viewMode === 'grid-3'
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
      : 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5';

  return (
    <div className="bg-white pb-16">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-gray-500">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-[#111827] font-medium hover:text-[#1F55FE] cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-400">Shop</span>
          {selectedCategory !== 'All Categories' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[#1F55FE] font-medium">{selectedCategory}</span>
            </>
          )}
        </nav>
      </div>

      {/* Main 2-Column Shop Layout */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-10 items-start">
        {/* Left Sidebar */}
        <RevealSection className="w-full lg:w-[270px] shrink-0">
        <aside className="w-full space-y-8">
          {/* Filter By Price */}
          <div className="space-y-4">
            <h2 className="text-[18px] font-bold text-[#111827]">Filter By Price</h2>
            <div className="pt-1">
              <label htmlFor="price-range-slider" className="sr-only">
                Maximum price filter
              </label>
              <input
                id="price-range-slider"
                type="range"
                min={MIN_STORE_PRICE}
                max={MAX_STORE_PRICE}
                step={50}
                value={sliderPrice}
                onChange={(e) => setSliderPrice(Number(e.target.value))}
                className="rok-slider w-full cursor-pointer"
              />
            </div>
            <div className="flex items-center justify-between text-[13px] tabular-nums">
              <span className="text-gray-500">Range:</span>
              <span className="font-bold text-[#111827]">
                {formatPKR(MIN_STORE_PRICE)} — {formatPKR(sliderPrice)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAppliedMaxPrice(sliderPrice);
                  setCurrentPage(1);
                }}
                className="px-6 py-2.5 bg-[#0A0A0A] hover:bg-[#1F55FE] text-white text-[13px] font-semibold rounded-md transition-colors cursor-pointer"
              >
                Filter
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-4 py-2.5 border border-gray-200 hover:border-gray-400 text-gray-700 text-[13px] font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Categories Filter */}
          <div className="space-y-3 border-t border-gray-100 pt-6">
            <h2 className="text-[16px] font-bold text-[#111827]">Categories</h2>
            <ul className="space-y-2 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('All Categories');
                    setCurrentPage(1);
                  }}
                  className={`cursor-pointer hover:text-[#1F55FE] transition-colors ${
                    selectedCategory === 'All Categories'
                      ? 'text-[#1F55FE] font-semibold'
                      : 'text-gray-600'
                  }`}
                >
                  All Products ({PRODUCTS.length})
                </button>
              </li>
              {STORE_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`cursor-pointer hover:text-[#1F55FE] transition-colors ${
                      selectedCategory === cat ? 'text-[#1F55FE] font-semibold' : 'text-gray-600'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Archives */}
          <div className="space-y-3 border-t border-gray-100 pt-6">
            <h2 className="text-[18px] font-bold text-[#111827]">Archives</h2>
            <ul className="space-y-2.5 text-[13px]">
              {ARCHIVE_MONTHS.map((month) => (
                <li key={month}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedArchive((prev) => (prev === month ? null : month));
                      setCurrentPage(1);
                    }}
                    className={`cursor-pointer hover:text-[#1F55FE] transition-colors ${
                      selectedArchive === month
                        ? 'text-[#1F55FE] font-semibold'
                        : 'text-gray-600'
                    }`}
                  >
                    {month}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="space-y-2.5 border-t border-gray-100 pt-6">
            <ul className="space-y-2.5 text-[13px]">
              {SHOP_TAGS.map((tag, index) => (
                <li key={`${tag}-${index}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTag((prev) => (prev === tag ? null : tag));
                      setCurrentPage(1);
                    }}
                    className={`cursor-pointer hover:text-[#1F55FE] transition-colors ${
                      selectedTag === tag ? 'text-[#1F55FE] font-semibold' : 'text-gray-600'
                    }`}
                  >
                    {tag}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        </RevealSection>

        {/* Right Product Catalog Area */}
        <div className="flex-1 min-w-0 w-full">
          {/* Toolbar: View Mode Icons + Sort By Dropdown */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-1.5 rounded transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'text-[#1F55FE]' : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid-2')}
                aria-label="2 column grid view"
                className={`p-1.5 rounded transition-colors cursor-pointer ${
                  viewMode === 'grid-2' ? 'text-[#1F55FE]' : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                <Grid2x2 className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid-3')}
                aria-label="3 column grid view"
                className={`p-1.5 rounded transition-colors cursor-pointer ${
                  viewMode === 'grid-3' ? 'text-[#1F55FE]' : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid-4')}
                aria-label="4 column grid view"
                className={`p-1.5 rounded transition-colors cursor-pointer ${
                  viewMode === 'grid-4' ? 'text-[#1F55FE]' : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>

              {hasActiveFilters && (
                <span className="text-xs text-gray-500 ml-2">
                  Showing {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="shop-sort-select" className="text-[13px] text-gray-500">
                Sort by
              </label>
              <select
                id="shop-sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setCurrentPage(1);
                }}
                className="h-10 px-4 rounded-md bg-[#F7F8FA] border border-gray-200 text-[12px] font-bold uppercase tracking-wide text-[#111827] focus:outline-none focus:border-[#1F55FE] cursor-pointer"
              >
                <option value="default">DEFAULT SORTING</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
                <option value="rating-desc">TOP RATED</option>
                <option value="discount-desc">BIGGEST DISCOUNT</option>
              </select>
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {paginated.items.length === 0 ? (
            <RevealSection className="bg-gray-50 border border-gray-200 rounded-xl py-16 px-6 text-center space-y-4">
              <p className="text-lg font-bold text-[#111827]">No matching products found</p>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Try adjusting your price range, clearing the search term, or browsing all categories.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-6 py-2.5 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white text-sm font-semibold cursor-pointer"
              >
                Reset All Filters
              </button>
            </RevealSection>
          ) : (
            <div data-testid="shop-product-grid">
              <StaggerGrid
                key={`${selectedCategory}-${sortBy}-${paginated.currentPage}-${viewMode}-${appliedMaxPrice}-${selectedArchive ?? ''}-${selectedTag ?? ''}`}
                className={gridClass}
                staggerDelay={0.035}
                immediate
              >
                {paginated.items.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard
                      product={product}
                      layout={viewMode === 'list' ? 'list' : 'grid'}
                      isWishlisted={wishlistIds.has(product.id)}
                      onSelectProduct={onSelectProduct}
                      onAddToCart={onAddToCart}
                      onToggleWishlist={onToggleWishlist}
                    />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}

          {/* Pagination Bar */}
          {paginated.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: paginated.totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => {
                    setCurrentPage(pageNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-9 h-9 rounded text-[13px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                    paginated.currentPage === pageNum
                      ? 'border-[#111827] bg-white text-[#111827]'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-[#1F55FE] hover:text-[#1F55FE]'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              {paginated.currentPage < paginated.totalPages && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) => Math.min(paginated.totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 h-9 rounded bg-[#0A0A0A] hover:bg-[#1F55FE] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Next Page
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
