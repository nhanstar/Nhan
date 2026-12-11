import type { PageRoute } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { CULTURE_GALLERY, FAMOUS_SPOTS } from '../data/culture';
import { IMAGES } from '../data/dishes';

interface CulturePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function CulturePage({ onNavigate }: CulturePageProps) {
  return (
    <>
      {/* 1. BANNER HÌNH ẢNH ĐẠI NỘI HUẾ */}
      <section className="relative overflow-hidden bg-nau-dam">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroCitadel}
            alt="Đại Nội Huế cổ kính"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-nau-dam/75" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-20 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="inline-flex self-start px-gutter-md py-1.5 rounded-full bg-vang-kem text-nau-dam border border-vang-dong font-label text-label-md uppercase tracking-wider">
              Di sản tinh thần Kinh Kỳ
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-trang-nga text-balance">
              Văn Hóa Ẩm Thực Xứ Huế
            </h1>
            <p className="font-body text-body-lg text-vang-kem max-w-prose text-pretty">
              Hành trình khám phá chiều sâu lịch sử, nghệ thuật chế biến cung đình và nếp sống thanh tao qua từng hương vị đặc trưng của vùng đất Thần Kinh.
            </p>
          </div>
        </div>
      </section>

      {/* 2. LỊCH SỬ HÌNH THÀNH ẨM THỰC HUẾ */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
              Cội nguồn di sản
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam text-balance">
              Lịch sử hình thành ẩm thực Huế
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Từ khi Phú Xuân trở thành thủ phủ của các chúa Nguyễn và sau này là kinh đô của triều đại nhà Nguyễn (1802–1945), Huế trở thành nơi quy tụ những đầu bếp tài hoa nhất từ khắp mọi miền đất nước.
            </p>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Sự giao thoa giữa kỹ thuật nấu nướng tinh tế nơi hoàng cung và nguồn sản vật phong phú từ phá Tam Giang, sông Hương, núi Ngự đã tạo nên một nền ẩm thực vừa sang trọng, chuẩn mực lại vừa gần gũi, đằm thắm.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-vang-kem">
              <SafeImage
                src={IMAGES.lotusLake}
                alt="Hồ sen Tịnh Tâm tại Đại Nội Huế"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. ĐẶC TRƯNG CUNG ĐÌNH VÀ DÂN GIAN */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
              Hai dòng chảy song hành
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam">
              Đặc trưng ẩm thực Cung đình &amp; Dân gian
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            {/* Cung đình */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-vang-kem">
                <SafeImage
                  src={IMAGES.royalDining}
                  alt="Ẩm thực cung đình Huế"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-xl flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-md text-nau-dam">
                  Ẩm thực Cung đình
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Phục vụ hoàng gia và các đại yến triều đình với những quy chuẩn khắt khe về bát trân, cách chọn nguyên liệu thượng hạng, cắt tỉa tạo hình long phượng và bài trí trên đồ sứ men lam tinh xảo.
                </p>
              </div>
            </article>

            {/* Dân gian */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-vang-kem">
                <SafeImage
                  src={IMAGES.hueMarket}
                  alt="Ẩm thực dân gian chợ Huế"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-xl flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-md text-nau-dam">
                  Ẩm thực Dân gian
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Gắn liền với đời sống thường nhật của người dân bên dòng Hương Giang: từ tô bún bò, chén cơm hến đến mẹt bánh bèo, bánh nậm, bánh lọc gói lá dong giản dị mà đậm tình quê.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. NGHỆ THUẬT CHẾ BIẾN & HƯƠNG VỊ ĐẶC TRƯNG */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="bg-vang-kem border border-vang-dong rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm text-nau-dam">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                palette
              </span>
              <h2 className="font-headline text-headline-md text-nau-dam">
                Nghệ thuật chế biến &amp; trình bày
              </h2>
            </div>
            <p className="font-body text-body-lg text-nau-dam text-pretty">
              Mỗi món ăn Huế là một tác phẩm nghệ thuật thu nhỏ. Người nội trợ xứ Huế coi trọng sự thanh tao: khẩu phần vừa vặn, chén dĩa nhỏ nhắn, màu sắc hài hòa giữa xanh của lá chuối, đỏ của tôm chấy, vàng của nghệ và trắng mịn của bột gạo.
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm text-nau-dam">
              <span className="material-symbols-outlined text-headline-sm text-nau-dat" aria-hidden="true">
                spa
              </span>
              <h2 className="font-headline text-headline-md text-nau-dam">
                Nét đặc trưng trong hương vị
              </h2>
            </div>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Ẩm thực Huế nổi tiếng với vị cay nồng ấm áp, hậu vị đậm sâu từ mắm ruốc, nước mắm nhĩ và hương thơm thảo mộc (sả, gừng, hành tím). Dù là món mặn hay món chay, sự cân bằng âm dương luôn được đặt lên hàng đầu.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CÁC ĐỊA ĐIỂM THƯỞNG THỨC NỔI TIẾNG TẠI HUẾ */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-nau-dat uppercase tracking-widest">
              Bản đồ trải nghiệm
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam">
              Địa Điểm Thưởng Thức Ẩm Thực Nổi Tiếng
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {FAMOUS_SPOTS.map((spot) => (
              <div
                key={spot.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-headline-sm text-nau-dat" aria-hidden="true">
                  {spot.icon}
                </span>
                <h3 className="font-headline text-headline-sm text-nau-dam">
                  {spot.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {spot.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BỘ SƯU TẬP HÌNH ẢNH */}
      <section className="py-section bg-trang-nga">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-nau-dam">
              Bộ Sưu Tập Hình Ảnh Cố Đô
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'dishes' })}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-nau-dam hover:text-nau-dat transition-colors duration-state-change cursor-pointer self-start sm:self-auto"
            >
              <span>Khám phá thực đơn Huế</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {CULTURE_GALLERY.map((item, idx) => (
              <div
                key={idx}
                className="rounded-md overflow-hidden border border-light-outline-variant bg-vang-kem aspect-[4/3]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
