import type { PageRoute } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { getDishBySlug } from '../data/dishes';

interface DishDetailPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
}

export function DishDetailPage({ slug, onNavigate }: DishDetailPageProps) {
  const dish = getDishBySlug(slug);
  const relatedDishes = dish.relatedSlugs.map((relSlug) => getDishBySlug(relSlug));

  return (
    <>
      {/* 1. BREADCRUMB ĐIỀU HƯỚNG */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-md">
          <nav aria-label="Điều hướng phân cấp">
            <ol className="flex flex-wrap items-center gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
              <li className="inline-flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-nau-dat transition-colors duration-state-change cursor-pointer"
                >
                  Trang chủ
                </button>
                <span className="material-symbols-outlined text-body-md text-vang-dong" aria-hidden="true">
                  chevron_right
                </span>
              </li>
              <li className="inline-flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'dishes' })}
                  className="hover:text-nau-dat transition-colors duration-state-change cursor-pointer"
                >
                  Món ăn
                </button>
                <span className="material-symbols-outlined text-body-md text-vang-dong" aria-hidden="true">
                  chevron_right
                </span>
              </li>
              <li aria-current="page" className="text-nau-dam font-label text-label-lg">
                {dish.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* 2. HÌNH ẢNH MÓN ĂN LỚN + TÊN MÓN + MÔ TẢ & GIÁ THAM KHẢO */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-vang-kem">
              <SafeImage
                src={dish.image}
                alt={dish.imageAlt}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="inline-flex self-start px-gutter-md py-1 rounded-full bg-vang-kem text-nau-dam border border-vang-dong font-label text-label-md">
                {dish.detailBadge}
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-nau-dam text-balance">
                {dish.name}
              </h1>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {dish.heroDescription}
            </p>

            {/* Giá tham khảo */}
            <div className="bg-vang-kem border border-vang-dong rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-nau-dat uppercase tracking-wider">
                Giá tham khảo tại Huế
              </span>
              <p className="font-headline text-headline-md text-nau-dam tabular-nums">
                {dish.priceRange}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {dish.priceNote}
              </p>
            </div>

            {/* Thông số nhanh */}
            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-nau-dat" aria-hidden="true">
                  schedule
                </span>
                <div>
                  <p className="font-label text-label-md text-light-on-surface-variant">
                    Thời gian nấu
                  </p>
                  <p className="font-title text-title-md text-nau-dam tabular-nums">
                    {dish.cookTime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-nau-dat" aria-hidden="true">
                  local_fire_department
                </span>
                <div>
                  <p className="font-label text-label-md text-light-on-surface-variant">
                    Hương vị chủ đạo
                  </p>
                  <p className="font-title text-title-md text-nau-dam">
                    {dish.flavorProfile}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'dishes' })}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-nau-dam text-trang-nga font-label text-label-lg hover:bg-nau-dat transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Xem thêm món khác</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NGUỒN GỐC & LỊCH SỬ + NGUYÊN LIỆU CHÍNH */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Nguồn gốc và lịch sử */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
              Dòng chảy thời gian
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam">
              Nguồn gốc và lịch sử món ăn
            </h2>
            {dish.historyParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="font-body text-body-lg text-light-on-surface-variant text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Nguyên liệu chính */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-nau-dam">
              Nguyên liệu chính
            </h2>
            <ul className="flex flex-col gap-gutter-sm">
              {dish.ingredients.map((item, idx) => (
                <li key={idx} className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-vang-dong mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. QUY TRÌNH CHẾ BIẾN & GIÁ TRỊ VĂN HÓA */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Quy trình chế biến */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam">
              Quy trình chế biến công phu
            </h2>
            <div className="flex flex-col gap-gutter-md">
              {dish.preparationSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex gap-gutter-md items-start"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-nau-dam text-trang-nga font-mono text-mono-md shrink-0 tabular-nums">
                    {step.step}
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg text-nau-dam text-balance">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Giá trị văn hóa và cách thưởng thức */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-vang-kem border border-vang-dong rounded-md p-gutter-xl flex flex-col gap-gutter-md h-full justify-between">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
                  Thưởng thức đúng điệu
                </span>
                <h2 className="font-headline text-headline-md text-nau-dam">
                  Giá trị văn hóa &amp; Cách thưởng thức
                </h2>
                {dish.culturalValueParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="font-body text-body-md text-nau-dam text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="pt-gutter-md border-t border-vang-dong/50 flex items-center gap-gutter-sm text-nau-dam">
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  tips_and_updates
                </span>
                <span className="font-label text-label-md">{dish.tip}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CÁC MÓN ĂN LIÊN QUAN */}
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex items-end justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam">
              Các Món Ăn Liên Quan
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'dishes' })}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-nau-dam hover:text-nau-dat transition-colors duration-state-change cursor-pointer"
            >
              <span>Tất cả món ăn</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedDishes.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate({ page: 'detail', slug: rel.slug })}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm hover:border-nau-dat transition-colors duration-state-change flex flex-col h-full text-left cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-vang-kem w-full">
                  <SafeImage
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <p className="font-label text-label-md text-nau-dat">
                    {rel.categoryLabel}
                  </p>
                  <h3 className="font-headline text-headline-sm text-nau-dam group-hover:text-nau-dat">
                    {rel.name}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {rel.shortDescription}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
