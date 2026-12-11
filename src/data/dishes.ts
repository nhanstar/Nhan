export type DishCategory =
  | 'all'
  | 'mon-nuoc'
  | 'mon-banh'
  | 'mon-chinh'
  | 'mon-an-vat'
  | 'che-trang-mieng';

export interface PreparationStep {
  step: number;
  title: string;
  description: string;
}

export interface Dish {
  slug: string;
  name: string;
  category: Exclude<DishCategory, 'all'>;
  categoryLabel: string;
  detailBadge: string;
  image: string;
  imageAlt: string;
  homeDescription?: string;
  shortDescription: string;
  heroDescription: string;
  priceRange: string;
  priceNote: string;
  cookTime: string;
  flavorProfile: string;
  historyParagraphs: string[];
  ingredients: string[];
  preparationSteps: PreparationStep[];
  culturalValueParagraphs: string[];
  tip: string;
  relatedSlugs: string[];
}

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrD6uZd6FaZzVU4jZoFU7pzklgJQ6QHgk78AQ-oYIgV1KgILiNm-w4Z_KWDLvrgZ4hkU4Jq6XVtndCyN-4MCdpgD3cJmewzsZmQslMBVDcwSHXbAlP7e25NYDsB-IC6z4vH1QZpLhiTfNUKllD9loJHVnRMUw-rUjl5kgmrdmSMC_AlSzTn6xB08_tT1UJNylhaQL6goYsUnzY_ZD4bZgZQ5cOwclawn8Neltog3zFOCk6beKrZAV5pEPdEj',
  heroCitadel:
    'https://lh3.googleusercontent.com/aida/ALJJyrBD-QoqvkX3QbX-WQS_4aRhhjSx9MJHHGbjjSbVK8ACX8GQYWkgpu1WTN0lWG6ArjN23VrRe1H_M2GtAtFRIc4H6nfgGE_zy7rMFaTroZQFwCrGqsBNDHLq1Xc2EgOBfnkGU5_zHUYSldp_AXYAPel18F_dg3MnaZdGTk6auZf--HX3LsMfnfjp0-RE7hj-fy6cXd3ofvs01mZVj54xT8CondNhRBs0spkHup607Q-dpfZ2YY6QD4u9sFpekklaA_0',
  lotusLake:
    'https://lh3.googleusercontent.com/aida/ALJJyrCoFmH7Zh40nCmUwDHehBAqSWySrF-G8uf6RhVxYCiH3EuctjOEnaPDfGN4lZWa_1bTmtBJlOIKkpKOAzUWlMXS-k16xcGPLmM-22LDyaX9ZeDKw5l_e9MOsZ8WxF8Z2ANQNwFd90XfrNoFYnPwvX3WT4ATdTTFRkt4GscGIdhJJdrUXB_db7O6dl_QaFMxPXeUDPWNrsqLPWHLo663Gq1xG81pplnf7xZ9uV3bHqnb6JAx418m-LetYijZQg',
  royalDining:
    'https://lh3.googleusercontent.com/aida/ALJJyrANmOkkxATVLyGHow4KtrXLZbiGVhRca1IVfdrFMujO-60W93aHx8AttZi6emgNae5mMsUkHftVSbyC2ssMFGpELc8xO-mUJdFASxMTmSrWejk4vTU2Uzl1P9gB5K8sNSGGGB8YuBKkZTGWCUx8is9ewZmIvDsU1CMuKGo7CmMQ5o1jzW6A9dLau_cJJg7SGXt5G_k5XiWwvTKs2T_oLUvYaOGxMDDC1nFV-SNHQ46nkKOrmki-qnnd43opZNSZ',
  hueMarket:
    'https://lh3.googleusercontent.com/aida/ALJJyrDkxhchKm4hJAhEmh3rYg9j2ruZ0PDyZGs9YXgO2oHC6hhw8lyghz9sCjCbOAz-OezJUdq5Sm13v28HbfloKMAw9jwY0xgIIdjOzbxwj7AV8o5faIetW_xHUqlMqWQF1-GRibmosCK_yAkLkL9mtoUIj6y3XvM7_qsrVYPXSwc-_jK2FGLggVR9pd7ciPH2Z9Mu3MC7fxolyMj0x0cr9D8qal6h4Vw0oQoeKtUNdElR3YdSJCGYTO6IQ90l4W4',
  bunBoHue:
    'https://lh3.googleusercontent.com/aida/ALJJyrC82MqAQvOg0B--SRDQoMsLS41N6MPp0B4IV47fwQzoNHcRLS26n6kIQM0NeZdRXZgYaNG_wC08OnYfznvZsaNede7m3b9GNPpQgpXIkT7k02kDisCoOxu6h79I6jLkgkO5bdm490rzi-pHIjM-bGesZbbdEHSBm90MMEfGRohxrajvbSAzb6vtn89jtFi04XMDnoKT1olZvhCvSbbVqms8fk67vX4eQ3UUcTIAaQN7m87E8qcDQAR3Ow',
  comHen:
    'https://lh3.googleusercontent.com/aida/ALJJyrCVS9y9J2bcnv_eQMGR7phunI-L5xB7tzhHJAE6QquNSvhSBPsClChoajkWQyahRE-x63gFYq41SzTidZrbMx8oUzB4u8S_bg138KkvuXwz999jv6VcECUA1ZOz_vJG09kFmNlWLVpE3rfvKzPNy6jHxm33LyuH5GDGnvBQLIDVyfqH8GcZ5FK-hftisiqi0H0XcgQf7H-N5e0DzQzr-FErOaeVKQpBvfWz-ZINFVc0xgOM2LoS-A',
  banhBeo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDuzHTr0VLbWj-U5IqF7h7dUoWpQDFSrhNJGVYkcohZwN_5JYMYczxQ6yVYDMJIIeGCeiTXKsk86SFR51pUwmj2WgI1mSX5t27HBEO-5jRdgi6KEKZ9kDc3dnbYTR0QGyC5ePTxCQMizvDJT1521zi9qxv7fSxB5Z-ZgffL5dqETNEi36hGHy29BVozNY8Nz_jYQfQWFGLfKQAg6oi2SiIw2F3WEz2zNFtd5hH6SErjXu_k-HSHxBvX',
  banhNam:
    'https://lh3.googleusercontent.com/aida/ALJJyrCg9ScnQsAknvITSnW16ilkWl5THnMEVXZycwXQI1LfHnGQCf3QxJFRg0TgRh_vzYSGwQ7ctFPrVCbKZh2EZbRSP6-6TvVV570GOjgQElmMz3MqtAOfkSp1s-pmCIrBkx2kBVRMkov2DrTO140EyBFwTJ4Fc4IijdlhugxBdvu0k7Aa8DNq2fhWHZnRcckmVoQ9IiijID1CYhfkI8xcpFOawbwJTOFzD6vjY-YzMMtPWlqSgRzvW3Im',
  banhLoc:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFB3kApCt1WgvopiO7DoPn_oPYQ5THTuQmtyOHQBYEErnqIL74jzOfdp67tg9zMT9YuBUSwrZytwItsOKaEkrsWjxhDPUCssLCtW3cff0eTYNx9N7I7UO5viO64uc9QI6i7NZ2iTEixYTF5E0oT_-RXiaKoLfpzIp7BYwDS2D-KFWfpUpzOnXGn9Rcq5EI_v1aP_73fgsfdI-P138k1o3yApfnou-jSTRAOdAZRJL9jyB1WRil59MG',
  banhKhoai:
    'https://lh3.googleusercontent.com/aida/ALJJyrBaA2Gh_kb1Y9l3IU0Swb2Hyubv2fQ0xyRotlVzu2SFYmUkwVjt2az6qTgbvUCBVpibZ0sgK4VddzWIiROHJBWnqgRt7Q9as4562LlTiLDrhZOrJoEda8Hj_jNQc8V7LkQ-Z_xjx_gjQQ_UIfazRrtsK9WccG2bPbQjPZ48CFs_fSRN5jLUdad9YGqO3yP2BQVyAcjmnhzwrZBxPygvGHBj-DZQsQ8NAmXkjKzkCf5Yikez62otIiMSaNQ',
  nemLui:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1G98w7WVQGwRo_OE1oOGz5JFE3WEj5WAEeTLE3CGRwja8EZuHL8_0xWGj52Rv5aK8O0qu6GYun3e6ju8YGBy7Aw9Ip8tlDgWab-huL-vlJ3y8O25tEFTBY0qHWBe9mglgHp0OOt_RbcIsxjcCyxoqFB4X5rwL_X7unIEDDn4OAs3CI6hFtKY-b99Vk3kRWHkYgyqn6OHNZT38mQEkfVqdSNT50ZkY_Rc0HTkE4jJeJYP4PsJYaw',
  cheHue:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHRo6D7iBYhzAHM5TCJJmHY5aKKS9V6mNvQ7UU105tV5ZzheZDsjgkcWQVDF29WE0HPVWHLTlIJ362uyOPkuSLKY30X3bLUrHsYo65NYWy9bvN-DkKnb5u4nLESrqv76wdudSd27IGkUcVjfMPo_0dR_WjZfvz4XnhrDBPHANVw5XSknrnXdg3bSphyMGXZ-7ROHBVVu-ZlecpXN0b9pRgNaaK52eHg5iQw7DVv5-VVstjfwyw',
};

export const DISH_CATEGORIES: { id: DishCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'mon-nuoc', label: 'Món nước' },
  { id: 'mon-banh', label: 'Món bánh' },
  { id: 'mon-chinh', label: 'Món chính' },
  { id: 'mon-an-vat', label: 'Món ăn vặt' },
  { id: 'che-trang-mieng', label: 'Chè và tráng miệng' },
];

export const DISHES: Dish[] = [
  {
    slug: 'bun-bo-hue',
    name: 'Bún bò Huế',
    category: 'mon-nuoc',
    categoryLabel: 'Món nước',
    detailBadge: 'Món nước đặc sản',
    image: IMAGES.bunBoHue,
    imageAlt: 'Bún bò Huế truyền thống',
    homeDescription:
      'Nước dùng sả ớt, mắm ruốc đậm đà hòa cùng bắp bò, giò heo và chả cua thơm ngậy.',
    shortDescription:
      'Nước dùng xương bò hầm sả thơm lừng, điểm xuyết mắm ruốc Huế và chả cua đậm vị.',
    heroDescription:
      'Biểu tượng ẩm thực cố đô với sợi bún gạo to tròn, nước dùng hầm từ xương ống bò và giò heo quyện hương sả cây, mắm ruốc Huế cùng sa tế ớt cay nồng quyến rũ.',
    priceRange: '45.000₫ – 65.000₫ / tô',
    priceNote: 'Tùy chọn tô thường hoặc tô đặc biệt (bắp bò, giò heo, chả cua, tiết).',
    cookTime: '4 – 6 giờ',
    flavorProfile: 'Đậm đà, cay thơm',
    historyParagraphs: [
      'Bún bò Huế bắt nguồn từ làng Vân Cù (xã Hương Toàn, thị xã Hương Trà) — cái nôi của nghề làm bún truyền thống xứ Huế từ thời chúa Nguyễn. Tương truyền, bà Bún đã sáng tạo nên món bún chan nước dùng hầm xương bò kết hợp với mắm ruốc địa phương và sả cây.',
      'Khi theo chân người Huế lan tỏa vào kinh thành và khắp ba miền, món ăn được gia giảm thêm giò heo, chả cua, tiết luộc để trở nên tròn vị hơn, nhưng vẫn giữ nguyên tinh thần mộc mạc mà cầu kỳ của đất Cố Đô.',
    ],
    ingredients: [
      'Xương ống bò, bắp bò hoa và chân giò heo tươi',
      'Mắm ruốc Huế nguyên chất (tạo hậu vị đậm sâu)',
      'Sả cây đập dập, hành tím, tỏi, gừng và ớt bột điều',
      'Bún sợi to truyền thống, chả cua, tiết bò/heo',
      'Rau sống: bắp chuối bào, giá đỗ, rau răm, húng quế, chanh ớt',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Ninh xương & lọc nước dùng',
        description:
          'Chần sơ xương bò và giò heo, sau đó ninh lửa liu riu cùng sả đập dập và gừng nướng để nước trong và ngọt thanh.',
      },
      {
        step: 2,
        title: 'Pha mắm ruốc & chưng sa tế',
        description:
          'Hòa tan mắm ruốc với nước lạnh, lắng cặn lấy phần nước trong cho vào nồi dùng; phi dầu điều với sả băm và ớt tạo màu đỏ cam óng ả.',
      },
      {
        step: 3,
        title: 'Trình bày & hoàn thiện tô bún',
        description:
          'Trụng bún nóng, xếp lát bắp bò, giò heo, chả cua, hành tây thái mỏng, rau thơm và chan ngập nước dùng đang sôi.',
      },
    ],
    culturalValueParagraphs: [
      'Với người Huế, tô bún bò buổi sáng là khởi đầu ấm áp của một ngày mới. Để thưởng thức trọn vẹn, thực khách vắt nhẹ lát chanh tươi, thêm một muỗng sa tế ớt chưng, nhúng bắp chuối bào và rau sống vào nước dùng nóng hổi.',
      'Hương vị hài hòa giữa vị ngọt xương hầm, mặn mà mắm ruốc và vị cay nồng đặc trưng phản ánh nét tính cách trầm lắng nhưng sâu sắc của con người xứ Huế.',
    ],
    tip: 'Mẹo nhỏ: Dùng nóng kèm trà sen Huế để cân bằng vị cay.',
    relatedSlugs: ['com-hen', 'banh-beo', 'nem-lui'],
  },
  {
    slug: 'com-hen',
    name: 'Cơm hến',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    detailBadge: 'Món chính dân dã',
    image: IMAGES.comHen,
    imageAlt: 'Cơm hến Cồn Hến',
    homeDescription:
      'Hến xào thơm nồng ăn cùng cơm nguội, tóp mỡ giòn, khế chua, đậu phộng và nước hến nóng.',
    shortDescription:
      'Cơm nguội trộn hến xào Cồn Hến, tóp mỡ giòn, đậu phộng rang và nước luộc hến ngọt thanh.',
    heroDescription:
      'Món ăn bình dị kết tinh sản vật sông Hương với cơm nguội dẻo tơi, thịt hến Cồn Hến xào đậm đà cùng hơn mười loại rau thơm, tóp mỡ, đậu phộng và chén nước hến nóng hổi.',
    priceRange: '20.000₫ – 35.000₫ / tô',
    priceNote: 'Có thể gọi thêm tóp mỡ giòn, chả hoặc chuyển sang bún hến, mì hến.',
    cookTime: '45 – 60 phút',
    flavorProfile: 'Ngọt thanh, cay nồng',
    historyParagraphs: [
      'Cơm hến gắn liền với cù lao Cồn Hến — dải đất phù sa xanh mướt giữa dòng sông Hương hiền hòa. Từ bao đời nay, người dân Cồn Hến sống bằng nghề cào hến lúc rạng đông và sáng tạo nên món cơm hến từ cơm trắng để nguội qua đêm.',
      'Tương truyền, món ăn từng được dâng tiến vua vào những ngày hè oi ả nhờ sự thanh mát của rau sống và vị ngọt tự nhiên của nước hến luộc.',
    ],
    ingredients: [
      'Cơm trắng nấu vừa chín tới để nguội tơi hạt',
      'Hến tươi Cồn Hến đãi sạch, luộc lấy nước và thịt',
      'Tóp mỡ chiên giòn rụm, đậu phộng rang nguyên hạt',
      'Mắm ruốc Huế pha loãng, ớt chưng cay nồng, mè rang',
      'Rau sống thái sợi: bắp chuối, khế chua, dọc mùng (bạc hà), rau răm',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Luộc hến & đãi thịt hến',
        description:
          'Ngâm hến cho sạch bùn cát, luộc sôi nhẹ đến khi mở miệng rồi đãi lấy phần thịt, giữ lại phần nước luộc trong để hâm nóng cùng gừng.',
      },
      {
        step: 2,
        title: 'Xào hến & chuẩn bị gia vị kèm',
        description:
          'Phi thơm hành tím, xào nhanh thịt hến với măng khô hoặc miến băm nhỏ, nêm mắm ruốc vừa ăn; chiên tóp mỡ vàng giòn và bào mỏng khế chua, bắp chuối.',
      },
      {
        step: 3,
        title: 'Trộn cơm & thưởng thức cùng nước hến',
        description:
          'Xếp cơm nguội vào tô, bày lần lượt rau sống, hến xào, đậu phộng, tóp mỡ, thêm ớt tương và chan nhẹ một muỗng nước hến nóng trước khi trộn đều.',
      },
    ],
    culturalValueParagraphs: [
      'Cơm hến thể hiện rõ triết lý tiết kiệm mà tinh tế của người Huế: tận dụng cơm nguội kết hợp cùng những nguyên liệu dân dã quanh vườn nhà để tạo nên bản giao hưởng ngũ vị đầy đủ cay, chua, mặn, ngọt, bùi.',
      'Ăn cơm hến đúng điệu phải ăn khi nước hến còn bốc khói, húp từng muỗng nước ngọt thanh gừng cay ấm bụng giữa lòng Cố Đô.',
    ],
    tip: 'Mẹo nhỏ: Gia giảm ớt tương từ từ vì ớt cơm hến xứ Huế rất cay.',
    relatedSlugs: ['bun-bo-hue', 'banh-beo', 'che-hue'],
  },
  {
    slug: 'banh-beo',
    name: 'Bánh bèo',
    category: 'mon-banh',
    categoryLabel: 'Món bánh',
    detailBadge: 'Món bánh truyền thống',
    image: IMAGES.banhBeo,
    imageAlt: 'Bánh bèo chén Huế',
    homeDescription:
      'Chén bánh bột gạo mềm mịn phủ tôm chấy đỏ au, da heo chiên giòn và nước mắm ớt tỏi.',
    shortDescription:
      'Chén bánh gạo trắng ngần phủ tôm chấy, tóp mỡ giòn và chan nước mắm ngọt cay dịu.',
    heroDescription:
      'Những chén bánh bèo nhỏ xinh làm từ bột gạo xay mịn, hấp vừa chín tới tạo xoáy đồng tiền duyên dáng, rắc tôm chấy bông tơi và da heo chiên giòn tan.',
    priceRange: '25.000₫ – 40.000₫ / khay',
    priceNote: 'Thường phục vụ theo khay từ 8 đến 10 chén nhỏ kèm nước mắm ngọt.',
    cookTime: '1 – 1,5 giờ',
    flavorProfile: 'Thanh nhẹ, bùi béo',
    historyParagraphs: [
      'Bánh bèo chén Huế xuất hiện từ lâu đời trong đời sống dân dã và được nâng tầm khi bước vào thực đơn các buổi trà chiều của giới quý tộc kinh thành xưa.',
      'Tên gọi bánh bèo xuất phát từ hình dáng mỏng nhẹ, mềm mại như cánh bèo trôi trên mặt nước, đặt gọn gàng trong từng chén sứ nhỏ men trắng.',
    ],
    ingredients: [
      'Bột gạo tẻ ngon pha tỉ lệ nước chuẩn tạo độ mềm mượt',
      'Tôm đất tươi giã nhuyễn, rang khô thành tôm chấy đỏ cam',
      'Da heo phơi khô chiên phồng giòn hoặc bánh mì chiên vuông',
      'Mỡ hành xanh mướt thơm lừng',
      'Nước mắm nhĩ pha đường, tỏi ớt xanh giã nhuyễn',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Pha bột & hấp bánh bèo chén',
        description:
          'Ngâm gạo và xay nhuyễn, khuấy đều bột với chút muối; thoa dầu mỏng vào chén sứ làm nóng rồi rót bột vào hấp cách thủy khoảng 7 phút.',
      },
      {
        step: 2,
        title: 'Làm tôm chấy & da heo giòn',
        description:
          'Luộc tôm, bóc vỏ, giã bông rồi đảo lửa nhỏ với chút dầu điều đến khi tơi vàng; chiên da heo phồng giòn cắt miếng nhỏ.',
      },
      {
        step: 3,
        title: 'Bày khay & chan nước mắm',
        description:
          'Phết mỡ hành, rắc tôm chấy và da heo lên từng chén bánh còn ấm, xếp ra khay tre hoặc mâm đồng cùng chén nước mắm ớt ngọt.',
      },
    ],
    culturalValueParagraphs: [
      'Người Huế thưởng thức bánh bèo bằng chiếc thìa nhỏ bằng tre hoặc sứ, nhẹ nhàng chan vài giọt nước mắm ngọt lên từng chén để cảm nhận độ thanh tao, không vội vã.',
      'Khay bánh bèo mười chén là nét đẹp trong nếp ăn quà chiều tinh tế của người dân bên bờ sông Hương.',
    ],
    tip: 'Mẹo nhỏ: Dùng bánh khi vừa ra lò, chan nước mắm vừa ngập mặt bánh.',
    relatedSlugs: ['banh-nam', 'banh-loc', 'banh-khoai'],
  },
  {
    slug: 'banh-nam',
    name: 'Bánh nậm',
    category: 'mon-banh',
    categoryLabel: 'Món bánh',
    detailBadge: 'Món bánh lá dong',
    image: IMAGES.banhNam,
    imageAlt: 'Bánh nậm Huế gói lá dong',
    shortDescription:
      'Bánh bột gạo dẻo mịn gói trong lá dong xanh, nhân tôm thịt băm nhuyễn thơm hương đồng nội.',
    heroDescription:
      'Chiếc bánh hình chữ nhật thanh mảnh gói khéo léo trong lá dong tươi, lớp bột gạo trắng mượt ôm lấy nhân tôm thịt rim đỏ au thơm nồng mùi tiêu hành.',
    priceRange: '25.000₫ – 40.000₫ / đĩa',
    priceNote: 'Mỗi đĩa từ 5 đến 8 chiếc, thường kết hợp cùng bánh bèo và bánh lọc.',
    cookTime: '1,5 giờ',
    flavorProfile: 'Mềm mịn, thơm dịu',
    historyParagraphs: [
      'Bánh nậm là món bánh truyền thống gắn liền với bữa cơm gia đình và các dịp giỗ chạp, lễ Tết của người Huế. Hình dáng phẳng dẹt, gọn gàng phản ánh tính cách ngăn nắp, chu toàn của người phụ nữ đất Thần Kinh.',
      'Ngoài phiên bản nhân tôm thịt quen thuộc, Huế còn có bánh nậm chay nhân đậu xanh nấm mèo rất được ưa chuộng vào ngày rằm và mùng một.',
    ],
    ingredients: [
      'Bột gạo tẻ kết hợp chút bột năng tạo độ mịn dẻo',
      'Tôm tươi và thịt nạc vai băm nhuyễn ướp nước mắm, tiêu, hành tím',
      'Lá dong tươi rửa sạch, lau khô, tước bớt sống lá',
      'Dầu điều tạo màu đỏ cam nhẹ cho phần nhân',
      'Nước mắm ớt tỏi pha vị ngọt dịu vừa ăn',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Khuấy bột trùng trên bếp',
        description:
          'Hòa tan bột gạo với nước và chút dầu ăn, khuấy đều tay trên lửa nhỏ đến khi bột sánh dẻo mượt mà không bị vón cục.',
      },
      {
        step: 2,
        title: 'Xào nhân tôm thịt & gói lá dong',
        description:
          'Xào săn tôm thịt với hành tím và dầu điều; dàn mỏng lớp bột lên mặt lá dong, trải nhân dọc chính giữa rồi gấp mép gọn thành hình chữ nhật.',
      },
      {
        step: 3,
        title: 'Hấp chín & thưởng thức nóng',
        description:
          'Xếp bánh vào xửng hấp cách thủy khoảng 15–20 phút cho đến khi lá chuyển màu xanh sẫm và bột chín mềm.',
      },
    ],
    culturalValueParagraphs: [
      'Mùi thơm thoang thoảng của lá dong hấp hòa cùng vị béo bùi của bột gạo và tôm thịt khiến bánh nậm trở thành món ăn dễ tiêu, phù hợp cho cả trẻ nhỏ và người lớn tuổi.',
      'Trong mâm bánh Huế truyền thống, bánh nậm luôn đứng cạnh bánh bèo và bánh lọc như bộ ba không thể tách rời.',
    ],
    tip: 'Mẹo nhỏ: Mở lá từ hai đầu và ăn ngay khi bánh còn ấm để bột mềm mượt nhất.',
    relatedSlugs: ['banh-beo', 'banh-loc', 'banh-khoai'],
  },
  {
    slug: 'banh-loc',
    name: 'Bánh lọc',
    category: 'mon-banh',
    categoryLabel: 'Món bánh',
    detailBadge: 'Món bánh bột năng',
    image: IMAGES.banhLoc,
    imageAlt: 'Bánh bột lọc Huế nhân tôm thịt',
    shortDescription:
      'Lớp vỏ bột năng trong veo dai sần sật, ôm trọn con tôm rim mặn ngọt và thịt ba chỉ béo ngậy.',
    heroDescription:
      'Vẻ đẹp tinh tế của bánh bột lọc Huế nằm ở lớp bột trong suốt như ngọc, để lộ con tôm đỏ au và miếng ba chỉ rim đậm đà bên trong, gói lá chuối thơm lừng.',
    priceRange: '25.000₫ – 45.000₫ / đĩa',
    priceNote: 'Có hai loại phổ biến: bánh lọc gói lá chuối và bánh lọc trần.',
    cookTime: '1,5 – 2 giờ',
    flavorProfile: 'Dai giòn, đậm đà',
    historyParagraphs: [
      'Bánh bột lọc Huế ra đời từ sự sáng tạo với nguồn củ sắn (khoai mì) dồi dào vùng gò đồi Thừa Thiên. Qua bàn tay khéo léo của người nội trợ xứ Huế, bột lọc thô sơ trở thành thức bánh thanh nhã nức tiếng gần xa.',
      'Từ những gánh hàng rong dọc đường phố cổ đến mâm cỗ đãi khách phương xa, bánh bột lọc luôn giữ một vị trí riêng biệt.',
    ],
    ingredients: [
      'Bột năng (bột lọc) nguyên chất nhồi nước sôi',
      'Tôm đất tươi giữ vỏ mềm, rim cùng thịt ba chỉ thái hạt lựu',
      'Đường, nước mắm ngon, tiêu đen xay và hành tím phi',
      'Lá chuối tươi hơ lửa cho dẻo mềm để gói bánh',
      'Nước mắm ớt xanh nguyên chất pha đường nhẹ',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Rim nhân tôm thịt đậm vị',
        description:
          'Ướp tôm và thịt ba chỉ với nước mắm, tiêu, đường, hành tím rồi rim lửa nhỏ đến khi cạn nước, săn chắc và lên màu cánh gián.',
      },
      {
        step: 2,
        title: 'Nhồi bột trùng & gói bánh',
        description:
          'Chế nước sôi già vào bột năng, nhồi đến khi khối bột dẻo mịn không dính tay; ngắt viên bột, đặt nhân vào giữa rồi gói chặt trong lá chuối.',
      },
      {
        step: 3,
        title: 'Hấp chín trong suốt',
        description:
          'Hấp bánh trên lửa vừa khoảng 20 phút cho đến khi lớp vỏ bột chuyển sang trong veo, nhìn rõ sắc đỏ của tôm bên trong.',
      },
    ],
    culturalValueParagraphs: [
      'Độ trong và dai của vỏ bánh thể hiện kinh nghiệm canh lửa và nhồi bột công phu của người làm bánh Huế.',
      'Khi chấm miếng bánh dai sần sật vào chén nước mắm ớt cay nồng, vị mặn ngọt béo hòa quyện tạo nên dấu ấn khó quên.',
    ],
    tip: 'Mẹo nhỏ: Rắc thêm chút hành phi giòn nếu chọn thưởng thức bánh lọc trần.',
    relatedSlugs: ['banh-beo', 'banh-nam', 'nem-lui'],
  },
  {
    slug: 'banh-khoai',
    name: 'Bánh khoái',
    category: 'mon-banh',
    categoryLabel: 'Món bánh',
    detailBadge: 'Đặc sản Thượng Tứ',
    image: IMAGES.banhKhoai,
    imageAlt: 'Bánh khoái Thượng Tứ Huế',
    homeDescription:
      'Vỏ bánh chiên giòn rụm ôm trọn tôm thịt, giá đỗ, chấm cùng nước lèo gan đậu phộng béo bùi.',
    shortDescription:
      'Bánh đúc khuôn chiên giòn vàng ươm, nhân tôm thịt, ăn kèm rau sống, vả non và nước lèo đặc trưng.',
    heroDescription:
      'Chiếc bánh vàng ươm dày dặn đúc trong khuôn gang trên bếp than hồng, vỏ giòn rụm ôm trọn tôm, thịt ba chỉ, trứng cút và giá đỗ, ăn kèm rau vả và chén nước lèo sánh mịn.',
    priceRange: '30.000₫ – 50.000₫ / cái',
    priceNote: 'Thường phục vụ nóng hổi kèm đĩa rau sống có vả non, khế chua và nước lèo.',
    cookTime: '45 phút',
    flavorProfile: 'Giòn rụm, béo bùi',
    historyParagraphs: [
      'Bánh khoái nổi danh nhất ở khu vực cửa Thượng Tứ và đường Đinh Tiên Hoàng bên Kinh thành Huế. Tương truyền tên gọi "bánh khoái" bắt nguồn từ chữ "khói" khi đúc bánh trên bếp củi, hoặc từ cảm giác khoan khoái khi thưởng thức vào ngày mưa lạnh xứ Huế.',
      'Khác với bánh xèo miền Nam mỏng rộng, bánh khoái Huế nhỏ vừa lòng bàn tay nhưng vỏ dày giòn và đặc biệt không thể thiếu chén nước lèo công phu.',
    ],
    ingredients: [
      'Bột gạo pha bột nghệ, lòng đỏ trứng gà tạo màu vàng giòn',
      'Tôm tươi, thịt nạc heo thái mỏng, giò lụa và trứng cút',
      'Giá đỗ tươi, hành lá cắt khúc',
      'Rau ăn kèm: vả non thái lát mỏng, khế chua, xà lách, rau thơm',
      'Nước lèo: gan heo băm, tương đậu nành, mè rang, đậu phộng giã nhuyễn',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Nấu nước lèo gan đậu phộng',
        description:
          'Xay nhuyễn gan heo, thịt nạc và tương đậu nành, nấu sánh cùng nước hầm, đậu phộng rang giã nhỏ và mè trắng tạo vị béo bùi đặc trưng.',
      },
      {
        step: 2,
        title: 'Đúc bánh trong khuôn gang nóng',
        description:
          'Làm nóng khuôn gang với mỡ heo, xào sơ tôm thịt rồi tráng lớp bột gạo pha nghệ phủ đều, thêm giá đỗ và đậy nắp chiên giòn hai mặt.',
      },
      {
        step: 3,
        title: 'Gập đôi bánh & dùng nóng',
        description:
          'Gập đôi chiếc bánh khi vỏ đạt độ giòn rụm, bày ra đĩa cùng rổ rau sống có trái vả và chén nước lèo ấm nóng.',
      },
    ],
    culturalValueParagraphs: [
      'Trái vả — loài quả đặc hữu của đất Huế — mang vị chát dịu giúp cân bằng độ béo của bánh chiên và nước lèo gan đậu phộng.',
      'Vào những buổi chiều mưa rả rích đất Cố Đô, ngồi bên bếp than hồng thưởng thức bánh khoái giòn tan là ký ức khó quên của bao người con xa xứ.',
    ],
    tip: 'Mẹo nhỏ: Kẹp miếng bánh nóng cùng lát vả non và khế chua trước khi chấm nước lèo.',
    relatedSlugs: ['nem-lui', 'banh-beo', 'bun-bo-hue'],
  },
  {
    slug: 'nem-lui',
    name: 'Nem lụi',
    category: 'mon-an-vat',
    categoryLabel: 'Món ăn vặt',
    detailBadge: 'Món nướng truyền thống',
    image: IMAGES.nemLui,
    imageAlt: 'Nem lụi Huế nướng sả',
    shortDescription:
      'Thịt heo quết nhuyễn bọc quanh cây sả nướng than hồng thơm nức, cuốn bánh tráng và chấm nước lèo.',
    heroDescription:
      'Những cây nem thịt heo quết dẻo bọc quanh thân sả tươi nướng vàng trên than hoa tỏa hương thơm ngào ngạt, cuốn cùng bánh tráng mỏng, rau thơm và chấm nước lèo đậm đà.',
    priceRange: '35.000₫ – 55.000₫ / phần',
    priceNote: 'Một phần gồm 4–6 cây nem lụi kèm bánh tráng, rau sống và chén nước lèo.',
    cookTime: '1 giờ',
    flavorProfile: 'Thơm sả, đậm béo',
    historyParagraphs: [
      'Nem lụi xuất phát từ kỹ thuật chế biến giò chả truyền thống trong các gia đình quyền quý ở Huế xưa, sau trở thành món ăn vặt và món nhâm nhi chiều tối nổi tiếng khắp phố cổ Gia Hội, Trương Định.',
      'Từ "lụi" trong phương ngữ miền Trung chỉ động tác xiên hoặc bọc thịt quanh que sả rồi nướng trực tiếp trên bếp than hồng.',
    ],
    ingredients: [
      'Thịt nạc vai heo kết hợp mỡ gáy thái hạt lựu và giò sống',
      'Cây sả tươi đập dập nhẹ làm xiên nướng thơm',
      'Gia vị ướp: nước mắm ngon, tiêu, hành tỏi băm, ngũ vị hương nhẹ',
      'Bánh tráng mỏng, rau sống, vả non, dưa leo, chuối chát',
      'Nước lèo nấu từ thịt băm, gan, đậu phộng rang và mè',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Quết thịt & bọc quanh cây sả',
        description:
          'Quết nhuyễn thịt heo với mỡ hạt lựu và gia vị cho đến khi dẻo quánh, nắm chặt quanh đầu cây sả tạo hình thuôn dài.',
      },
      {
        step: 2,
        title: 'Nướng trên than hoa hồng',
        description:
          'Trở đều tay các xiên nem trên vỉ than hồng, phết nhẹ lớp dầu điều hành để nem chín vàng ươm và dậy mùi tinh dầu sả.',
      },
      {
        step: 3,
        title: 'Cuốn bánh tráng & chấm nước lèo',
        description:
          'Rút nem ra khỏi cây sả, cuốn gọn trong bánh tráng cùng xà lách, vả non, dưa leo và chấm ngập vào chén nước lèo béo ngậy.',
      },
    ],
    culturalValueParagraphs: [
      'Nem lụi là món ăn gắn kết câu chuyện trò bên bếp than ấm áp khi phố Huế lên đèn. Từng cuốn nem đầy đặn cân bằng giữa thịt nướng thơm lừng, rau chát thanh mát và vị nước lèo sánh đậm.',
      'Cách sử dụng thân sả làm que nướng vừa khử mùi vừa truyền hương thơm tự nhiên vào từng thớ thịt.',
    ],
    tip: 'Mẹo nhỏ: Rút nhẹ cây sả xoay tròn để nem không bị vỡ trước khi cuốn bánh tráng.',
    relatedSlugs: ['banh-khoai', 'banh-loc', 'bun-bo-hue'],
  },
  {
    slug: 'che-hue',
    name: 'Chè Huế',
    category: 'che-trang-mieng',
    categoryLabel: 'Chè và tráng miệng',
    detailBadge: 'Nghệ thuật chè cố đô',
    image: IMAGES.cheHue,
    imageAlt: 'Chè Huế truyền thống',
    shortDescription:
      'Từ chè hạt sen nhãn nhục thanh tao đến chè bột lọc heo quay độc đáo, ngọt dịu hương cố đô.',
    heroDescription:
      'Thế giới chè Huế phong phú hàng chục món từ chè cung đình như hạt sen bọc long nhãn, chè đậu ngự đến chè dân gian như chè bắp Cồn Hến, chè bột lọc heo quay mặn ngọt hài hòa.',
    priceRange: '15.000₫ – 30.000₫ / ly',
    priceNote: 'Thưởng thức từng món riêng biệt hoặc gọi chè thập cẩm nhiều tầng hương vị.',
    cookTime: '1,5 – 2 giờ',
    flavorProfile: 'Ngọt thanh, hương sen',
    historyParagraphs: [
      'Huế được mệnh danh là kinh đô của các loại chè Việt Nam với hơn 36 món chè truyền thống. Thuở xưa, các món chè thanh quý như chè hạt sen hồ Tịnh Tâm, chè đậu ngự được nấu dâng tiến hoàng cung vào mùa hè.',
      'Bên cạnh đó, người dân Huế còn sáng tạo ra món chè bột lọc bọc thịt heo quay trứ danh — sự giao thoa táo bạo giữa vị ngọt đường phèn, cay ấm của gừng và béo mặn của thịt rim.',
    ],
    ingredients: [
      'Hạt sen tươi hồ Tịnh Tâm, nhãn nhục hoặc long nhãn Hưng Yên',
      'Bột năng, thịt ba chỉ quay rim đường mặn ngọt (cho chè bột lọc)',
      'Đường phèn tinh khiết, gừng tươi thái sợi, lá dứa thơm',
      'Khoai tía, đậu ván, đậu ngự, bắp non Cồn Hến',
      'Nước cốt dừa béo nhẹ hoặc đá bào mịn dùng lạnh',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Sơ chế nguyên liệu tinh tuyển',
        description:
          'Thông tâm hạt sen tươi và hấp chín mềm giữ nguyên hạt; nấu nước đường phèn thanh nhẹ cùng lá dứa hoặc gừng tươi.',
      },
      {
        step: 2,
        title: 'Chế biến từng thức chè đặc trưng',
        description:
          'Lồng hạt sen vào từng quả nhãn nhục hoặc bọc viên bột lọc quanh miếng thịt heo quay rim mặn ngọt rồi luộc trong veo.',
      },
      {
        step: 3,
        title: 'Trình bày & thưởng thức',
        description:
          'Múc chè vào chén sứ men lam hoặc ly thủy tinh, giữ nguyên độ thanh trong của nước đường và dùng nóng hay lạnh tùy từng loại chè.',
      },
    ],
    culturalValueParagraphs: [
      'Vị ngọt của chè Huế không gắt mà thanh tao nhờ dùng đường phèn nấu lửa nhỏ, lưu giữ trọn vẹn hương thơm tự nhiên của hoa bưởi, lá dứa và hạt sen.',
      'Chén chè Huế kết thúc bữa ăn hay làm dịu đi cái nắng miền Trung một cách nhẹ nhàng, sâu lắng.',
    ],
    tip: 'Mẹo nhỏ: Hãy thử một chén chè bột lọc heo quay ấm nóng để cảm nhận nét độc đáo chỉ có ở Huế.',
    relatedSlugs: ['banh-beo', 'com-hen', 'banh-nam'],
  },
  // Page 2 & 3 authentic Huế dishes so pagination (1, 2, 3) works cleanly
  {
    slug: 'bun-hen',
    name: 'Bún hến',
    category: 'mon-nuoc',
    categoryLabel: 'Món nước',
    detailBadge: 'Đặc sản Cồn Hến',
    image: IMAGES.comHen,
    imageAlt: 'Bún hến Cồn Hến xứ Huế',
    shortDescription:
      'Bún tươi trộn thịt hến xào thơm nồng, tóp mỡ giòn, rau sống thái nhỏ và nước luộc hến nóng.',
    heroDescription:
      'Biến tấu mềm mại của cơm hến, thay hạt cơm nguội bằng bún tươi trắng muốt quyện cùng thịt hến xào sả ớt, đậu phộng rang và chén nước hến gừng ấm nóng.',
    priceRange: '20.000₫ – 35.000₫ / tô',
    priceNote: 'Thường phục vụ vào buổi sáng và chiều tối tại khu vực Cồn Hến, Trương Định.',
    cookTime: '45 phút',
    flavorProfile: 'Thanh mát, cay nhẹ',
    historyParagraphs: [
      'Cùng chung cội nguồn từ làng nghề cào hến Cồn Hến, bún hến ra đời nhằm mang lại cảm giác nhẹ bụng, dễ ăn hơn vào những buổi trưa hè oi bức đất Thần Kinh.',
      'Sự kết hợp giữa bún sợi nhỏ, rau thơm vườn nhà và nước hến ngọt tự nhiên làm nên thức quà bình dân mà khó cưỡng.',
    ],
    ingredients: [
      'Bún tươi sợi nhỏ tơi mềm',
      'Hến Cồn Hến xào sả ớt và mắm ruốc',
      'Tóp mỡ chiên giòn, đậu phộng rang',
      'Bắp chuối bào, bạc hà, khế chua, rau răm',
      'Nước luộc hến hầm gừng tươi giữ nóng',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Chuẩn bị hến xào & nước dùng',
        description:
          'Luộc hến lấy thịt xào săn với hành sả; lọc nước luộc trong rồi nấu sôi nhẹ cùng vài lát gừng đập dập.',
      },
      {
        step: 2,
        title: 'Xếp bún và rau sống',
        description:
          'Cho rau sống thái mỏng xuống đáy tô, xếp bún tươi lên trên rồi phủ hến xào, tóp mỡ và đậu phộng rang.',
      },
      {
        step: 3,
        title: 'Trộn đều & thưởng thức',
        description:
          'Rưới thêm mắm ruốc pha loãng, ớt tương và chan một ít nước hến nóng khi dùng.',
      },
    ],
    culturalValueParagraphs: [
      'Bún hến là nét chấm phá dịu dàng bên cạnh tô bún bò đậm đà trong bức tranh ẩm thực buổi sáng ở Huế.',
    ],
    tip: 'Mẹo nhỏ: Dùng kèm một ly trà đá mát hoặc nước vối giúp cân bằng vị cay nồng.',
    relatedSlugs: ['com-hen', 'bun-bo-hue', 'banh-beo'],
  },
  {
    slug: 'banh-ram-it',
    name: 'Bánh ram ít',
    category: 'mon-banh',
    categoryLabel: 'Món bánh',
    detailBadge: 'Bánh dâng tiến cung đình',
    image: IMAGES.banhBeo,
    imageAlt: 'Bánh ram ít xứ Huế',
    shortDescription:
      'Sự kết hợp độc đáo giữa bánh ít dẻo mềm nhân tôm thịt đặt trên đế bánh ram chiên giòn tan.',
    heroDescription:
      'Một món bánh hai tầng kết cấu đối lập kỳ diệu: phần trên là bánh ít bột nếp dẻo mịn ôm nhân tôm thịt, phần đế là bánh ram chiên vàng giòn rụm.',
    priceRange: '30.000₫ – 50.000₫ / đĩa',
    priceNote: 'Thường bày 6–8 chiếc trên đĩa nhỏ, rắc tôm chấy đỏ cam bắt mắt.',
    cookTime: '1,5 giờ',
    flavorProfile: 'Dẻo giòn đối lập',
    historyParagraphs: [
      'Bánh ram ít từng xuất hiện trong các buổi tiệc trà cung đình nhờ hình thức tinh xảo và cấu trúc "trong dẻo ngoài giòn" đầy sáng tạo của nghệ nhân ẩm thực Huế.',
    ],
    ingredients: [
      'Bột nếp ngon nhồi mịn dẻo',
      'Tôm tươi và thịt ba chỉ băm rim tiêu hành',
      'Tôm chấy rắc mặt bánh và mỡ hành',
      'Nước mắm chua ngọt tỏi ớt pha dịu',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Hấp bánh ít nhân tôm thịt',
        description:
          'Nặn viên bột nếp bọc nhân tôm thịt rồi hấp chín mềm trên lá chuối thoa dầu.',
      },
      {
        step: 2,
        title: 'Chiên đế bánh ram giòn',
        description:
          'Ấn dẹt miếng bột nếp nhỏ rồi chiên ngập dầu đến khi phồng giòn vàng ươm.',
      },
      {
        step: 3,
        title: 'Ghép hai tầng bánh',
        description:
          'Đặt viên bánh ít nóng lên trên đế bánh ram giòn, điểm thêm mỡ hành và tôm chấy.',
      },
    ],
    culturalValueParagraphs: [
      'Cắn một miếng bánh ram ít, thực khách cảm nhận đồng thời vị giòn rụm của đế ram và độ dẻo thơm của bánh ít — biểu tượng cho sự hài hòa âm dương.',
    ],
    tip: 'Mẹo nhỏ: Ăn ngay khi đế ram còn nóng giòn, không nên để lâu ngoài không khí.',
    relatedSlugs: ['banh-beo', 'banh-nam', 'banh-loc'],
  },
  {
    slug: 'bun-thit-nuong-hue',
    name: 'Bún thịt nướng Huế',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    detailBadge: 'Đặc sản Kim Long',
    image: IMAGES.nemLui,
    imageAlt: 'Bún thịt nướng Huế thơm lừng',
    shortDescription:
      'Thịt heo ướp sả mè nướng than hoa ăn cùng bún tươi, đồ chua, rau sống và nước lèo đậu phộng.',
    heroDescription:
      'Điểm khác biệt của bún thịt nướng Huế nằm ở thứ nước lèo sánh mịn nấu từ gan, thịt và đậu phộng rang thay cho nước mắm chua ngọt thông thường.',
    priceRange: '30.000₫ – 45.000₫ / tô',
    priceNote: 'Thường ăn kèm chả giò chiên giòn hoặc nem lụi nướng.',
    cookTime: '1 giờ',
    flavorProfile: 'Thơm nướng, béo bùi',
    historyParagraphs: [
      'Khu vực Kim Long bên bờ Bắc sông Hương nổi tiếng với những quán bún thịt nướng gia truyền hàng chục năm, giữ bí quyết ướp thịt thơm nức mùi sả và ngũ vị.',
    ],
    ingredients: [
      'Thịt nạc vai thái lát mỏng ướp sả băm, mè trắng, mật ong',
      'Bún tươi, xà lách, rau thơm, dưa leo, đồ chua cà rốt củ cải',
      'Nước lèo đậu phộng nấu sánh ấm nóng',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Ướp & nướng thịt trên than hoa',
        description:
          'Ướp thịt ít nhất 30 phút cho thấm gia vị rồi nướng trên than hồng đến khi xém cạnh thơm lừng.',
      },
      {
        step: 2,
        title: 'Chuẩn bị nước lèo sánh mịn',
        description:
          'Nấu nước lèo từ tương đậu, thịt băm và đậu phộng rang giã nhuyễn đến khi sánh mượt.',
      },
      {
        step: 3,
        title: 'Bày tô bún & chan nước lèo',
        description:
          'Xếp rau sống, bún tươi, thịt nướng lên tô rồi chan ngập nước lèo ấm và rắc đậu phộng rang.',
      },
    ],
    culturalValueParagraphs: [
      'Món ăn mang đậm phong vị Huế nhờ sự cầu kỳ trong việc nấu nước lèo béo bùi thay vì pha nước chấm đơn thuần.',
    ],
    tip: 'Mẹo nhỏ: Thêm một ít ớt sa tế để tăng độ đậm đà cho chén nước lèo.',
    relatedSlugs: ['nem-lui', 'banh-khoai', 'bun-bo-hue'],
  },
  {
    slug: 'banh-ep-hue',
    name: 'Bánh ép Huế',
    category: 'mon-an-vat',
    categoryLabel: 'Món ăn vặt',
    detailBadge: 'Quà vặt học trò Huế',
    image: IMAGES.banhKhoai,
    imageAlt: 'Bánh ép Huế nóng giòn',
    shortDescription:
      'Bột lọc ép mỏng trên khuôn gang nóng cùng trứng, thịt heo, hành lá, cuốn dưa leo và đồ chua.',
    heroDescription:
      'Món ăn vặt quen thuộc của bao thế hệ học trò xứ Huế, làm từ bột năng ép mỏng trên khuôn gang nóng hổi với trứng cút, thịt ba chỉ, pate và hành lá.',
    priceRange: '20.000₫ – 35.000₫ / đĩa',
    priceNote: 'Thường bán theo đĩa 5–10 chiếc kèm rau răm, dưa leo và nước mắm chua ngọt.',
    cookTime: '20 phút',
    flavorProfile: 'Dai mềm, cay thơm',
    historyParagraphs: [
      'Xuất phát từ vùng biển Thuận An rồi lan vào trung tâm thành phố Huế, bánh ép trở thành nét văn hóa ẩm thực đường phố đặc trưng mỗi buổi chiều tan tầm.',
    ],
    ingredients: [
      'Bột lọc tươi nhồi dẻo',
      'Thịt heo ướp gia vị, trứng gà hoặc trứng cút, pate',
      'Hành lá, rau răm, dưa leo thái dài, đồ chua',
      'Nước mắm tỏi ớt pha sệt',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Ép bánh trên khuôn gang nóng',
        description:
          'Đặt viên bột lọc cùng thịt, trứng lên khuôn gang nóng rồi dùng nắp nặng ép chặt khoảng 20 giây cho bánh chín dẻo.',
      },
      {
        step: 2,
        title: 'Cuốn rau & chấm mắm ớt',
        description:
          'Cuốn chiếc bánh còn nóng hổi với rau răm, dưa leo, đồ chua rồi chấm vào chén nước mắm ớt cay nồng.',
      },
    ],
    culturalValueParagraphs: [
      'Tiếng khuôn gang ép xèo xèo bên bếp than là âm thanh quen thuộc gợi nhớ tuổi học trò đầy kỷ niệm ở đất Huế.',
    ],
    tip: 'Mẹo nhỏ: Thưởng thức ngay khi bánh vừa ra khỏi khuôn để giữ độ dẻo dai.',
    relatedSlugs: ['nem-lui', 'banh-khoai', 'banh-loc'],
  },
  {
    slug: 'che-hat-sen-long-nhan',
    name: 'Chè hạt sen long nhãn',
    category: 'che-trang-mieng',
    categoryLabel: 'Chè và tráng miệng',
    detailBadge: 'Ngự thiện cung đình',
    image: IMAGES.cheHue,
    imageAlt: 'Chè hạt sen long nhãn cung đình Huế',
    shortDescription:
      'Hạt sen hồ Tịnh Tâm bùi thơm lồng khéo léo trong cùi nhãn giòn ngọt nấu cùng đường phèn thanh mát.',
    heroDescription:
      'Món chè tiến vua thanh quý bậc nhất xứ Huế, đòi hỏi sự tỉ mỉ trong từng công đoạn từ chọn sen hồ Tịnh Tâm, tách hạt nhãn giữ nguyên quả đến hầm đường phèn trong vắt.',
    priceRange: '25.000₫ – 40.000₫ / chén',
    priceNote: 'Có thể dùng nóng hoặc thêm đá bào mịn vào mùa hè.',
    cookTime: '1,5 giờ',
    flavorProfile: 'Thanh tao, bùi ngọt',
    historyParagraphs: [
      'Hồ Tịnh Tâm trong Kinh thành Huế từng là nơi trồng giống sen quý dâng tiến triều đình nhà Nguyễn. Đầu bếp Ngự Thiện đã sáng tạo cách lồng hạt sen vào quả nhãn để tạo nên thức tráng miệng vừa bổ dưỡng vừa thanh nhã.',
    ],
    ingredients: [
      'Hạt sen tươi hồ Tịnh Tâm bỏ tim đắng',
      'Nhãn lồng cùi dày giòn ngọt',
      'Đường phèn tinh khiết, lá dứa',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Hầm sen mềm & lồng nhãn',
        description:
          'Hầm hạt sen vừa chín bùi nhưng không nát, sau đó nhẹ nhàng lồng từng hạt sen vào giữa quả nhãn đã tách hạt.',
      },
      {
        step: 2,
        title: 'Nấu nước đường phèn thanh trong',
        description:
          'Nấu tan đường phèn cùng nước luộc sen và lá dứa, thả nhãn bọc sen vào đun sôi nhẹ 2 phút rồi tắt bếp.',
      },
    ],
    culturalValueParagraphs: [
      'Chè hạt sen long nhãn biểu trưng cho vẻ đẹp quý phái, chừng mực và lòng hiếu khách của ẩm thực cung đình Huế.',
    ],
    tip: 'Mẹo nhỏ: Ướp lạnh nhẹ trước khi dùng giúp cùi nhãn giòn sần sật hơn.',
    relatedSlugs: ['che-hue', 'banh-beo', 'banh-nam'],
  },
  {
    slug: 'banh-uot-thit-nuong',
    name: 'Bánh ướt thịt nướng',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    detailBadge: 'Đặc sản Kim Long',
    image: IMAGES.banhNam,
    imageAlt: 'Bánh ướt thịt nướng Kim Long Huế',
    shortDescription:
      'Lá bánh ướt mỏng mịn cuốn cùng thịt ba chỉ nướng sả, rau thơm và chấm nước mắm tỏi ớt.',
    heroDescription:
      'Những lá bánh ướt tráng mỏng từ bột gạo tẻ dẻo thơm, gói trọn xiên thịt ba chỉ ướp sả mè nướng vàng rực và rau sống xanh mướt.',
    priceRange: '30.000₫ – 45.000₫ / phần',
    priceNote: 'Phục vụ theo đĩa bánh ướt xếp lớp kèm đĩa thịt nướng và rau sống.',
    cookTime: '50 phút',
    flavorProfile: 'Dẻo thơm, đậm vị',
    historyParagraphs: [
      'Làng Kim Long bên bờ sông Hương từ lâu nổi tiếng với hai món song hành là bún thịt nướng và bánh ướt thịt nướng, làm say lòng bao du khách ghé thăm chùa Thiên Mụ.',
    ],
    ingredients: [
      'Bánh ướt tráng mỏng từ bột gạo tẻ',
      'Thịt ba chỉ hoặc nạc vai ướp sả, hành tím, tiêu, mè',
      'Rau sống, xà lách, giá đỗ, dưa leo',
      'Nước mắm pha tỏi ớt chua ngọt hoặc nước lèo',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Tráng bánh ướt mỏng mịn',
        description:
          'Khuấy bột gạo với nước, tráng từng lớp thật mỏng trên nồi hơi rồi phết nhẹ dầu hành.',
      },
      {
        step: 2,
        title: 'Nướng thịt & cuốn thưởng thức',
        description:
          'Nướng chín vàng thịt ướp sả trên than hoa, trải bánh ướt ra đĩa, đặt thịt và rau sống rồi cuốn tròn chấm nước mắm.',
      },
    ],
    culturalValueParagraphs: [
      'Sự kết hợp giữa lá bánh mát mịn và thịt nướng nóng hổi tạo nên trải nghiệm cân bằng vị giác rất đặc trưng của ẩm thực Huế.',
    ],
    tip: 'Mẹo nhỏ: Cuốn chặt tay với rau thơm để cảm nhận trọn vẹn độ dẻo của lá bánh.',
    relatedSlugs: ['bun-thit-nuong-hue', 'nem-lui', 'banh-nam'],
  },
  {
    slug: 'banh-canh-nam-pho',
    name: 'Bánh canh Nam Phổ',
    category: 'mon-nuoc',
    categoryLabel: 'Món nước',
    detailBadge: 'Đặc sản làng Nam Phổ',
    image: IMAGES.bunBoHue,
    imageAlt: 'Bánh canh Nam Phổ xứ Huế',
    shortDescription:
      'Sợi bánh canh bột gạo pha lọc mềm mượt trong nước dùng sệt màu gạch cua tôm đỏ cam quyến rũ.',
    heroDescription:
      'Đặc sản truyền thống từ làng Nam Phổ (huyện Phú Vang) với phần nước dùng sánh mịn từ nước cốt tôm cua, sợi bánh canh trắng ngần và những viên chả tôm béo ngậy.',
    priceRange: '25.000₫ – 40.000₫ / tô',
    priceNote: 'Thường bán vào buổi chiều trên các gánh hàng rong và quán nhỏ phố Huế.',
    cookTime: '2 giờ',
    flavorProfile: 'Ngọt thanh, sánh mịn',
    historyParagraphs: [
      'Bánh canh Nam Phổ gắn liền với hình ảnh các bà, các mệ gánh đôi thúng đi khắp ngõ nhỏ thành Huế vào mỗi buổi xế chiều, mang theo nồi bánh canh nóng hổi nghi ngút khói.',
    ],
    ingredients: [
      'Bột gạo và bột lọc nhào nặn thành sợi bánh mềm',
      'Tôm tươi, thịt nạc cua giã nhuyễn làm chả và nước cốt',
      'Dầu điều, hành lá, ngò rí, tiêu và ớt xanh',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Làm sợi bánh canh & chả tôm cua',
        description:
          'Trộn bột gạo với bột lọc rồi cắt sợi; giã nhuyễn tôm với thịt ba chỉ nêm gia vị làm chả.',
      },
      {
        step: 2,
        title: 'Nấu nồi bánh canh sánh màu gạch',
        description:
          'Luộc sợi bánh trực tiếp trong nước dùng xương gà và nước cốt tôm để tạo độ sánh tự nhiên, thả chả tôm và nêm dầu điều.',
      },
    ],
    culturalValueParagraphs: [
      'Mỗi tô bánh canh Nam Phổ ấm nóng gợi nhắc nhịp sống chậm rãi, bình yên bên những con đường rợp bóng cây xanh của đất Huế.',
    ],
    tip: 'Mẹo nhỏ: Thêm một ít nước mắm ớt xanh giã nhuyễn để dậy vị ngọt của tôm cua.',
    relatedSlugs: ['bun-bo-hue', 'bun-hen', 'banh-beo'],
  },
  {
    slug: 'che-bap-con-hen',
    name: 'Chè bắp Cồn Hến',
    category: 'che-trang-mieng',
    categoryLabel: 'Chè và tráng miệng',
    detailBadge: 'Chè dân gian Huế',
    image: IMAGES.cheHue,
    imageAlt: 'Chè bắp Cồn Hến ngọt dịu',
    shortDescription:
      'Bắp non trồng trên đất phù sa Cồn Hến nấu sánh cùng đường cát trắng và nước cốt dừa béo thơm.',
    heroDescription:
      'Món chè dân dã thơm lừng hương bắp nếp non thu hoạch từ bãi bồi sông Hương, hạt bắp dẻo ngọt tự nhiên hòa quyện cùng lớp nước cốt dừa trắng mịn.',
    priceRange: '15.000₫ – 25.000₫ / chén',
    priceNote: 'Ngon nhất khi thưởng thức lúc vừa nấu xong hoặc ướp mát nhẹ.',
    cookTime: '45 phút',
    flavorProfile: 'Dẻo thơm, ngọt dịu',
    historyParagraphs: [
      'Nhờ nguồn phù sa màu mỡ của dòng Hương Giang, bắp trồng ở Cồn Hến nổi tiếng hạt nhỏ, dẻo và thơm ngọt hơn hẳn nơi khác, trở thành nguyên liệu làm nên món chè bắp nức tiếng.',
    ],
    ingredients: [
      'Bắp nếp non Cồn Hến bào mỏng',
      'Lá dứa tươi, đường cát trắng, bột năng tạo độ sánh nhẹ',
      'Nước cốt dừa nấu chút muối dằn vị',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Luộc cùi bắp lấy nước ngọt',
        description:
          'Ninh cùi bắp với lá dứa để lấy nước dùng thơm ngọt tự nhiên, sau đó cho bắp bào vào nấu chín mềm.',
      },
      {
        step: 2,
        title: 'Tạo độ sánh & chan nước cốt dừa',
        description:
          'Hòa chút bột năng khuấy nhẹ cho chè sánh mượt, múc ra chén và rưới nước cốt dừa béo thơm lên trên.',
      },
    ],
    culturalValueParagraphs: [
      'Chè bắp Cồn Hến mộc mạc nhưng lưu giữ trọn vẹn hương vị đồng quê xứ Huế bên dòng sông thơ mộng.',
    ],
    tip: 'Mẹo nhỏ: Chọn bắp nếp vừa vào sữa để chè dẻo thơm và không bị sượng.',
    relatedSlugs: ['che-hue', 'che-hat-sen-long-nhan', 'com-hen'],
  },
  {
    slug: 'va-tron-tom-thit',
    name: 'Vả trộn tôm thịt',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    detailBadge: 'Món khai vị truyền thống',
    image: IMAGES.royalDining,
    imageAlt: 'Vả trộn tôm thịt xứ Huế',
    shortDescription:
      'Trái vả non luộc thái mỏng trộn tôm đất, thịt ba chỉ, đậu phộng và mè rang xúc bánh tráng nướng.',
    heroDescription:
      'Món gỏi đặc trưng của mâm cơm gia đình và yến tiệc xứ Huế, kết hợp vị bùi chát thanh tao của trái vả non với tôm thịt rim đậm đà và bánh tráng mè giòn tan.',
    priceRange: '40.000₫ – 65.000₫ / đĩa',
    priceNote: 'Thường dọn kèm bánh tráng mè nướng giòn để xúc ăn.',
    cookTime: '45 phút',
    flavorProfile: 'Bùi chát, đậm đà',
    historyParagraphs: [
      'Cây vả mọc phổ biến quanh vườn nhà người Huế và đi vào ẩm thực từ dân gian đến cung đình như một thức rau quả thanh nhiệt.',
    ],
    ingredients: [
      'Trái vả non gọt vỏ, luộc chín mềm rồi bóp ráo',
      'Tôm đất bóc vỏ và thịt ba chỉ rim mặn ngọt',
      'Đậu phộng rang, mè rang, rau răm, hành phi, bánh tráng mè nướng',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Luộc & sơ chế trái vả',
        description:
          'Gọt vỏ vả ngâm nước chanh cho trắng, luộc chín tới rồi thái lát mỏng hoặc xé nhỏ.',
      },
      {
        step: 2,
        title: 'Trộn vả cùng tôm thịt & gia vị',
        description:
          'Trộn đều vả với tôm thịt xào, mắm ruốc pha nhẹ, rau răm, đậu phộng rang và hành phi.',
      },
    ],
    culturalValueParagraphs: [
      'Vả trộn thể hiện tài biến hóa nguyên liệu mộc mạc quanh vườn thành món ăn thanh nhã khó quên.',
    ],
    tip: 'Mẹo nhỏ: Bẻ miếng bánh tráng mè nướng để xúc từng miếng vả trộn đậm đà.',
    relatedSlugs: ['com-hen', 'banh-khoai', 'nem-lui'],
  },
  {
    slug: 'tre-hue',
    name: 'Tré Huế',
    category: 'mon-an-vat',
    categoryLabel: 'Món ăn vặt',
    detailBadge: 'Đặc sản lên men truyền thống',
    image: IMAGES.hueMarket,
    imageAlt: 'Tré Huế gói lá ổi truyền thống',
    shortDescription:
      'Thịt đầu heo, da heo thái sợi trộn thính gạo, riềng tỏi ớt lên men tự nhiên trong lá ổi và rơm khô.',
    heroDescription:
      'Thức quà đặc sản nổi tiếng xứ Huế với vị chua nhẹ, giòn sần sật của bì heo và hương thơm nồng ấm của riềng, tỏi, thính gạo rang cùng lá ổi non.',
    priceRange: '30.000₫ – 50.000₫ / bó',
    priceNote: 'Thường bán theo xâu hoặc bó 10 chiếc gói lá chuối, lá ổi.',
    cookTime: '2 – 3 ngày ủ lên men',
    flavorProfile: 'Chua dịu, giòn thơm',
    historyParagraphs: [
      'Tré Huế là món ăn truyền thống không thể thiếu trong các dịp lễ Tết và làm quà biếu đặc trưng của người dân kinh kỳ.',
    ],
    ingredients: [
      'Tai heo, thịt ba chỉ và da heo luộc chín thái sợi mỏng',
      'Thính gạo nếp rang thơm, riềng non, tỏi, ớt, mè rang',
      'Lá ổi non và lá chuối gói ủ lên men tự nhiên',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Trộn thịt bì với thính & gia vị',
        description:
          'Thái sợi mảnh tai heo và thịt ba chỉ, trộn đều cùng riềng tỏi băm, thính gạo và nước mắm thắng.',
      },
      {
        step: 2,
        title: 'Gói lá ổi & ủ lên men',
        description:
          'Bọc hỗn hợp trong lá ổi non rồi gói chặt bằng lá chuối, để nơi thoáng mát 2–3 ngày cho lên men chua dịu.',
      },
    ],
    culturalValueParagraphs: [
      'Hương lá ổi thoang thoảng hòa cùng vị giòn sần sật khiến tré Huế trở thành món nhắm tao nhã trong những buổi sum họp.',
    ],
    tip: 'Mẹo nhỏ: Dùng kèm vài tép tỏi tươi và tương ớt Huế để tăng hương vị.',
    relatedSlugs: ['nem-lui', 'banh-ep-hue', 'va-tron-tom-thit'],
  },
  {
    slug: 'me-xung-hue',
    name: 'Mè xửng Huế',
    category: 'che-trang-mieng',
    categoryLabel: 'Chè và tráng miệng',
    detailBadge: 'Đặc sản quà biếu Cố Đô',
    image: IMAGES.lotusLake,
    imageAlt: 'Mè xửng Huế thưởng thức cùng trà sen',
    shortDescription:
      'Kẹo mạch nha dẻo dai phủ đầy mè rang vàng ươm và đậu phộng giòn bùi, thưởng thức cùng trà ấm.',
    heroDescription:
      'Món kẹo truyền thống gắn liền với thương hiệu quà Huế: lớp mạch nha dẻo thơm hương vani, đậu phộng rang giòn rụm và mè trắng bùi béo.',
    priceRange: '25.000₫ – 45.000₫ / gói',
    priceNote: 'Có loại mè xửng dẻo truyền thống, mè xửng giòn và mè xửng đen.',
    cookTime: '2 giờ',
    flavorProfile: 'Dẻo dai, bùi béo',
    historyParagraphs: [
      'Từ hàng trăm năm qua, mè xửng luôn là thức quà ngọt ngào nhất mà du khách mang về sau mỗi chuyến thăm Kinh thành Huế.',
    ],
    ingredients: [
      'Đường cát, mạch nha nếp, bột năng nấu dẻo',
      'Mè trắng rang vàng thơm và đậu phộng rang tách vỏ',
    ],
    preparationSteps: [
      {
        step: 1,
        title: 'Nấu hỗn hợp mạch nha dẻo',
        description:
          'Nấu đường với mạch nha và nước bột năng trên lửa nhỏ, khuấy liên tục đến khi hỗn hợp sánh dẻo trong mượt.',
      },
      {
        step: 2,
        title: 'Cán mỏng & phủ mè rang',
        description:
          'Trộn đậu phộng rang vào khối kẹo, cán đều lên mâm đã rải sẵn mè rang rồi cắt miếng vuông vừa ăn.',
      },
    ],
    culturalValueParagraphs: [
      'Miếng mè xửng dẻo thơm bên tách trà sen nóng là biểu tượng của sự hiếu khách và nhịp sống chậm rãi nơi đất Thần Kinh.',
    ],
    tip: 'Mẹo nhỏ: Nhâm nhi cùng tách trà sen Huế nóng giúp vị ngọt dịu và thơm lâu hơn.',
    relatedSlugs: ['che-hue', 'che-hat-sen-long-nhan', 'che-bap-con-hen'],
  },
];

export const FEATURED_HOME_SLUGS = ['bun-bo-hue', 'com-hen', 'banh-beo', 'banh-khoai'];

export function getDishBySlug(slug: string): Dish {
  return DISHES.find((d) => d.slug === slug) ?? DISHES[0];
}
