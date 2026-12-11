import { useState, type ReactNode } from 'react';
import { IMAGES } from '../data/dishes';
import { SafeImage } from './SafeImage';

export type PageRoute =
  | { page: 'home' }
  | { page: 'dishes' }
  | { page: 'detail'; slug: string }
  | { page: 'culture' };

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

export function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const navItems: { label: string; route: PageRoute; isActive: boolean }[] = [
    {
      label: 'Trang chủ',
      route: { page: 'home' },
      isActive: currentRoute.page === 'home',
    },
    {
      label: 'Món ăn',
      route: { page: 'dishes' },
      isActive: currentRoute.page === 'dishes',
    },
    {
      label: 'Chi tiết món ăn',
      route: { page: 'detail', slug: currentRoute.page === 'detail' ? currentRoute.slug : 'bun-bo-hue' },
      isActive: currentRoute.page === 'detail',
    },
    {
      label: 'Văn hóa Huế',
      route: { page: 'culture' },
      isActive: currentRoute.page === 'culture',
    },
  ];

  return (
    <div className="bg-trang-nga text-light-on-surface font-body min-h-screen flex flex-col">
      {/* HEADER DÙNG CHUNG */}
      <header className="sticky top-0 z-40 bg-trang-nga border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className="flex items-center gap-gutter-md shrink-0 group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vang-dong rounded"
          >
            <SafeImage
              src={IMAGES.logo}
              alt="Logo Ẩm Thực Huế"
              className="w-12 h-12 object-contain shrink-0"
              fallbackLabel="Huế"
            />
            <span className="font-headline text-headline-sm text-nau-dam group-hover:text-nau-dat transition-colors duration-state-change whitespace-nowrap shrink-0">
              Ẩm Thực Huế
            </span>
          </button>

          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-gutter-xl">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={item.isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vang-dong rounded-sm ${
                  item.isActive
                    ? 'text-nau-dam border-b-2 border-vang-dong pb-1 hover:text-nau-dat'
                    : 'text-light-on-surface-variant hover:text-nau-dat'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => handleNav({ page: 'dishes' })}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-nau-dam text-trang-nga font-label text-label-lg hover:bg-nau-dat transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vang-dong"
            >
              <span>Khám phá ngay</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-nau-dam hover:bg-nau-dat hover:text-trang-nga transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-trang-nga px-gutter-lg py-gutter-md">
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-gutter-md">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  aria-current={item.isActive ? 'page' : undefined}
                  className={`font-label text-label-lg text-left cursor-pointer transition-colors duration-state-change ${
                    item.isActive
                      ? 'text-nau-dam font-semibold'
                      : 'text-light-on-surface-variant hover:text-nau-dat'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav({ page: 'dishes' })}
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-nau-dam text-trang-nga font-label text-label-lg hover:bg-nau-dat cursor-pointer"
              >
                Khám phá ngay
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* FOOTER DÙNG CHUNG */}
      <footer className="bg-nau-dam text-trang-nga border-t border-vang-dong">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-vang-dong/30">
            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <SafeImage
                  src={IMAGES.logo}
                  alt="Logo Ẩm Thực Huế"
                  className="w-14 h-14 object-contain bg-trang-nga rounded-full p-1 shrink-0"
                  fallbackLabel="Huế"
                />
                <span className="font-headline text-headline-md text-vang-kem">
                  Ẩm Thực Huế
                </span>
              </div>
              <p className="font-body text-body-md text-vang-kem/90 max-w-prose text-pretty">
                Chuyên trang giới thiệu, bảo tồn và quảng bá tinh hoa ẩm thực truyền thống cùng văn hóa cố đô Huế đến bạn bè trong nước và quốc tế.
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-vang-dong">Khám phá</h3>
              <ul className="flex flex-col gap-gutter-sm">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleNav(item.route)}
                      className="font-body text-body-md text-vang-kem hover:text-vang-dong transition-colors duration-state-change cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-vang-dong">Thông tin liên hệ</h3>
              <ul className="flex flex-col gap-gutter-sm">
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-vang-dong mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <span className="font-body text-body-md text-vang-kem">
                    23 Lê Lợi, Thành phố Huế, Thừa Thiên Huế
                  </span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-vang-dong" aria-hidden="true">
                    mail
                  </span>
                  <span className="font-body text-body-md text-vang-kem">
                    lienhe@amthuchue.vn
                  </span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-vang-dong" aria-hidden="true">
                    call
                  </span>
                  <span className="font-mono text-mono-md text-vang-kem tabular-nums">
                    (0234) 382 6868
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
            <p className="font-body text-body-md text-vang-kem/80">
              © 2026 Ẩm Thực Huế. Bảo lưu mọi quyền.
            </p>
            <p className="font-label text-label-md text-vang-dong">
              Tinh hoa ẩm thực cố đô
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
