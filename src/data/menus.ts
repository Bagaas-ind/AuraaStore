import type { Brand } from './outlets'
export type MenuItem = { id:string; brand:Brand; name:string; category:string; price:number; description:string; image:string; popular?:boolean }
const drinkArt = (name:string, category:string) => {
  const n=name.toLowerCase();
  const liquid=n.includes('matcha')?'#78a978':(n.includes('choco')||n.includes('milo'))?'#79503f':(n.includes('aren')||n.includes('caramel')||n.includes('butterscotch'))?'#b77a45':'#a66c4d';
  const food=category==='Makanan';
  const art=food
    ? '<ellipse cx="300" cy="320" rx="170" ry="24" fill="#7899b8" opacity=".2"/><path d="M155 275Q155 150 300 145Q445 150 445 275Q410 335 300 335Q190 335 155 275Z" fill="#c88b4e"/><path d="M190 265Q190 185 300 180Q410 185 410 265Q375 300 300 300Q225 300 190 265Z" fill="#f5d9a9"/><circle cx="300" cy="242" r="35" fill="#eaf3fc"/><path d="M190 225Q230 155 300 175Q365 150 410 225" fill="none" stroke="#fff1d6" stroke-width="18" stroke-linecap="round"/>'
    : '<ellipse cx="300" cy="350" rx="125" ry="18" fill="#426b91" opacity=".18"/><path d="M205 120h190l-22 220q-73 25-146 0z" fill="#fff" opacity=".8"/><path d="M218 160h164l-18 170q-64 22-128 0z" fill="'+liquid+'"/><path d="M218 160q82 20 164 0l-3 25q-80 20-158 0z" fill="#f5e2c9"/><path d="M285 120l16-60 18 5-16 60" fill="#fff" stroke="#9dbbd7" stroke-width="7"/>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#eff7ff"/><stop offset="1" stop-color="#cfe5fb"/></linearGradient></defs><rect width="600" height="420" rx="32" fill="url(#b)"/><circle cx="470" cy="80" r="90" fill="#fff" opacity=".5"/>'+art+'<text x="300" y="395" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#38658f">'+(food?'FRESH BAKED':n.includes('matcha')?'MATCHA SERIES':n.includes('choco')?'CHOCOLATE SERIES':'COFFEE SERIES')+'</text></svg>';
  return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
};
export const MENUS: MenuItem[] = [
  {id:'kk-mantan',brand:'Kopi Kenangan',name:'Kopi Kenangan Mantan',category:'Kopi',price:22000,description:'Espresso, susu segar, dan gula aren. Harga referensi katalog publik.',image:drinkArt('Kopi Kenangan Mantan','Kopi'),popular:true},
  {id:'kk-hazelnut',brand:'Kopi Kenangan',name:'Hazelnut Latte',category:'Kopi',price:28000,description:'Espresso dan susu dengan sentuhan hazelnut.',image:drinkArt('Hazelnut Latte','Kopi'),popular:true},
  {id:'kk-butterscotch',brand:'Kopi Kenangan',name:'Butterscotch Sea Salt Latte',category:'Kopi',price:27000,description:'Latte butterscotch dengan sea salt. Harga referensi katalog publik.',image:drinkArt('Butterscotch Sea Salt Latte','Kopi'),popular:true},
  {id:'kk-spanish',brand:'Kopi Kenangan',name:'Spanish Latte',category:'Kopi',price:21000,description:'Espresso berpadu susu creamy. Harga referensi katalog publik.',image:drinkArt('Spanish Latte','Kopi')},
  {id:'kk-americano',brand:'Kopi Kenangan',name:'Honey Macchiato Cream Americano',category:'Kopi',price:21000,description:'Americano dengan sentuhan madu dan cream. Harga referensi katalog publik.',image:drinkArt('Honey Macchiato Cream Americano','Kopi')},
  {id:'kk-matcha',brand:'Kopi Kenangan',name:'Matcha Latte',category:'Non-Kopi',price:28000,description:'Matcha dengan susu yang lembut. Harga referensi katalog publik.',image:drinkArt('Matcha Latte','Non-Kopi')},
  {id:'kk-choco',brand:'Kopi Kenangan',name:'Signature Chocolate',category:'Non-Kopi',price:23000,description:'Minuman cokelat creamy.',image:drinkArt('Signature Chocolate','Non-Kopi')},
  {id:'kk-tea',brand:'Kopi Kenangan',name:'Lemon Black Tea',category:'Non-Kopi',price:19000,description:'Teh hitam segar dengan lemon.',image:drinkArt('Lemon Black Tea','Non-Kopi')},
  {id:'kk-croissant',brand:'Kopi Kenangan',name:'Chocolate Croissant',category:'Makanan',price:21000,description:'Pastry renyah dengan isian cokelat.',image:drinkArt('Chocolate Croissant','Makanan')},
  {id:'kk-donut',brand:'Kopi Kenangan',name:'Sugar Donut',category:'Makanan',price:12000,description:'Donat tabur gula.',image:drinkArt('Sugar Donut','Makanan')},
  {id:'fore-americano',brand:'Fore Coffee',name:'Iced Americano',category:'Kopi',price:23000,description:'Espresso dan air dengan karakter kopi yang clean.',image:drinkArt('Iced Americano','Kopi'),popular:true},
  {id:'fore-aren',brand:'Fore Coffee',name:'Iced Aren Latte',category:'Kopi',price:29000,description:'Espresso dengan manis alami gula aren.',image:drinkArt('Iced Aren Latte','Kopi'),popular:true},
  {id:'fore-butterscotch',brand:'Fore Coffee',name:'Iced Butterscotch Sea Salt Latte',category:'Kopi',price:33000,description:'Butterscotch latte dengan topping sea salt cream.',image:drinkArt('Iced Butterscotch Sea Salt Latte','Kopi'),popular:true},
  {id:'fore-pandan',brand:'Fore Coffee',name:'Iced Pandan Latte',category:'Kopi',price:29000,description:'Latte dengan aroma pandan.',image:drinkArt('Iced Pandan Latte','Kopi')},
  {id:'fore-salted-spanish',brand:'Fore Coffee',name:'Iced Salted Spanish Latte',category:'Kopi',price:27000,description:'Spanish latte dengan twist manis dan gurih.',image:drinkArt('Iced Salted Spanish Latte','Kopi')},
  {id:'fore-matcha',brand:'Fore Coffee',name:'Iced Matcha Green Tea',category:'Non-Kopi',price:34000,description:'Matcha creamy dengan susu.',image:drinkArt('Iced Matcha Green Tea','Non-Kopi')},
  {id:'fore-dark-choco',brand:'Fore Coffee',name:'Iced Dark Chocolate',category:'Non-Kopi',price:34000,description:'Cokelat hitam dan susu.',image:drinkArt('Iced Dark Chocolate','Non-Kopi')},
  {id:'fore-milo',brand:'Fore Coffee',name:'Iced Classic Milo',category:'Non-Kopi',price:25000,description:'Minuman malt cokelat creamy.',image:drinkArt('Iced Classic Milo','Non-Kopi')},
  {id:'fore-croissant',brand:'Fore Coffee',name:'Butter Croissant',category:'Makanan',price:24000,description:'Pastry berlapis dengan aroma butter.',image:drinkArt('Butter Croissant','Makanan')},
  {id:'fore-roll',brand:'Fore Coffee',name:'Roll Cake Cheese Pandan',category:'Makanan',price:27000,description:'Roll cake pandan dengan vanilla cream dan keju.',image:drinkArt('Roll Cake Cheese Pandan','Makanan')},
  {id:'tomoro-oat',brand:'Tomoro Coffee',name:'TOMORO Oat Latte',category:'Kopi',price:29000,description:'Espresso dan oat milk; harga indikatif untuk demo, cek harga outlet.',image:drinkArt('TOMORO Oat Latte','Kopi'),popular:true},
  {id:'tomoro-americano',brand:'Tomoro Coffee',name:'Iced Americano',category:'Kopi',price:20000,description:'Kopi espresso dingin; harga indikatif untuk demo, cek harga outlet.',image:drinkArt('Iced Americano','Kopi')},
  {id:'tomoro-matcha',brand:'Tomoro Coffee',name:'Matcha Latte',category:'Non-Kopi',price:28000,description:'Minuman matcha; harga indikatif untuk demo, cek harga outlet.',image:drinkArt('Matcha Latte','Non-Kopi')}
]
