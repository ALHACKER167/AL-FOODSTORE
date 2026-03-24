// ============================================================
//  AL FOOD STORE POIPET — Menu Data v2
// ============================================================

const WA_NUMBER = '+6285238642462';
const TG_HANDLE = 'navinchou';
const FB_URL    = 'https://www.facebook.com/alfoodstorepoipet';

const TESTIMONIALS = [
  { name: 'Rina S.', avatar: '👩', stars: 5, text: 'Mie Gacoran Level 3-nya bikin nagih banget! Pedesnya pas, ayamnya banyak. Udah jadi langganan tetap nih 😍', item: 'Mie Gacoran Level 3' },
  { name: 'Budi H.', avatar: '👨', stars: 5, text: 'Bento Paket B favorit keluarga! Porsinya besar, harganya terjangkau. Beef Teriyaki-nya juara!', item: 'Bento Paket B' },
  { name: 'Siti N.', avatar: '👩‍🦱', stars: 5, text: 'Salad Buahnya segar banget, buahnya manis-manis semua. Cocok buat cuaca panas di Poipet ini!', item: 'Salad Buah Mix' },
  { name: 'Ahmad R.', avatar: '🧔', stars: 5, text: 'Thai Milk Tea-nya enaaak! Kental, manis, segar. Paling enak sambil nunggu pesanan. Highly recommended!', item: 'Thai Milk Tea' },
  { name: 'Dewi K.', avatar: '👧', stars: 5, text: 'Dimsum Goreng Lumer-nya viral banget dan emang terbukti enak! Kejunya lumer, luarnya renyah. Top markotop!', item: 'Dimsum Goreng Lumer' },
  { name: 'Farhan M.', avatar: '🧑', stars: 5, text: 'Order via WA cepat banget responnya! Makanannya datang masih panas. Nasi Goreng Ayamnya mantap jiwa!', item: 'Nasi Goreng Ayam' },
];

const BEST_ITEMS = [
  { emoji: '🍜', name: 'Mie Gacoran', sub: 'Level 1–5 pilihan', tag: '🔥 Best Seller', bg: 'linear-gradient(135deg,#0a2a4a 0%,#1a4a7a 60%,#0a2a4a 100%)' },
  { emoji: '🍱', name: 'Bento & Nasi', sub: 'Paket A–E tersedia', tag: '⭐ Favorit', bg: 'linear-gradient(135deg,#072a20 0%,#0f4a38 60%,#072a20 100%)' },
  { emoji: '☕', name: 'Kopi Premium', sub: 'Americano, Latte, Cappu', tag: '☕ Minuman', bg: 'linear-gradient(135deg,#2a1a0a 0%,#4a3010 60%,#2a1a0a 100%)' },
  { emoji: '🥗', name: 'Salad Buah', sub: 'Keju, Coklat, Mix', tag: '🍡 Dessert', bg: 'linear-gradient(135deg,#1a0a2a 0%,#3a1a4a 60%,#1a0a2a 100%)' },
];

const CATEGORIES = [
  {
    id: 'salad', name: 'Salad Buah', emoji: '🥗',
    items: [
      { id: 1, name: 'Salad Buah Keju', price: 90, desc: 'Buah Naga, Melon, Semangka, Jelly, Nata De Coco, Pir, Anggur, Mangga, Jeruk Sunkis — Topping Keju', emoji: '🥗' },
      { id: 2, name: 'Salad Buah Coklat', price: 90, desc: 'Buah Naga, Melon, Semangka, Jelly, Nata De Coco, Pir, Anggur, Mangga, Jeruk Sunkis — Topping Coklat', emoji: '🍫' },
      { id: 3, name: 'Salad Buah Mix', price: 90, desc: 'Buah Naga, Melon, Semangka, Jelly, Nata De Coco, Pir, Anggur, Mangga, Jeruk Sunkis — Topping Coklat + Keju', emoji: '🥗' },
    ]
  },
  {
    id: 'nasi', name: 'Menu Nasi', emoji: '🍚',
    items: [
      { id: 55, name: 'Nasi Ayam Serundeng Bumbu Hitam', price: 100, desc: 'Ayam goreng khas Nusantara dengan bumbu rempah hitam khas Madura, disajikan dengan sambel dan lalapan', emoji: '🍗' },
      { id: 74, name: 'Nasi Ayam Geprek + Telor', price: 100, desc: 'Nasi + Ayam Tepung Di Geprek + Sambal Khas Ayam Geprek + Telor', emoji: '🍳' },
      { id: 45, name: 'Bento Paket A', price: 80, desc: 'Rice, Chicken Roll, Beef Teriyaki', emoji: '🍱' },
      { id: 46, name: 'Bento Paket B', price: 80, desc: 'Rice, Chicken Karage, Beef Teriyaki', emoji: '🍱' },
      { id: 47, name: 'Bento Paket C', price: 80, desc: 'Rice, Ebi Furai, Chicken Yakiniku', emoji: '🍱' },
      { id: 48, name: 'Bento Paket D', price: 80, desc: 'Rice, Ekkado, Chicken Yakiniku', emoji: '🍱' },
      { id: 72, name: 'Bento Paket E', price: 80, desc: 'Rice, Chicken Katsu Teriyaki', emoji: '🍱' },
      { id: 83, name: 'Bubur Ayam', price: 80, desc: 'Bubur nasi kental khas Indonesia — suwiran ayam, bawang goreng, seledri, kecap, cakwe, kerupuk', emoji: '🥣' },
      { id: 84, name: 'Bubur Ayam Jakarta', price: 80, desc: 'Bubur ayam lengkap dengan Kuah Kuning khas Jakarta', emoji: '🥣' },
      { id: 79, name: 'Nasi Hainam Ayam Pekcamke', price: 90, desc: 'Nasi gurih kaldu ayam dan rempah, Ayam Pekcamke, Kuah Kaldu Bening', emoji: '🍗' },
      { id: 80, name: 'Nasi Hainam Kombinasi', price: 100, desc: 'Nasi gurih, Ayam Pekcamke + Ayam Goreng, Kuah Kaldu Bening', emoji: '🍗' },
      { id: 51, name: 'Nasi Goreng Ayam + Telor', price: 100, desc: 'Nasi goreng khas Indonesia — Topping Ayam + Telur (Ceplok/Dadar/Rebus)', emoji: '🍳' },
    ]
  },
  {
    id: 'mie', name: 'Aneka Mie', emoji: '🍜',
    items: [
      { id: 4,  name: 'Mie Ayam', price: 100, desc: 'Mi kuning khas Indonesia — ayam berbumbu kecap, sawi rebus, kuah kaldu gurih', emoji: '🍜' },
      { id: 73, name: 'Indomie Ayam Geprek', price: 100, desc: 'Indomie + Ayam Tepung Geprek + Sambal Khas + Telor', emoji: '🌶️' },
      { id: 81, name: 'Kwetiau Siram', price: 100, desc: 'Mi beras pipih khas Tionghoa-Indonesia — siraman kuah kental gurih', emoji: '🍜' },
      { id: 82, name: 'Kwetiau Crispy', price: 100, desc: 'Kwetiau digoreng renyah — telur setengah matang, ayam gurih, bawang putih crispy', emoji: '🥚' },
      { id: 53, name: 'Mie Gobyos', price: 100, desc: 'Mie dengan minyak cabai pedas + Lumpia Udang', emoji: '🦐' },
      { id: 5,  name: 'Mie Gacoran Level Angel', price: 70, desc: 'Mie tidak pedas — taburan ayam kering + Kerupuk (Tidak Pedas)', emoji: '😇' },
      { id: 6,  name: 'Mie Iblis', price: 70, desc: 'Mie cita rasa pedas-manis — taburan ayam kering + Kerupuk', emoji: '😈' },
      { id: 7,  name: 'Mie Gacoran Level 1', price: 70, desc: 'Mie pedas gurih — ayam kering + Kerupuk', emoji: '🔥' },
      { id: 8,  name: 'Mie Gacoran Level 2', price: 70, desc: 'Mie pedas gurih — ayam kering + Kerupuk', emoji: '🔥' },
      { id: 9,  name: 'Mie Gacoran Level 3', price: 70, desc: 'Mie pedas gurih — ayam kering + Kerupuk', emoji: '🔥' },
      { id: 10, name: 'Mie Gacoran Level 4', price: 70, desc: 'Mie pedas gurih — ayam kering + Kerupuk', emoji: '🔥' },
      { id: 11, name: 'Mie Gacoran Level 5', price: 70, desc: 'Mie pedas gurih — ayam kering + Kerupuk', emoji: '🔥' },
      { id: 12, name: 'Mie Gacoran Jumbo Level 1', price: 100, desc: 'Porsi Besar — Mie pedas gurih + ayam kering + Kerupuk', emoji: '💪' },
      { id: 13, name: 'Mie Gacoran Jumbo Level 2', price: 100, desc: 'Porsi Besar — Mie pedas gurih + ayam kering + Kerupuk', emoji: '💪' },
      { id: 14, name: 'Mie Gacoran Jumbo Level 3', price: 100, desc: 'Porsi Besar — Mie pedas gurih + ayam kering + Kerupuk', emoji: '💪' },
      { id: 15, name: 'Mie Gacoran Jumbo Level 4', price: 100, desc: 'Porsi Besar — Mie pedas gurih + ayam kering + Kerupuk', emoji: '💪' },
      { id: 16, name: 'Mie Gacoran Jumbo Level 5', price: 100, desc: 'Porsi Besar — Mie pedas gurih + ayam kering + Kerupuk', emoji: '💪' },
      { id: 17, name: 'Mie Gacoran Lv 1 + Udang Keju', price: 100, desc: 'Mie pedas gurih + ayam kering + Kerupuk + Udang Keju', emoji: '🦐' },
      { id: 18, name: 'Mie Gacoran Lv 2 + Udang Keju', price: 100, desc: 'Mie pedas gurih + ayam kering + Kerupuk + Udang Keju', emoji: '🦐' },
      { id: 19, name: 'Mie Gacoran Lv 3 + Udang Keju', price: 100, desc: 'Mie pedas gurih + ayam kering + Kerupuk + Udang Keju', emoji: '🦐' },
      { id: 20, name: 'Mie Gacoran Lv 4 + Udang Keju', price: 100, desc: 'Mie pedas gurih + ayam kering + Kerupuk + Udang Keju', emoji: '🦐' },
      { id: 21, name: 'Mie Gacoran Lv 5 + Udang Keju', price: 100, desc: 'Mie pedas gurih + ayam kering + Kerupuk + Udang Keju', emoji: '🦐' },
    ]
  },
  {
    id: 'minuman', name: 'Minuman', emoji: '☕',
    items: [
      { id: 22, name: 'Sup Buah Segar', price: 90, desc: 'Aneka buah segar, jelly, sirup, susu kental manis, susu evaporasi, es batu', emoji: '🍹' },
      { id: 23, name: 'Americano', price: 45, desc: '2 shot espresso fresh + air — bersih, kuat, klasik', emoji: '☕' },
      { id: 24, name: 'Cappuccino', price: 55, desc: '2 shot espresso fresh + Fresh Milk', emoji: '☕' },
      { id: 25, name: 'Caffe Latte', price: 55, desc: '1 shot espresso fresh + Fresh Milk', emoji: '☕' },
      { id: 26, name: 'Moccacino', price: 55, desc: '1 shot espresso + Fresh Milk + Coklat', emoji: '☕' },
      { id: 27, name: 'Vietnamese Coffee', price: 55, desc: 'Robusta tetes metode Vietnam drip + susu kental manis', emoji: '🫖' },
      { id: 62, name: 'Caramel Coffee', price: 60, desc: 'Kopi fresh + caramel + susu fresh', emoji: '☕' },
      { id: 65, name: 'Americano Honey Lemon', price: 60, desc: 'Kopi fresh + madu + lemon segar', emoji: '🍋' },
      { id: 60, name: 'Strawberry Honey Latte', price: 60, desc: 'Kopi fresh + madu + strawberry segar', emoji: '🍓' },
      { id: 61, name: 'Strawberry Tea', price: 60, desc: 'Teh dengan flavour strawberry segar', emoji: '🍓' },
      { id: 64, name: 'Lemon Tea', price: 60, desc: 'Teh dengan flavour lemon segar', emoji: '🍋' },
      { id: 69, name: 'Thai Milk Tea', price: 60, desc: 'Teh hitam khas Thailand + susu kental manis + susu evaporasi', emoji: '🧋' },
      { id: 66, name: 'Choco Caramel', price: 60, desc: 'Coklat + caramel + susu segar', emoji: '🍫' },
      { id: 67, name: 'Taro', price: 60, desc: 'Susu segar + taro manis', emoji: '🟣' },
      { id: 68, name: 'Chocolate', price: 60, desc: 'Susu segar + coklat premium', emoji: '🍫' },
      { id: 77, name: 'Lemon Squash', price: 60, desc: 'Air soda + perasan lemon fresh', emoji: '🍋' },
      { id: 59, name: 'Josua', price: 55, desc: 'Extrajoss + susu', emoji: '⚡' },
      { id: 70, name: 'Ice Tea', price: 20, desc: 'Es teh segar', emoji: '🧊' },
      { id: 71, name: 'Mineral Water (Angkor Puro)', price: 20, desc: 'Air mineral botol', emoji: '💧' },
    ]
  },
  {
    id: 'kulkul', name: 'Es Kul-Kul', emoji: '🍡',
    items: [
      { id: 33, name: 'Es Kul-Kul Pisang', price: 20, desc: 'Pisang segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍌' },
      { id: 34, name: 'Es Kul-Kul Buah Naga', price: 20, desc: 'Buah naga segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍡' },
      { id: 35, name: 'Es Kul-Kul Melon', price: 20, desc: 'Melon segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍈' },
      { id: 36, name: 'Es Kul-Kul Semangka', price: 20, desc: 'Semangka segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍉' },
      { id: 37, name: 'Es Kul-Kul Nanas', price: 20, desc: 'Nanas segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍍' },
      { id: 38, name: 'Es Kul-Kul Nangka', price: 20, desc: 'Nangka segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍡' },
      { id: 39, name: 'Es Kul-Kul Anggur', price: 20, desc: 'Anggur segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍇' },
      { id: 52, name: 'Es Kul-Kul Strawberry', price: 20, desc: 'Strawberry segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🍓' },
      { id: 40, name: 'Es Kul-Kul Mangga', price: 20, desc: 'Mangga segar dibekukan, dilapisi coklat cair + berbagai taburan', emoji: '🥭' },
    ]
  },
  {
    id: 'cemilan', name: 'Cemilan', emoji: '🍢',
    items: [
      { id: 75, name: 'Cilok Bumbu Kacang', price: 80, desc: 'Bakso aci khas Jawa Barat, disajikan dengan bumbu kacang gurih', emoji: '🟤' },
      { id: 85, name: 'Tahu Walek', price: 100, desc: 'Tahu goreng renyah diisi adonan gurih, digoreng ulang crispy, disajikan dengan sambal pedas', emoji: '🍢' },
      { id: 78, name: 'Keripik Pisang Coklat', price: 100, desc: 'Keripik pisang dengan balutan coklat premium', emoji: '🍫' },
      { id: 76, name: 'Siomay Bandung', price: 100, desc: 'Pangsit ayam kukus, telur, kentang, kol, tahu, pare — disajikan bumbu kacang', emoji: '🥟' },
      { id: 63, name: 'Cakue Udang', price: 100, desc: 'Gorengan renyah dengan topping adonan ayam dan udang', emoji: '🦐' },
      { id: 57, name: 'Pisang Lava', price: 70, desc: 'Pisang dibalut kulit lumpia, isi coklat/keju, digoreng garing, disiram coklat/mocha/vanilla lumer', emoji: '🍌' },
      { id: 56, name: 'Tahu Bakso', price: 100, desc: 'Tahu berisi adonan bakso dikukus, dengan taburan topping', emoji: '🥢' },
      { id: 58, name: 'Bola Ubi Siram', price: 60, desc: 'Ubi dibentuk bulat digoreng, disiram coklat lumer', emoji: '🍠' },
      { id: 41, name: 'Udang Keju', price: 100, desc: 'Udang + ayam segar dibalut adonan lembut, luar renyah, keju lumer di tengah', emoji: '🦐' },
      { id: 42, name: 'Dimsum Goreng Lumer', price: 100, desc: 'Dimsum ayam viral — lembut di dalam, renyah di luar, keju lumer di tengah', emoji: '🥟' },
      { id: 43, name: 'Citung', price: 60, desc: 'Adonan aci isi ayam berbentuk paha, dilapisi tepung panir', emoji: '🍗' },
      { id: 54, name: 'Lumpia Udang', price: 100, desc: 'Udang + ayam dibalut kulit tahu tipis, digoreng hingga renyah', emoji: '🦐' },
      { id: 44, name: 'Cilok Kuah Pedas', price: 70, desc: 'Bakso aci khas Jawa Barat, disajikan dengan kuah pedas asin gurih', emoji: '🌶️' },
    ]
  },
];
