import type { Brand } from './outlets'
export type MenuItem = { id:string; brand:Brand; name:string; category:string; price:number; description:string; image:string; sourceUrl?:string; popular?:boolean }
const drinkArt = (name:string, category:string) => {
  const n=name.toLowerCase();
  const photo = category==='Makanan' ? 'photo-1555507036-ab1f4038808a' : n.includes('matcha') ? 'photo-1515823064-d6e0c04616a7' : (n.includes('choco')||n.includes('milo')) ? 'photo-1517701604599-bb29b565090c' : n.includes('americano') ? 'photo-1517701550927-30cf4ba1dba5' : (n.includes('aren')||n.includes('latte')||n.includes('butterscotch')) ? 'photo-1461023058943-07fcbe16d735' : 'photo-1509042239860-f550ce710b93';
  return 'https://images.unsplash.com/'+photo+'?auto=format&fit=crop&w=900&q=85';
};
export const MENU_SOURCES = { 'Kopi Kenangan': 'https://kenanganglobal.com/id/menu', 'Fore Coffee': 'https://fore.coffee/menu/', 'Tomoro Coffee': 'https://tomoro-coffee.com/' } as const;
export const MENUS: MenuItem[] = [
  {id:'kk-mantan',brand:'Kopi Kenangan',name:'Kopi Kenangan Mantan',category:'Kopi',price:22000,description:'Espresso, susu segar, dan gula aren. Harga referensi katalog publik.',image:drinkArt('Kopi Kenangan Mantan','Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan'],popular:true},
  {id:'kk-hazelnut',brand:'Kopi Kenangan',name:'Hazelnut Latte',category:'Kopi',price:28000,description:'Espresso dan susu dengan sentuhan hazelnut.',image:drinkArt('Hazelnut Latte','Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan'],popular:true},
  {id:'kk-butterscotch',brand:'Kopi Kenangan',name:'Butterscotch Sea Salt Latte',category:'Kopi',price:27000,description:'Latte butterscotch dengan sea salt. Harga referensi katalog publik.',image:drinkArt('Butterscotch Sea Salt Latte','Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan'],popular:true},
  {id:'kk-spanish',brand:'Kopi Kenangan',name:'Spanish Latte',category:'Kopi',price:21000,description:'Espresso berpadu susu creamy. Harga referensi katalog publik.',image:drinkArt('Spanish Latte','Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan']},
  {id:'kk-americano',brand:'Kopi Kenangan',name:'Honey Macchiato Cream Americano',category:'Kopi',price:21000,description:'Americano dengan sentuhan madu dan cream. Harga referensi katalog publik.',image:drinkArt('Honey Macchiato Cream Americano','Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan']},
  {id:'kk-matcha',brand:'Kopi Kenangan',name:'Matcha Latte',category:'Non-Kopi',price:28000,description:'Matcha dengan susu yang lembut. Harga referensi katalog publik.',image:drinkArt('Matcha Latte','Non-Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan']},
  {id:'kk-choco',brand:'Kopi Kenangan',name:'Signature Chocolate',category:'Non-Kopi',price:23000,description:'Minuman cokelat creamy.',image:drinkArt('Signature Chocolate','Non-Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan']},
  {id:'kk-tea',brand:'Kopi Kenangan',name:'Lemon Black Tea',category:'Non-Kopi',price:19000,description:'Teh hitam segar dengan lemon.',image:drinkArt('Lemon Black Tea','Non-Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan']},
  {id:'kk-croissant',brand:'Kopi Kenangan',name:'Chocolate Croissant',category:'Makanan',price:21000,description:'Pastry renyah dengan isian cokelat.',image:drinkArt('Chocolate Croissant','Makanan')},
  {id:'kk-donut',brand:'Kopi Kenangan',name:'Sugar Donut',category:'Makanan',price:12000,description:'Donat tabur gula.',image:drinkArt('Sugar Donut','Makanan')},
  {id:'fore-americano',brand:'Fore Coffee',name:'Iced Americano',category:'Kopi',price:23000,description:'Espresso dan air dengan karakter kopi yang clean.',image:drinkArt('Iced Americano','Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee'],popular:true},
  {id:'fore-aren',brand:'Fore Coffee',name:'Iced Aren Latte',category:'Kopi',price:29000,description:'Espresso dengan manis alami gula aren.',image:drinkArt('Iced Aren Latte','Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee'],popular:true},
  {id:'fore-butterscotch',brand:'Fore Coffee',name:'Iced Butterscotch Sea Salt Latte',category:'Kopi',price:33000,description:'Butterscotch latte dengan topping sea salt cream.',image:drinkArt('Iced Butterscotch Sea Salt Latte','Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee'],popular:true},
  {id:'fore-pandan',brand:'Fore Coffee',name:'Iced Pandan Latte',category:'Kopi',price:29000,description:'Latte dengan aroma pandan.',image:drinkArt('Iced Pandan Latte','Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee']},
  {id:'fore-salted-spanish',brand:'Fore Coffee',name:'Iced Salted Spanish Latte',category:'Kopi',price:27000,description:'Spanish latte dengan twist manis dan gurih.',image:drinkArt('Iced Salted Spanish Latte','Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee']},
  {id:'fore-matcha',brand:'Fore Coffee',name:'Iced Matcha Green Tea',category:'Non-Kopi',price:34000,description:'Matcha creamy dengan susu.',image:drinkArt('Iced Matcha Green Tea','Non-Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee']},
  {id:'fore-dark-choco',brand:'Fore Coffee',name:'Iced Dark Chocolate',category:'Non-Kopi',price:34000,description:'Cokelat hitam dan susu.',image:drinkArt('Iced Dark Chocolate','Non-Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee']},
  {id:'fore-milo',brand:'Fore Coffee',name:'Iced Classic Milo',category:'Non-Kopi',price:25000,description:'Minuman malt cokelat creamy.',image:drinkArt('Iced Classic Milo','Non-Kopi'),sourceUrl:MENU_SOURCES['Fore Coffee']},
  {id:'fore-croissant',brand:'Fore Coffee',name:'Butter Croissant',category:'Makanan',price:24000,description:'Pastry berlapis dengan aroma butter.',image:drinkArt('Butter Croissant','Makanan')},
  {id:'fore-roll',brand:'Fore Coffee',name:'Roll Cake Cheese Pandan',category:'Makanan',price:27000,description:'Roll cake pandan dengan vanilla cream dan keju.',image:drinkArt('Roll Cake Cheese Pandan','Makanan')},
  {id:'tomoro-oat',brand:'Tomoro Coffee',name:'TOMORO Oat Latte',category:'Kopi',price:29000,description:'Espresso dan oat milk; harga indikatif untuk demo, cek harga outlet.',image:drinkArt('TOMORO Oat Latte','Kopi'),popular:true},
  {id:'tomoro-americano',brand:'Tomoro Coffee',name:'Iced Americano',category:'Kopi',price:20000,description:'Kopi espresso dingin; harga indikatif untuk demo, cek harga outlet.',image:drinkArt('Iced Americano','Kopi')},
  {id:'tomoro-matcha',brand:'Tomoro Coffee',name:'Matcha Latte',category:'Non-Kopi',price:28000,description:'Minuman matcha; harga indikatif untuk demo, cek harga outlet.',image:drinkArt('Matcha Latte','Non-Kopi'),sourceUrl:MENU_SOURCES['Kopi Kenangan']}
]
