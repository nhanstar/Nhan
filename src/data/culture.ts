import { IMAGES } from './dishes';

export interface FamousSpot {
  icon: string;
  name: string;
  description: string;
}

export interface GalleryItem {
  image: string;
  alt: string;
}

export const FAMOUS_SPOTS: FamousSpot[] = [
  {
    icon: 'storefront',
    name: 'Chợ Đông Ba',
    description:
      'Thiên đường ẩm thực bình dân với đủ món bún bò, bánh nậm, bánh lọc và các loại chè Huế.',
  },
  {
    icon: 'water',
    name: 'Cồn Hến',
    description:
      'Cái nôi của món cơm hến, bún hến và chè bắp ngọt thanh nổi tiếng bên sông Hương.',
  },
  {
    icon: 'temple_buddhist',
    name: 'Phố cổ Gia Hội',
    description:
      'Khu phố trăm năm lưu giữ những quán bánh khoái, nem lụi và nhà hàng cung đình cổ.',
  },
  {
    icon: 'nights_stay',
    name: 'Phố đêm Hoàng Thành',
    description:
      'Không gian văn hóa về đêm kết hợp thưởng thức đặc sản và nhã nhạc cung đình.',
  },
];

export const CULTURE_GALLERY: GalleryItem[] = [
  {
    image: IMAGES.royalDining,
    alt: 'Yến tiệc cung đình Huế',
  },
  {
    image: IMAGES.banhBeo,
    alt: 'Bánh bèo chén Huế',
  },
  {
    image: IMAGES.hueMarket,
    alt: 'Chợ sáng xứ Huế',
  },
  {
    image: IMAGES.cheHue,
    alt: 'Chè Huế truyền thống',
  },
];
