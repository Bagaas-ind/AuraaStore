import { useEffect, useMemo, useState } from 'react'
import { Coffee, MapPin, Navigation, Search, ShoppingBag, Home, Store, CircleHelp, Plus, Minus, X, ArrowRight, Clock3, LocateFixed, CheckCircle2, MessageCircle, ChevronRight, SlidersHorizontal, Heart, ArrowLeft } from 'lucide-react'
import { OUTLETS, type Outlet, type Region, type Brand } from './data/outlets'
import { MENUS, type MenuItem } from './data/menus'
import { STORE_CONFIG } from './data/config'

type CartLine = { key:string; item:MenuItem; qty:number; size:string; temperature:string; sugar:string; ice:string; note:string }
type Tab = 'home'|'outlets'|'cart'|'how'
const money = (n:number) => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n)
const distance = (a:number,b:number,c:number,d:number) => {
  const r = 6371, rad = (x:number) => x*Math.PI/180
  const x = Math.sin(rad(c-a)/2)**2 + Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(rad(d-b)/2)**2
  return 2*r*Math.asin(Math.sqrt(x))
}
const openNow = (o:Outlet) => {
  const now = new Date(), mins = now.getHours()*60+now.getMinutes()
  const [oh,om]=o.open.split(':').map(Number), [ch,cm]=o.close.split(':').map(Number)
  const start=oh*60+om, end=ch*60+cm
  const open = end < start ? mins>=start || mins<end : mins>=start && mins<end
  const remaining = end < start ? ((mins<end ? end+1440 : end)-mins) : end-mins
  return {open, orderable:open && remaining>STORE_CONFIG.closingBufferMinutes, remaining}
}
const defaultPrefs = {size:'Regular',temperature:'Ice',sugar:'Normal',ice:'Normal',note:''}

export default function App(){
  const [tab,setTab]=useState<Tab>('home')
  const [brand,setBrand]=useState<Brand>('Kopi Kenangan')
  const [region,setRegion]=useState<Region>('Kota Tangerang')
  const [selected,setSelected]=useState<Outlet|null>(null)
  const [coords,setCoords]=useState<{lat:number;lng:number}|null>(null)
  const [gps,setGps]=useState<'loading'|'active'|'denied'|'unsupported'>('loading')
  const [gpsMessage,setGpsMessage]=useState('Mencari lokasi kamu...')
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('Semua')
  const [cart,setCart]=useState<CartLine[]>(()=>{try{return JSON.parse(localStorage.getItem('auraa-cart')||'[]')}catch{return []}})
  const [custom,setCustom]=useState<MenuItem|null>(null)
  const [prefs,setPrefs]=useState(defaultPrefs)
  const [customer,setCustomer]=useState('')
  const [pickup,setPickup]=useState('Ambil sendiri di kasir')
  const [generalNote,setGeneralNote]=useState('')
  const [toast,setToast]=useState('')
  const [favorites,setFavorites]=useState<string[]>([])
  useEffect(()=>{localStorage.setItem('auraa-cart',JSON.stringify(cart))},[cart])
  useEffect(()=>{
    if(!navigator.geolocation){setGps('unsupported');setGpsMessage('Browser tidak mendukung GPS. Pilih outlet secara manual.');return}
    navigator.geolocation.getCurrentPosition(p=>{setCoords({lat:p.coords.latitude,lng:p.coords.longitude});setGps('active');setGpsMessage('Lokasi GPS aktif — outlet terdekat diurutkan untukmu.')},e=>{setGps('denied');setGpsMessage(e.code===1?'Izin lokasi belum diberikan. Kamu tetap bisa memilih outlet manual.':'Lokasi belum bisa dideteksi. Pilih outlet secara manual.')},{enableHighAccuracy:true,timeout:12000,maximumAge:60000})
  },[])
  const notify=(s:string)=>{setToast(s);setTimeout(()=>setToast(''),2600)}
  const outlets=useMemo(()=>OUTLETS.filter(o=>o.brand===brand&&o.region===region).map(o=>({...o,km:coords&&o.lat!==undefined&&o.lng!==undefined?distance(coords.lat,coords.lng,o.lat,o.lng):null})).sort((a,b)=>a.km===null?0:b.km===null?0:a.km-b.km),[brand,region,coords])
  const products=useMemo(()=>MENUS.filter(m=>m.brand===brand&&(category==='Semua'||m.category===category)&&m.name.toLowerCase().includes(query.toLowerCase())),[brand,category,query])
  const totalQty=cart.reduce((s,l)=>s+l.qty,0), total=cart.reduce((s,l)=>s+l.qty*l.item.price,0)
  const addLine=()=>{if(!custom)return;const key=[custom.id,prefs.size,prefs.temperature,prefs.sugar,prefs.ice,prefs.note].join('|');setCart(prev=>{const found=prev.find(l=>l.key===key);return found?prev.map(l=>l.key===key?{...l,qty:l.qty+1}:l):[...prev,{key,item:custom,qty:1,...prefs}]});setCustom(null);setPrefs(defaultPrefs);notify('Menu ditambahkan ke keranjang')}
  const changeQty=(key:string,delta:number)=>setCart(prev=>prev.map(l=>l.key===key?{...l,qty:l.qty+delta}:l).filter(l=>l.qty>0))
  const chooseOutlet=(o:Outlet)=>{const st=openNow(o);if(!st.orderable){notify(st.open?'Pemesanan outlet ditutup 30 menit sebelum jam tutup.':'Outlet sedang tutup.');return}setSelected(o);setTab('home');notify('Outlet dipilih')}
  const checkout=()=>{
    if(!customer.trim()){notify('Isi nama pemesan terlebih dahulu');return}
    if(!selected){notify('Pilih outlet terlebih dahulu');setTab('outlets');return}
    if(totalQty<STORE_CONFIG.minimumOrder){notify(`Minimal pesanan ${STORE_CONFIG.minimumOrder} cup`);return}
    if(!STORE_CONFIG.whatsappNumber){notify('Nomor WhatsApp admin belum diatur. Hubungi admin untuk demo.');return}
    const lines=cart.map((l,i)=>`${i+1}. ${l.item.name} x${l.qty}\n   ${l.size} • ${l.temperature} • Gula ${l.sugar} • Es ${l.ice}${l.note?`\n   Catatan: ${l.note}`:''} — ${money(l.item.price*l.qty)}`).join('\n')
    const distText=coords&&selected.lat!==undefined&&selected.lng!==undefined?`${distance(coords.lat,coords.lng,selected.lat,selected.lng).toFixed(1)} km`:'Tidak tersedia'
    const text=`Halo Admin ${STORE_CONFIG.businessName}, saya ingin order:\n\nNama: ${customer}\nBrand: ${brand}\nOutlet: ${selected.name}\nAlamat: ${selected.address}\nJarak: ${distText}\nPengambilan: ${pickup}\n\n${lines}\n\nTotal estimasi: ${money(total)}\nCatatan umum: ${generalNote||'-'}\n\nMohon konfirmasi ketersediaan dan total akhir.`
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer')
  }
  const kmText=(km:number|null)=>km===null?'GPS belum aktif':km<1?`${Math.round(km*1000)} m`:`${km.toFixed(1)} km`
  const outletImageFallback=''
  return <div className="app-shell">
    <header className="topbar"><button className="brand-lockup" onClick={()=>setTab('home')}><span className="brand-icon"><Coffee size={21}/></span><span><b>Auraa<span>Store</span></b><small>COFFEE ORDER MADE EASY</small></span></button><button className="location-pill" onClick={()=>setTab('outlets')}><MapPin size={15}/><span>{selected?.name||'Pilih outlet'}</span><ChevronRight size={14}/></button></header>
    <main className="main">
      {tab==='home'&&<><section className="hero">
        <div className="hero-top"><span className="eyebrow"><span className="live-dot"/> AURAASTORE • COFFEE CONCIERGE</span><span className="hero-spark">✳</span></div>
        <h1>Selamat datang di<br/><em>AuraaStore!</em></h1><h2 className="hero-question">Hari ini mau pesan apa?</h2><p>Temukan kopi favorit, pilih outlet, lalu pesan langsung lewat WhatsApp AuraaStore.</p>
        <div className="hero-bottom"><div className="hero-mini"><span>☕</span><div><b>Beragam kopi favorit</b><small>Kopi Kenangan, Fore, dan lainnya</small></div></div><div className="hero-art"><div className="cup">☕</div><span className="bubble b1">♥</span><span className="bubble b2">✦</span></div></div>
      </section>
      <section className="section"><div className="section-heading"><div><span className="kicker">PILIH FAVORITMU</span><h2>Mau ngopi apa hari ini?</h2></div><span className="step-tag">01 / 03</span></div>
        <div className="brand-grid">{(['Kopi Kenangan','Fore Coffee','Tomoro Coffee'] as Brand[]).map((b,i)=><button key={b} className={`brand-card ${brand===b?'active':''} ${i===1?'fore':i===2?'tomoro':''}`} onClick={()=>{setBrand(b);setSelected(null);setCategory('Semua')}}><span className="brand-photo" style={{backgroundImage:`linear-gradient(0deg,rgba(12,33,66,.5),transparent),url(${['https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=700&q=80'][i]})`}}/><span className="brand-card-copy"><small>{i===0?'KOPI SUSU & SIGNATURE':i===1?'SPECIALTY COFFEE':'COFFEE TO GO'}</small><b>{b}</b><span>{i===0?'Klasik, manis, selalu pas':i===1?'Freshly brewed, made for you':'Coffee made simple'} <ArrowRight size={14}/></span></span>{brand===b&&<span className="selected-check"><CheckCircle2 size={17}/></span>}</button>)}</div>
      </section>
      <section className="section outlet-preview"><div className="section-heading"><div><span className="kicker">PILIH LOKASI</span><h2>Temukan outlet terdekat</h2></div><button className="text-link" onClick={()=>setTab('outlets')}>Lihat semua <ArrowRight size={15}/></button></div>
        <div className={`gps-banner ${gps==='active'?'gps-on':''}`}><span className="gps-icon"><LocateFixed size={18}/></span><div><b>{gps==='active'?'Lokasi GPS aktif':gps==='loading'?'Mendeteksi lokasi...':'Pilih lokasi secara manual'}</b><small>{gpsMessage}</small></div><button onClick={()=>{setGps('loading');navigator.geolocation?.getCurrentPosition(p=>{setCoords({lat:p.coords.latitude,lng:p.coords.longitude});setGps('active');setGpsMessage('Lokasi GPS aktif — outlet terdekat diurutkan untukmu.')},()=>{setGps('denied');setGpsMessage('GPS tidak tersedia. Silakan pilih wilayah secara manual.')},{enableHighAccuracy:true,timeout:12000})}}><Navigation size={15}/></button></div>
        <div className="region-pills">{(['Kota Tangerang','Kabupaten Tangerang','Kota Tangerang Selatan'] as Region[]).map(r=><button key={r} className={region===r?'chosen':''} onClick={()=>{setRegion(r);setSelected(null)}}>{r.replace('Kota ','').replace('Kabupaten ','')}</button>)}</div>
        {outlets.slice(0,2).map(o=><OutletCard key={o.id} outlet={o} km={o.km} selected={selected?.id===o.id} onSelect={()=>chooseOutlet(o)} imageFallback={outletImageFallback}/>)}
        <button className="wide-outline" onClick={()=>setTab('outlets')}>Jelajahi semua outlet <ArrowRight size={16}/></button>
      </section>
      <section className="section menu-section"><div className="section-heading"><div><span className="kicker">MENU PILIHAN</span><h2>Yang lagi kamu pengen</h2></div><span className="step-tag">02 / 03</span></div>
        {!selected&&<div className="soft-notice"><MapPin size={16}/> Pilih outlet terlebih dahulu. Menu bisa dilihat, pesanan aktif setelah outlet dipilih.</div>}
        <div className="searchbox"><Search size={17}/><input placeholder="Cari kopi favoritmu..." value={query} onChange={e=>setQuery(e.target.value)}/><SlidersHorizontal size={17}/></div>
        <div className="category-row">{['Semua','Kopi','Non-Kopi','Makanan'].map(c=><button key={c} className={category===c?'chosen':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="menu-grid">{products.slice(0,8).map(m=><MenuCard key={m.id} item={m} onAdd={()=>{if(!selected){notify('Pilih outlet sebelum menambahkan menu');setTab('outlets');return}setCustom(m)}} favorite={favorites.includes(m.id)} onFavorite={()=>setFavorites(p=>p.includes(m.id)?p.filter(x=>x!==m.id):[...p,m.id])}/>)}</div>
      </section>
      <section className="bottom-promo"><div><span className="kicker">INFO PROMO & MENU TERBARU</span><h2>Ikuti saluran<br/>WhatsApp AuraaStore</h2><a className="channel-button" href={STORE_CONFIG.whatsappChannelUrl||"#"} target="_blank" rel="noreferrer" onClick={e=>{if(!STORE_CONFIG.whatsappChannelUrl){e.preventDefault();notify("Tautan saluran WhatsApp AuraaStore belum diatur.")}}}><MessageCircle size={16}/> Gabung saluran WhatsApp</a></div><span className="promo-cup">💬</span></section></>}
      {tab==='outlets'&&<><PageTitle kicker="PILIH LOKASI" title="Outlet pilihanmu" desc="Pilih brand dan wilayah untuk menemukan gerai yang sesuai." back={()=>setTab('home')}/><div className="brand-toggle">{(['Kopi Kenangan','Fore Coffee','Tomoro Coffee'] as Brand[]).map(b=><button className={brand===b?'chosen':''} onClick={()=>{setBrand(b);setSelected(null)}}>{b}</button>)}</div><div className="region-pills">{(['Kota Tangerang','Kabupaten Tangerang','Kota Tangerang Selatan'] as Region[]).map(r=><button className={region===r?'chosen':''} onClick={()=>setRegion(r)}>{r}</button>)}</div><div className="gps-banner gps-on"><LocateFixed size={18}/><div><b>{gps==='active'?'GPS aktif':'Lokasi manual'}</b><small>{gpsMessage}</small></div></div>{outlets.map(o=><OutletCard key={o.id} outlet={o} km={o.km} selected={selected?.id===o.id} onSelect={()=>chooseOutlet(o)} imageFallback={outletImageFallback}/>)}</>}
      {tab==='cart'&&<><PageTitle kicker="PESANAN KAMU" title="Keranjang" desc="Periksa kembali racikan kopi sebelum dikirim." back={()=>setTab('home')}/>{cart.length===0?<div className="empty-state"><span>🛍️</span><h3>Keranjang masih kosong</h3><p>Yuk pilih kopi favoritmu dulu.</p><button className="primary-btn" onClick={()=>setTab('home')}>Lihat menu <ArrowRight size={16}/></button></div>:<><div className="cart-outlet">{selected?<><MapPin size={17}/><div><small>OUTLET PILIHAN</small><b>{selected.name}</b><span>{selected.address}</span></div><button onClick={()=>setTab('outlets')}>Ubah</button></>:<button onClick={()=>setTab('outlets')}>Pilih outlet untuk pesanan <ArrowRight size={15}/></button>}</div><div className="cart-lines">{cart.map(l=><div className="cart-line" key={l.key}><img src={l.item.image} onError={e=>{e.currentTarget.style.display='none'}}/><div className="cart-line-info"><b>{l.item.name}</b><small>{l.size} · {l.temperature} · Gula {l.sugar} · Es {l.ice}</small><strong>{money(l.item.price*l.qty)}</strong></div><div className="qty-control"><button onClick={()=>changeQty(l.key,-1)}><Minus size={13}/></button><b>{l.qty}</b><button onClick={()=>changeQty(l.key,1)}><Plus size={13}/></button></div></div>)}</div><div className="checkout-card"><div className="section-heading"><div><span className="kicker">DATA PEMESAN</span><h2>Siapa yang order?</h2></div></div><label>Nama pemesan<input value={customer} onChange={e=>setCustomer(e.target.value)} placeholder="Masukkan nama kamu"/></label><label>Metode pengambilan<select value={pickup} onChange={e=>setPickup(e.target.value)}><option>Ambil sendiri di kasir</option><option>Dikirim ojol</option></select></label><label>Catatan umum<textarea value={generalNote} onChange={e=>setGeneralNote(e.target.value)} placeholder="Contoh: tolong kabari jika pesanan siap"/></label><div className="total-row"><span>Jumlah item</span><b>{totalQty} cup</b></div><div className="total-row grand"><span>Total estimasi</span><b>{money(total)}</b></div><small className="disclaimer">Harga katalog adalah estimasi demo, bukan harga resmi outlet. Admin AuraaStore akan mengonfirmasi harga, ketersediaan, dan total akhir.</small><button className="primary-btn full" onClick={checkout}><MessageCircle size={18}/> Kirim pesanan ke WhatsApp</button><small className="min-order">{totalQty<STORE_CONFIG.minimumOrder?`Minimal ${STORE_CONFIG.minimumOrder} cup · kurang ${STORE_CONFIG.minimumOrder-totalQty} cup`:'Minimal order terpenuhi ✓'}</small></div></>}</>}
      {tab==='how'&&<><PageTitle kicker="PANDUAN ORDER" title="Gampang banget!" desc="Pesan kopi favoritmu tanpa harus bikin pricelist manual." back={()=>setTab('home')}/><div className="how-list">{[{n:'01',t:'Pilih brand & outlet',d:'Pilih brand yang tersedia, lalu tentukan outlet yang kamu inginkan.',i:'☕'},{n:'02',t:'Racik menu favoritmu',d:'Pilih menu, ukuran, suhu, level gula, dan es sesuai selera.',i:'🥤'},{n:'03',t:'Kirim ke WhatsApp',d:'Masukkan nama dan metode pengambilan. Ringkasan pesanan langsung disiapkan untuk admin.',i:'💬'}].map(s=><div className="how-card"><span className="how-icon">{s.i}</span><div><small>LANGKAH {s.n}</small><h3>{s.t}</h3><p>{s.d}</p></div></div>)}</div><div className="soft-notice"><Clock3 size={17}/> Pesanan otomatis ditutup 30 menit sebelum jam tutup outlet. Status jam mengikuti jam operasional yang tercatat, bukan data stok real-time.</div><div className="soft-notice"><MessageCircle size={17}/> Pembayaran dan konfirmasi dilakukan manual melalui admin AuraaStore.</div></>}
    </main>
    <footer className="footer"><div className="footer-brand"><span className="brand-icon"><Coffee size={19}/></span><b>AuraaStore</b></div><p>Selamat datang di AuraaStore. Hari ini mau pesan apa?</p><small>Bukan situs resmi Kopi Kenangan atau Fore Coffee. © 2026 AuraaStore</small></footer>
    <nav className="bottom-nav">{([{id:'home',label:'Home',icon:Home},{id:'outlets',label:'Outlet',icon:Store},{id:'cart',label:'Keranjang',icon:ShoppingBag},{id:'how',label:'Cara Order',icon:CircleHelp}] as const).map(n=><button className={tab===n.id?'nav-active':''} onClick={()=>setTab(n.id)}><span className="nav-icon"><n.icon size={19}/>{n.id==='cart'&&totalQty>0&&<i>{totalQty}</i>}</span><small>{n.label}</small></button>)}</nav>
    {custom&&<div className="modal-backdrop" onClick={()=>setCustom(null)}><div className="custom-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="kicker">CUSTOM YOUR CUP</span><h2>{custom.name}</h2><b>{money(custom.price)}</b></div><button onClick={()=>setCustom(null)}><X/></button></div><img className="modal-image" src={custom.image} onError={e=>{e.currentTarget.style.display='none'}}/>{[{k:'size',label:'Ukuran',opts:['Regular','Large']},{k:'temperature',label:'Suhu',opts:['Ice','Hot']},{k:'sugar',label:'Level gula',opts:['Normal','Less Sugar','No Sugar']},{k:'ice',label:'Level es',opts:['Normal','Less Ice']}].map(group=><div className="option-group"><b>{group.label}</b><div>{group.opts.map(op=><button className={(prefs as any)[group.k]===op?'chosen':''} onClick={()=>setPrefs(p=>({...p,[group.k]:op}))}>{op}</button>)}</div></div>)}<label>Catatan tambahan<input value={prefs.note} onChange={e=>setPrefs(p=>({...p,note:e.target.value}))} placeholder="Contoh: extra shot (jika tersedia)"/></label><button className="primary-btn full" onClick={addLine}>Tambah ke keranjang · {money(custom.price)}</button></div></div>}
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>
}

function PageTitle({kicker,title,desc,back}:{kicker:string;title:string;desc:string;back:()=>void}){return <div className="page-title"><button onClick={back}><ArrowLeft size={17}/></button><div><span className="kicker">{kicker}</span><h1>{title}</h1><p>{desc}</p></div></div>}
function OutletCard({outlet,km,selected,onSelect,imageFallback}:{outlet:Outlet;km:number|null;selected:boolean;onSelect:()=>void;imageFallback:string}){
 const st=openNow(outlet)
 return <article className={`outlet-card ${selected?'outlet-selected':''}`}><div className="outlet-image"><img src={outlet.image} onError={e=>{e.currentTarget.style.display='none'}}/><span className="brand-chip">{outlet.brand==='Kopi Kenangan'?'KOPI KENANGAN':outlet.brand==='Fore Coffee'?'FORE COFFEE':'TOMORO COFFEE'}</span><span className={`status-chip ${st.orderable?'is-open':'is-closed'}`}>{st.orderable?'Buka':'Tutup order'}</span></div><div className="outlet-body"><div className="outlet-title"><div><h3>{outlet.name}</h3><p><MapPin size={13}/>{outlet.address}</p></div><span className="distance">{km===null?<Navigation size={13}/>:<><Navigation size={13}/>{km<1?`${Math.round(km*1000)} m`:`${km.toFixed(1)} km`}</>}</span></div><div className="outlet-meta"><span><Clock3 size={13}/>{outlet.open}–{outlet.close}</span><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.mapQuery)}`} target="_blank" rel="noreferrer">Lihat peta <ArrowRight size={13}/></a></div>{outlet.note&&<small className="outlet-note">{outlet.note}</small>}<button className={`select-outlet ${selected?'selected':''}`} disabled={!st.orderable} onClick={onSelect}>{selected?'Outlet dipilih ✓':st.orderable?'Pilih outlet':'Tidak menerima pesanan'}{!selected&&st.orderable&&<ArrowRight size={15}/>}</button></div></article>
}
function MenuCard({item,onAdd,favorite,onFavorite}:{item:MenuItem;onAdd:()=>void;favorite:boolean;onFavorite:()=>void}){
 return <article className="menu-card"><div className="menu-photo"><img src={item.image} onError={e=>{e.currentTarget.style.display='none'}}/>{item.popular&&<span className="popular">BEST SELLER</span>}<button className={favorite?'fav active':'fav'} onClick={onFavorite}><Heart size={16} fill={favorite?'currentColor':'none'}/></button></div><div className="menu-info"><small>{item.category.toUpperCase()}</small><h3>{item.name}</h3><p>{item.description}</p><div className="menu-bottom"><b>{money(item.price)}</b><button onClick={onAdd}><Plus size={17}/></button></div></div></article>
}
