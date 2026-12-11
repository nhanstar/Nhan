import type { PageRoute } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { DISHES, FEATURED_HOME_SLUGS, IMAGES } from '../data/dishes';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredDishes = FEATURED_HOME_SLUGS.map((slug) =>
    DISHES.find((d) => d.slug === slug)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <>
      {/* 1. HERO BANNER LỚN */}
      <section className="relative overflow-hidden bg-nau-dam">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroCitadel}
            alt="Đại Nội Huế và mâm cơm truyền thống xứ Huế"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nau-dam/90 via-nau-dam/70 to-nau-dam/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-20 lg:py-32">
          <div className="max-w-2xl flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-vang-kem/95 text-nau-dam border border-vang-dong">
              <span className="material-symbols-outlined text-label-lg text-nau-dat" aria-hidden="true">
                temple_buddhist
              </span>
              <span className="font-label text-label-md uppercase tracking-wider">
                Di sản văn hóa cố đô
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-trang-nga text-balance">
              Tinh Hoa Ẩm Thực Cố Đô
            </h1>

            <p className="font-body text-body-lg text-vang-kem max-w-prose text-pretty">
              Khám phá hương vị truyền thống, lưu giữ nét đẹp văn hóa ẩm thực xứ Huế qua từng món ăn cung đình tinh xảo và hương vị dân gian đậm đà bên dòng Hương Giang.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'dishes' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-vang-dong text-nau-dam font-label text-label-lg hover:bg-vang-kem transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trang-nga"
              >
                <span>Khám phá món ăn</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'culture' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-vang-kem text-trang-nga font-label text-label-lg hover:bg-nau-dat hover:border-nau-dat transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trang-nga"
              >
                <span>Tìm hiểu văn hóa Huế</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHẦN GIỚI THIỆU VỀ ẨM THỰC HUẾ */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
              Bản sắc Kinh Kỳ
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam text-balance">
              Nơi hội tụ tinh hoa ẩm thực cung đình và dân gian
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Trải qua hàng trăm năm lịch sử của triều đại nhà Nguyễn, ẩm thực Huế không chỉ là nghệ thuật nấu nướng mà còn là triết lý sống thanh tao. Từ những bàn tiệc ngự thiện cầu kỳ nơi Hoàng thành đến gánh hàng rong bình dị dưới bóng phượng vĩ, mỗi món ăn đều giữ trọn sự hài hòa âm dương, ngũ vị.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs pt-gutter-md">
                <span className="font-headline text-headline-md text-nau-dam tabular-nums">
                  1.700+
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Món ăn truyền thống xứ Huế
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs pt-gutter-md">
                <span className="font-headline text-headline-md text-nau-dam tabular-nums">
                  2 Dòng
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Cung đình &amp; Dân gian song hành
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs pt-gutter-md">
                <span className="font-headline text-headline-md text-nau-dam tabular-nums">
                  Ngũ vị
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Cay, mặn, ngọt, chua, bùi hài hòa
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-vang-kem">
              <SafeImage
                src={IMAGES.lotusLake}
                alt="Hoa sen hồ Tịnh Tâm bên Đại Nội Huế"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. KHU VỰC 4 MÓN ĂN NỔI BẬT */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
                Đặc sản trứ danh
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam text-balance">
                4 Món Ăn Tiêu Biểu Xứ Huế
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'dishes' })}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-nau-dam hover:text-nau-dat transition-colors duration-state-change cursor-pointer self-start md:self-auto"
            >
              <span>Xem tất cả món ăn</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredDishes.map((dish) => (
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
                      <h3 className="font-headline text-headline-sm text-nau-dam">
                        {dish.name}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {dish.homeDescription || dish.shortDescription}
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
        </div>
      </section>

      {/* 4. KHU VỰC GIỚI THIỆU VĂN HÓA ẨM THỰC */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-vang-kem">
              <SafeImage
                src={IMAGES.royalDining}
                alt="Không gian ẩm thực cung đình Huế"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
              Nghệ thuật &amp; Triết lý
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam text-balance">
              Văn Hóa Ẩm Thực Xứ Huế
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Người Huế ăn bằng mắt trước khi thưởng thức bằng vị giác. Mỗi món ăn đều là sự kết hợp tỉ mỉ giữa nghệ thuật cắt tỉa hoa quả, cách bày trí thanh nhã trên chén sứ men lam và sự tinh tế trong cách nêm nếm gia vị.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'culture' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded bg-nau-dam text-trang-nga font-label text-label-lg hover:bg-nau-dat transition-colors duration-state-change cursor-pointer"
              >
                <span>Khám phá văn hóa Huế</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
