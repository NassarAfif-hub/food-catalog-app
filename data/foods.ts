export interface FoodItem {
  id: string;
  name: string;
  category: 'Makanan Utama' | 'Minuman' | 'Snack';
  price: number;
  description: string;
  image: string;
  isRecommended?: boolean;
}

export const FOODS: FoodItem[] = [
  {
    id: '1',
    name: 'Nasi Goreng Spesial',
    category: 'Makanan Utama',
    price: 25000,
    description: 'Nasi goreng bumbu rempah khas dengan topping ayam suwir, telur mata sapi, udang segar, dan kerupuk udang renyah.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80',
    isRecommended: true,
  },
  {
    id: '2',
    name: 'Ayam Bakar Madu',
    category: 'Makanan Utama',
    price: 30000,
    description: 'Potongan ayam kampung pilihan yang dimarinasi bumbu rempah dan diolesi madu murni, disajikan dengan sambal terasi dan lalapan.',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=80',
    isRecommended: true,
  },
  {
    id: '3',
    name: 'Mie Ayam Jamur',
    category: 'Makanan Utama',
    price: 20000,
    description: 'Mie telur kenyal buatan sendiri dengan topping ayam cincang kecap manis, jamur kancing, sawi hijau, dan kuah kaldu gurih.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
    isRecommended: false,
  },
  {
    id: '4',
    name: 'Sate Ayam Madura',
    category: 'Makanan Utama',
    price: 28000,
    description: '10 tusuk sate daging ayam empuk dibakar dengan arang batok, disiram bumbu kacang halus, kecap manis, dan bawang goreng.',
    image: 'https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=600&q=80',
    isRecommended: true,
  },
  {
    id: '5',
    name: 'Soto Ayam Lamongan',
    category: 'Makanan Utama',
    price: 22000,
    description: 'Soto ayam berkuah kuning segar dengan taburan bubuk koya gurih, suwiran ayam, soun, telur rebus, dan perasan jeruk nipis.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',
    isRecommended: false,
  },
  {
    id: '6',
    name: 'Es Kopi Susu Gula Aren',
    category: 'Minuman',
    price: 18000,
    description: 'Perpaduan espresso arabika pilihan, susu segar creamy, dan manis legit gula aren organik.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    isRecommended: true,
  },
  {
    id: '7',
    name: 'Matcha Latte Dingin',
    category: 'Minuman',
    price: 22000,
    description: 'Bubuk matcha Jepang autentik yang dikocok lembut bersama susu segar dingin tanpa pemanis buatan.',
    image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=600&q=80',
    isRecommended: false,
  },
  {
    id: '8',
    name: 'Es Teh Leci Segar',
    category: 'Minuman',
    price: 15000,
    description: 'Teh melati seduh dingin dipadukan dengan sirup leci dan buah leci utuh yang menyegarkan.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
    isRecommended: false,
  },
  {
    id: '9',
    name: 'Kentang Goreng Keju',
    category: 'Snack',
    price: 16000,
    description: 'Kentang goreng renyah di luar dan lembut di dalam, disajikan dengan saus keju leleh dan taburan oregano.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80',
    isRecommended: true,
  },
  {
    id: '10',
    name: 'Pisang Bakar Cokelat Keju',
    category: 'Snack',
    price: 17000,
    description: 'Pisang kepok matang dibakar dengan mentega, diberi topping parutan keju cheddar melimpah dan meses cokelat.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
    isRecommended: false,
  },
];

export const formatRupiah = (amount: number): string => {
  return 'Rp ' + amount.toLocaleString('id-ID');
};