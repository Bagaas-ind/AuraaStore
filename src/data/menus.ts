import type { Brand } from './outlets'
export type MenuItem = { id:string; brand:Brand; name:string; category:string; price:number; description:string; image:string; popular?:boolean }
const img = (id:string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`
export const MENUS: MenuItem[] = [
  {id:'kk-mantan',brand:'Kopi Kenangan',name:'Kopi Kenangan Mantan',category:'Kopi',price:27000,description:'Kopi susu gula aren khas Kopi Kenangan.',image:'',popular:true},
  {id:'kk-hazelnut',brand:'Kopi Kenangan',name:'Hazelnut Latte',category:'Kopi',price:28000,description:'Espresso dan susu dengan sentuhan hazelnut.',image:'',popular:true},
  {id:'kk-butterscotch',brand:'Kopi Kenangan',name:'Butterscotch Sea Salt Latte',category:'Kopi',price:27000,description:'Latte dengan rasa butterscotch dan sea salt.',image:'',popular:true},
  {id:'kk-spanish',brand:'Kopi Kenangan',name:'Spanish Latte',category:'Kopi',price:21000,description:'Espresso berpadu susu creamy.',image:''},
  {id:'kk-americano',brand:'Kopi Kenangan',name:'Honey Macchiato Cream Americano',category:'Kopi',price:21000,description:'Americano dengan sentuhan madu dan cream.',image:''},
  {id:'kk-matcha',brand:'Kopi Kenangan',name:'Matcha Latte',category:'Non-Kopi',price:27000,description:'Matcha dengan susu yang lembut.',image:''},
  {id:'kk-choco',brand:'Kopi Kenangan',name:'Signature Chocolate',category:'Non-Kopi',price:23000,description:'Minuman cokelat creamy.',image:''},
  {id:'kk-tea',brand:'Kopi Kenangan',name:'Lemon Black Tea',category:'Non-Kopi',price:19000,description:'Teh hitam segar dengan lemon.',image:''},
  {id:'kk-croissant',brand:'Kopi Kenangan',name:'Chocolate Croissant',category:'Makanan',price:21000,description:'Pastry renyah dengan isian cokelat.',image:''},
  {id:'kk-donut',brand:'Kopi Kenangan',name:'Sugar Donut',category:'Makanan',price:12000,description:'Donat tabur gula.',image:''},
  {id:'fore-americano',brand:'Fore Coffee',name:'Iced Americano',category:'Kopi',price:23000,description:'Espresso dan air dengan karakter kopi yang clean.',image:'',popular:true},
  {id:'fore-aren',brand:'Fore Coffee',name:'Iced Aren Latte',category:'Kopi',price:29000,description:'Espresso dengan manis alami gula aren.',image:'',popular:true},
  {id:'fore-butterscotch',brand:'Fore Coffee',name:'Iced Butterscotch Sea Salt Latte',category:'Kopi',price:33000,description:'Butterscotch latte dengan topping sea salt cream.',image:'',popular:true},
  {id:'fore-pandan',brand:'Fore Coffee',name:'Iced Pandan Latte',category:'Kopi',price:29000,description:'Latte dengan aroma pandan.',image:''},
  {id:'fore-salted-spanish',brand:'Fore Coffee',name:'Iced Salted Spanish Latte',category:'Kopi',price:27000,description:'Spanish latte dengan twist manis dan gurih.',image:''},
  {id:'fore-matcha',brand:'Fore Coffee',name:'Iced Matcha Green Tea',category:'Non-Kopi',price:34000,description:'Matcha creamy dengan susu.',image:''},
  {id:'fore-dark-choco',brand:'Fore Coffee',name:'Iced Dark Chocolate',category:'Non-Kopi',price:34000,description:'Cokelat hitam dan susu.',image:''},
  {id:'fore-milo',brand:'Fore Coffee',name:'Iced Classic Milo',category:'Non-Kopi',price:25000,description:'Minuman malt cokelat creamy.',image:''},
  {id:'fore-croissant',brand:'Fore Coffee',name:'Butter Croissant',category:'Makanan',price:24000,description:'Pastry berlapis dengan aroma butter.',image:''},
  {id:'fore-roll',brand:'Fore Coffee',name:'Roll Cake Cheese Pandan',category:'Makanan',price:27000,description:'Roll cake pandan dengan vanilla cream dan keju.',image:''},
  {id:'tomoro-oat',brand:'Tomoro Coffee',name:'TOMORO Oat Latte',category:'Kopi',price:29000,description:'Espresso dan oat milk; harga indikatif untuk demo, cek harga outlet.',image:'',popular:true},
  {id:'tomoro-americano',brand:'Tomoro Coffee',name:'Iced Americano',category:'Kopi',price:20000,description:'Kopi espresso dingin; harga indikatif untuk demo, cek harga outlet.',image:''},
  {id:'tomoro-matcha',brand:'Tomoro Coffee',name:'Matcha Latte',category:'Non-Kopi',price:28000,description:'Minuman matcha; harga indikatif untuk demo, cek harga outlet.',image:''}
]
