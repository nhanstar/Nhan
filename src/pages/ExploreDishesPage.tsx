import { useMemo, useState, type FormEvent } from 'react';
import type { PageRoute } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { DISHES, DISH_CATEGORIES, type DishCategory } from '../data/dishes';

interface ExploreDishesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const ITEMS_PER_PAGE = 8;

function normalizeVietnamese(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function ExploreDishesPage({ onNavigate }: ExploreDishesPageProps) {
  const [activeCategory, setActiveCategory] = useState<DishCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredDishes = useMemo(() => {
    const rawQuery = searchQuery.trim().toLowerCase();
    const normQuery = normalizeVietnamese(rawQuery);

    return DISHES.filter((dish) => {
      const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
      if (!matchesCategory) return false;
      if (!rawQuery) return true;

      const nameLower = dish.name.toLowerCase();
      const descLower = dish.shortDescription.toLowerCase();
      const catLower = dish.categoryLabel.toLowerCase();
      return (
        nameLower.includes(rawQuery) ||
        descLower.includes(rawQuery) ||
        catLower.includes(rawQuery) ||
        normalizeVietnamese(nameLower).includes(normQuery) ||
        normalizeVietnamese(catLower).includes(normQuery)
      );
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredDishes.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedDishes = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredDishes.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredDishes, safePage]);

  const handleCategoryChange = (cat: DishCategory) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <>
      {/* 1. BANNER TIÊU ĐỀ */}
      <section className="bg-vang-kem border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-md items-start">
          <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
            Thực đơn di sản
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-nau-dam text-balance">
            Khám Phá Đặc Sản Xứ Huế
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Tuyển chọn những món ăn làm nên linh hồn ẩm thực cố đô, từ tô bún bò nồng nàn hương sả đến những thức bánh dân dã và chén chè cung đình thanh tao.
          </p>
        </div>
      </section>

      {/* 2. THANH TÌM KIẾM & BỘ LỌC DANH MỤC */}
      <section className="py-gutter-xl bg-trang-nga border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="flex items-center bg-light-surface-container-lowest border border-light-outline-variant rounded px-gutter-md py-2 w-full lg:max-w-md focus-within:border-nau-dam focus-within:ring-1 focus-within:ring-nau-dam"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                aria-label="Tìm kiếm món ăn Huế"
                placeholder="Tìm món ăn (Bún bò, Bánh bèo, Chè)..."
                className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-nau-dam text-trang-nga hover:bg-nau-dat transition-colors duration-state-change ml-gutter-sm shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  search
                </span>
              </button>
            </form>

            <p className="font-body text-body-md text-light-on-surface-variant">
              Hiển thị{' '}
              <span className="font-label text-nau-dam tabular-nums">
                {paginatedDishes.length}
              </span>{' '}
              / <span className="tabular-nums">{filteredDishes.length}</span> đặc sản Huế
            </p>
          </div>

          {/* Bộ lọc danh mục */}
          <div
            role="group"
            aria-label="Bộ lọc danh mục món ăn"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {DISH_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={
                    isSelected
                      ? 'px-gutter-md py-2 rounded-full bg-nau-dam text-trang-nga font-label text-label-lg hover:bg-nau-dat transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0'
                      : 'px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-nau-dam font-label text-label-lg hover:bg-nau-dat hover:text-trang-nga hover:border-nau-dat transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0'
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LƯỚI SẢN PHẨM 4 CỘT */}
      <section className="py-section bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          {paginatedDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {paginatedDishes.map((dish) => (
                <article
                  key={dish.slug}
                  className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm hover:border-nau-dat transition-colors duration-state-change flex flex-col h-full"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'detail', slug: dish.slug })}
                    className="aspect-[4/3] overflow-hidden bg-vang-kem block w-full cursor-pointer text-left"
                  >
                    <SafeImage
                      src={dish.image}
                      alt={dish.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                  </button>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                    <div className="flex flex-col gap-gutter-sm">
                      <header>
                        <p className="font-label text-label-md text-nau-dat">
                          {dish.categoryLabel}
                        </p>
                        <h2 className="font-headline text-headline-sm text-nau-dam">
                          {dish.name}
                        </h2>
                      </header>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {dish.shortDescription}
                      </p>
                    </div>
                    <footer>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'detail', slug: dish.slug })}
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-nau-dam text-nau-dam font-label text-label-lg hover:bg-nau-dat hover:text-trang-nga hover:border-nau-dat transition-colors duration-state-change cursor-pointer"
                      >
                        <span>Xem chi tiết</span>
                        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-headline-sm text-nau-dam">
                Không tìm thấy món ăn phù hợp
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Hãy thử từ khóa khác hoặc chọn danh mục &quot;Tất cả&quot; để xem toàn bộ đặc sản Huế.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-gutter-lg py-2.5 rounded bg-nau-dam text-trang-nga font-label text-label-lg hover:bg-nau-dat transition-colors duration-state-change cursor-pointer"
              >
                Xem tất cả món ăn
              </button>
            </div>
          )}

          {/* 4. PHÂN TRANG */}
          {filteredDishes.length > 0 && (
            <nav
              aria-label="Phân trang danh sách món ăn"
              className="flex items-center justify-center gap-gutter-sm pt-gutter-md"
            >
              <button
                type="button"
                aria-label="Trang trước"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-nau-dam hover:bg-nau-dat hover:text-trang-nga hover:border-nau-dat disabled:opacity-45 disabled:pointer-events-none transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>

              {pageNumbers.map((pageNum) => {
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => setCurrentPage(pageNum)}
                    className={
                      isCurrent
                        ? 'inline-flex items-center justify-center w-10 h-10 rounded bg-nau-dam text-trang-nga font-mono text-mono-md tabular-nums cursor-pointer'
                        : 'inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-nau-dam font-mono text-mono-md tabular-nums hover:bg-nau-dat hover:text-trang-nga hover:border-nau-dat transition-colors duration-state-change cursor-pointer'
                    }
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                aria-label="Trang sau"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-nau-dam hover:bg-nau-dat hover:text-trang-nga hover:border-nau-dat disabled:opacity-45 disabled:pointer-events-none transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
