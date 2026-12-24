import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock3, MapPin, Minus, Plus, Search, ShoppingBag, Star, UtensilsCrossed, Leaf, Trash2, ShieldCheck, Bike } from 'lucide-react';
import Footer from './Footer';

const menuItems = [
  { id: 1, name: 'Paneer Butter Masala', detail: 'Soft paneer in a rich tomato, cashew and butter gravy.', price: 249, tag: 'Bestseller', category: 'North Indian', veg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80' },
  { id: 2, name: 'Veg Dum Biryani', detail: 'Fragrant basmati rice, fresh vegetables and whole spices.', price: 199, tag: 'Popular', category: 'Rice & Biryani', veg: true, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80' },
  { id: 3, name: 'Masala Dosa', detail: 'Golden crisp dosa with spiced potato and coconut chutney.', price: 149, tag: 'South Indian', category: 'South Indian', veg: true, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80' },
  { id: 4, name: 'Dal Makhani', detail: 'Slow-cooked black lentils finished with cream and butter.', price: 189, tag: 'Chef special', category: 'North Indian', veg: true, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80' },
  { id: 5, name: 'Veg Hakka Noodles', detail: 'Wok-tossed noodles with crunchy vegetables and sauces.', price: 179, tag: 'Street favourite', category: 'Chinese', veg: true, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80' },
  { id: 6, name: 'Gulab Jamun', detail: 'Soft milk dumplings soaked in warm cardamom syrup.', price: 99, tag: 'Sweet treat', category: 'Desserts', veg: true, image: 'https://images.unsplash.com/photo-1666190092159-3b6b1a4f1e6a?auto=format&fit=crop&w=700&q=80' },
];

const categories = ['All', 'North Indian', 'Rice & Biryani', 'South Indian', 'Chinese', 'Desserts'];

const Order = () => {
  const location = useLocation();
  const { title, image, offer, rating, minTime, maxTime, name, place } = location.state || {};
  const restaurant = name || title || 'Your favourite restaurant';
  const [cart, setCart] = useState({});
  const [ordered, setOrdered] = useState(false);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const count = useMemo(() => Object.values(cart).reduce((sum, qty) => sum + qty, 0), [cart]);
  const subtotal = useMemo(() => menuItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0), [cart]);
  const deliveryFee = count ? (subtotal >= 499 ? 0 : 29) : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;
  const visibleItems = menuItems.filter(item =>
    (category === 'All' || item.category === category) &&
    (!vegOnly || item.veg) &&
    (item.name.toLowerCase().includes(search.toLowerCase()) || item.detail.toLowerCase().includes(search.toLowerCase()))
  );

  const changeQty = (id, amount) => {
    setOrdered(false);
    setCart(current => {
      const next = Math.max(0, (current[id] || 0) + amount);
      return { ...current, [id]: next };
    });
  };

  const placeOrder = () => {
    if (count) setOrdered(true);
  };

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#24201d]">
      <header className="sticky top-0 z-30 border-b border-[#eee9e3] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fc8019] text-white"><UtensilsCrossed size={18}/></span> swiggy<span className="text-[#fc8019]">.</span></Link>
          <div className="hidden items-center gap-2 rounded-full bg-[#f7f7f5] px-4 py-2 text-xs font-semibold text-[#6d665f] sm:flex"><ShieldCheck size={15} className="text-green-600"/> Safe and secure ordering</div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77716b] transition hover:text-[#fc8019]"><ArrowLeft size={16}/> <span className="hidden sm:inline">Restaurants</span><span className="sm:hidden">Back</span></Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-9">
        <section className="relative overflow-hidden rounded-[1.75rem] bg-[#241b16] shadow-sm">
          <img src={image || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=85'} alt={restaurant} className="absolute inset-0 h-full w-full object-cover opacity-45"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d1713]/95 via-[#1d1713]/65 to-transparent"/>
          <div className="relative max-w-2xl px-6 py-9 text-white sm:px-10 sm:py-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#ffd1a8]">Good food, good mood</span>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">{restaurant}</h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-white/75 sm:text-base">{place || 'Freshly prepared favourites, delivered straight to your door.'}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5"><Star size={16} className="fill-[#22c55e] text-[#22c55e]"/>{rating || '4.2'} rating</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 size={16} className="text-[#ffb36f]"/>{minTime || 25}–{maxTime || 35} min</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={16} className="text-[#ffb36f]"/>Delivery</span>
            </div>
            {offer && <span className="mt-5 inline-flex rounded-lg bg-[#fc8019] px-3 py-2 text-xs font-extrabold">{offer}</span>}
          </div>
        </section>

        <div className="mb-5 mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#fc8019]">Made fresh for you</p><h2 className="mt-1.5 text-3xl font-black tracking-tight">Explore our menu</h2><p className="mt-1 text-sm text-[#817a73]">Pick your favourites and add them to your bag.</p></div>
          <div className="flex items-center gap-2 self-start rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#635b54] shadow-sm sm:self-auto"><Bike size={16} className="text-[#fc8019]"/> Free delivery above ₹499</div>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <label className="flex h-12 flex-1 items-center gap-3 rounded-xl border border-[#ece7e1] bg-white px-4 shadow-sm focus-within:border-[#fc8019]"><Search size={18} className="text-[#a59b91]"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search dishes..." className="w-full bg-transparent text-sm outline-none placeholder:text-[#aaa198]"/></label>
          <button type="button" onClick={()=>setVegOnly(v=>!v)} className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-bold transition ${vegOnly ? 'border-green-600 bg-green-50 text-green-700' : 'border-[#ece7e1] bg-white text-[#6c6259]'}`}><Leaf size={16}/> Veg only <span className={`h-4 w-7 rounded-full p-0.5 ${vegOnly ? 'bg-green-600' : 'bg-[#d7d1ca]'}`}><span className={`block h-3 w-3 rounded-full bg-white transition-transform ${vegOnly ? 'translate-x-3' : ''}`}/></span></button>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {categories.map(item => <button key={item} type="button" onClick={()=>setCategory(item)} className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${category === item ? 'bg-[#28211c] text-white shadow-sm' : 'bg-white text-[#716960] ring-1 ring-[#ece7e1] hover:ring-[#fc8019]'}`}>{item}</button>)}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
          <section className="space-y-3">
            <div className="flex items-center justify-between px-1"><h3 className="text-lg font-black">Recommended for you</h3><span className="text-xs font-semibold text-[#91877e]">{visibleItems.length} dishes</span></div>
            {visibleItems.length ? visibleItems.map(item => (
              <article key={item.id} className="group flex gap-4 rounded-2xl border border-[#eee9e3] bg-white p-3.5 shadow-[0_3px_16px_rgba(36,32,29,0.035)] transition hover:-translate-y-0.5 hover:shadow-md sm:gap-5 sm:p-4">
                <div className="min-w-0 flex-1 py-1">
                  <div className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-[3px] border border-green-600 p-[2px]"><span className="block h-full w-full rounded-full bg-green-600"/></span><span className="text-[10px] font-bold uppercase tracking-wider text-green-700">Pure veg</span></div>
                  <h4 className="mt-2 text-base font-extrabold leading-snug sm:text-lg">{item.name}</h4>
                  <p className="mt-1 text-sm font-bold text-[#39332e]">₹{item.price}</p>
                  <p className="mt-1.5 line-clamp-2 max-w-lg text-xs leading-5 text-[#898078] sm:text-sm">{item.detail}</p>
                  <span className="mt-3 inline-flex rounded-md bg-[#fff4e9] px-2 py-1 text-[10px] font-bold text-[#c66b1e]">{item.tag}</span>
                </div>
                <div className="relative w-28 shrink-0 self-center sm:w-36">
                  <img src={item.image} alt={item.name} className="h-28 w-28 rounded-xl object-cover sm:h-32 sm:w-36"/>
                  <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center rounded-lg border border-[#e9e2da] bg-white p-1 shadow-md">
                    <button type="button" onClick={()=>changeQty(item.id,-1)} aria-label={'Remove '+item.name} disabled={!cart[item.id]} className="grid h-7 w-7 place-items-center rounded-md text-[#d66a13] hover:bg-[#fff1e5] disabled:opacity-30"><Minus size={14}/></button>
                    <span className="min-w-6 text-center text-xs font-extrabold">{cart[item.id] || 0}</span>
                    <button type="button" onClick={()=>changeQty(item.id,1)} aria-label={'Add '+item.name} className="grid h-7 w-7 place-items-center rounded-md bg-[#fc8019] text-white hover:bg-[#ed710d]"><Plus size={14}/></button>
                  </div>
                </div>
              </article>
            )) : <div className="rounded-2xl border border-dashed border-[#e6ddd4] bg-white px-5 py-12 text-center"><Search size={28} className="mx-auto text-[#c5b8aa]"/><p className="mt-3 font-bold">No dishes found</p><p className="mt-1 text-sm text-[#8a8178]">Try another search or category.</p><button type="button" onClick={()=>{setSearch('');setCategory('All');setVegOnly(false);}} className="mt-4 text-sm font-bold text-[#e87516]">Clear filters</button></div>}
          </section>

          <aside className="h-fit rounded-2xl border border-[#eee9e3] bg-white p-5 shadow-[0_3px_16px_rgba(36,32,29,0.045)] lg:sticky lg:top-24">
            <div className="flex items-center justify-between"><div><h3 className="text-xl font-black">Your cart</h3><p className="mt-0.5 text-xs text-[#91877e]">{count} {count === 1 ? 'item' : 'items'} added</p></div><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff1e5] text-[#fc8019]"><ShoppingBag size={20}/></span></div>
            {count === 0 ? <div className="my-6 rounded-xl bg-[#faf8f5] px-4 py-8 text-center"><ShoppingBag size={30} className="mx-auto text-[#d7b99f]"/><p className="mt-3 font-bold">Your cart is empty</p><p className="mt-1 text-xs text-[#91877e]">Add something delicious to begin.</p></div> : <>
              <div className="my-5 max-h-64 space-y-4 overflow-y-auto">
                {menuItems.filter(item=>cart[item.id]).map(item=><div key={item.id} className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="truncate text-sm font-bold">{item.name}</p><p className="mt-1 text-xs text-[#91877e]">₹{item.price} × {cart[item.id]}</p></div><div className="flex shrink-0 items-center gap-2"><span className="text-sm font-bold">₹{item.price*cart[item.id]}</span><button type="button" onClick={()=>changeQty(item.id,-cart[item.id])} aria-label={'Remove '+item.name+' from cart'} className="text-[#a79b90] hover:text-red-500"><Trash2 size={14}/></button></div></div>)}
              </div>
              <div className="mb-4 rounded-xl bg-[#f8f7f4] p-3 text-xs font-semibold text-[#6f685f]">{subtotal >= 499 ? 'You unlocked free delivery!' : `Add ₹${499-subtotal} more to get free delivery.`}<div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#e7e1da]"><div className="h-full rounded-full bg-green-500 transition-all" style={{width:`${Math.min(100,subtotal/499*100)}%`}}/></div></div>
            </>}
            <div className="space-y-3 border-t border-dashed border-[#e8e0d8] pt-4 text-sm"><div className="flex justify-between text-[#817a73]"><span>Item total</span><span>₹{subtotal}</span></div><div className="flex justify-between text-[#817a73]"><span>Delivery fee</span><span>{count ? (deliveryFee ? `₹${deliveryFee}` : 'FREE') : '—'}</span></div><div className="flex justify-between text-[#817a73]"><span>Taxes & charges (est.)</span><span>{count ? `₹${taxes}` : '—'}</span></div><div className="flex justify-between border-t border-[#eee9e3] pt-3 text-base font-black"><span>To pay</span><span>₹{total}</span></div></div>
            <button type="button" disabled={!count} onClick={placeOrder} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#fc8019] font-extrabold text-white transition hover:bg-[#ed710d] disabled:cursor-not-allowed disabled:bg-[#e8d6c7]">Proceed to checkout <span>→</span></button>
            {ordered && <p role="status" className="mt-3 rounded-xl bg-amber-50 p-3 text-xs font-semibold leading-5 text-amber-800">Your cart is ready. Online order placement is not connected yet; checkout needs your backend API.</p>}
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-[#aaa198]"><ShieldCheck size={13}/> Demo cart · Final charges may vary</p>
          </aside>
        </div>
      </div>
      <Footer/>
    </main>
  );
};

export default Order;
