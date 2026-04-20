export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'Niki Kopi' | 'Niki Bukan Kopi' | 'Niki Cemilan' | 'Menu Makanan' | 'Toping';
  image: string;
  description?: string;
}

export const menuData: MenuItem[] = [
  // Niki Kopi
  {
    id: 'k1',
    name: 'Kopi Tubruk Original',
    price: 8000,
    category: 'Niki Kopi',
    image: 'https://picsum.photos/seed/kopi1/400/300',
    description: 'Kopi hitam murni dengan robusta pilihan.'
  },
  {
    id: 'k2',
    name: 'Kopi Susu Warnik',
    price: 12000,
    category: 'Niki Kopi',
    image: 'https://picsum.photos/seed/kopi2/400/300',
    description: 'Kopi susu khas Warnik dengan gula aren.'
  },
  {
    id: 'k3',
    name: 'Es Kopi NikiKula',
    price: 15000,
    category: 'Niki Kopi',
    image: 'https://picsum.photos/seed/kopi3/400/300',
    description: 'Kopi susu dingin yang creamy dan segar.'
  },
  
  // Niki Bukan Kopi
  {
    id: 'bk1',
    name: 'Teh Manis Panas/Es',
    price: 5000,
    category: 'Niki Bukan Kopi',
    image: 'https://picsum.photos/seed/teh1/400/300',
  },
  {
    id: 'bk2',
    name: 'Wedang Jahe Bambu',
    price: 10000,
    category: 'Niki Bukan Kopi',
    image: 'https://picsum.photos/seed/jahe1/400/300',
    description: 'Jahe geprek hangat berkhasiat.'
  },
  {
    id: 'bk3',
    name: 'Es Jeruk Segar',
    price: 8000,
    category: 'Niki Bukan Kopi',
    image: 'https://picsum.photos/seed/jeruk1/400/300',
  },
  
  // Niki Cemilan
  {
    id: 'c1',
    name: 'Mendoan Purwokerto (Isi 4)',
    price: 12000,
    category: 'Niki Cemilan',
    image: 'https://picsum.photos/seed/mendoan1/400/300',
    description: 'Mendoan hangat khas Banyumas dengan cocolan sambal kecap.'
  },
  {
    id: 'c2',
    name: 'Pisang Goreng Karamel',
    price: 10000,
    category: 'Niki Cemilan',
    image: 'https://picsum.photos/seed/pisang1/400/300',
  },
  {
    id: 'c3',
    name: 'Bakwan Sayur Krispi',
    price: 10000,
    category: 'Niki Cemilan',
    image: 'https://picsum.photos/seed/bakwan1/400/300',
  },
  
  // Menu Makanan
  {
    id: 'm1',
    name: 'Nasi Goreng Warkop',
    price: 18000,
    category: 'Menu Makanan',
    image: 'https://picsum.photos/seed/nasgor1/400/300',
    description: 'Nasi goreng bumbu spesial dengan telur ceplok.'
  },
  {
    id: 'm2',
    name: 'Mie Nyemek Banyumas',
    price: 15000,
    category: 'Menu Makanan',
    image: 'https://picsum.photos/seed/mie1/400/300',
    description: 'Mie rebus dengan kuah kental sedap.'
  },
  
  // Toping
  {
    id: 't1',
    name: 'Ekstra Keju',
    price: 3000,
    category: 'Toping',
    image: 'https://picsum.photos/seed/keju1/400/300',
  },
  {
    id: 't2',
    name: 'Coklat Serut',
    price: 3000,
    category: 'Toping',
    image: 'https://picsum.photos/seed/coklat1/400/300',
  }
];
