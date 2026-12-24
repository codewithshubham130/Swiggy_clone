import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock3, MapPin, Minus, Plus, ShoppingBag, Star, UtensilsCrossed } from 'lucide-react';
import Footer from './Footer';

const menuItems = [
  { id: 1, name: 'Paneer Butter Masala', detail: 'Soft paneer in a rich tomato and butter gravy', price: 249, tag: 'Bestseller', veg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80' },
  { id: 2, name: 'Veg Biryani', detail: 'Fragrant basmati rice, vegetables and warming spices', price: 199, tag: 'Popular', veg: true, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80' },
  { id: 3, name: 'Masala Dosa', detail: 'Crispy dosa with spiced potato and coconut chutney', price: 149, tag: 'South Indian', veg: true, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80' },
  { id: 4, name: 'Gulab Jamun', detail: 'Warm, soft dumplings soaked in fragrant syrup', price: 99, tag: 'Sweet treat', veg: true, image: 'https://images.unsplash.com/photo-1666190092159-3b6b1a4f1e6a?auto=format&fit=crop&w=700&q=80' },
];

const Order = () => {
  const location = useLocation();
  const { title, image, offer, rating, minTime, maxTime, name, place } = location.state || {};
  const restaurant = name || title || 'Your favourite restaurant';
  const [cart, setCart] = useState({});
  const [ordered, setOrdered] = useState(false);
  const count = useMemo(() => Object.values(cart).reduce((sum, qty) => sum + qty, 0), [cart]);
  const subtotal = useMemo(() => menuItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0), [cart]);
  const changeQty = (id, amount) => { setOrdered(false); setCart(current => ({ ...current, [id]: Math.max(0, (current[id] || 0) + amount) })); };

  const placeOrder = () => {
    if (!count) return;
    setOrdered(true);
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] text-[#24201d]">
      <header className="sticky top-0 z-20 border-b border-[#f0e8df] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-black"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fc8019] text-white"><UtensilsCrossed size={18}/></span> swiggy<span className="text-[#fc8019]">.</span></Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#77716b] hover:text-[#fc8019]"><ArrowLeft size={16}/> Back to restaurants</Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8">
        <section className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5 md:flex">
          <div className="relative h-56 md:h-auto md:min-h-64 md:w-[42%]">
            <img src={image || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85'} alt={restaurant} className="h-full w-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"/>
            {offer && <span className="absolute bottom-5 left-5 rounded-full bg-[#fc8019] px-4 py-2 text-xs font-extrabold text-white">{offer}</span>}
          </div>
          <div className="flex flex-1 flex-col justify-center p-7 md:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#fc8019]">Your next meal starts here</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">{restaurant}</h1>
            <p className="mt-2 text-[#817a73]">{place || 'Freshly prepared favourites, delivered to your door.'}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-[#5f5851]">
              <span className="inline-flex items-center gap-1.5"><Star size={17} className="fill-[#16a34a] text-[#16a34a]"/>{rating || '4.2'} rating</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 size={17} className="text-[#fc8019]"/>{minTime || 25}–{maxTime || 35} min</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={17} className="text-[#fc8019]"/>Delivery available</span>
            </div>
          </div>
        </section>

        <div className="mb-6 mt-12 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#fc8019]">Made with love</p><h2 className="mt-2 text-3xl font-black">Explore the menu</h2><p className="mt-2 text-sm text-[#817a73]">Choose your favourites and build your meal.</p></div>
          <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#6c6259] shadow-sm">{menuItems.length} handpicked dishes</span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_330px]">
          <section className="space-y-4">
            {menuItems.map(item => (
              <article key={item.id} className="flex gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:gap-6 sm:p-5">
                <div className="min-w-0 flex-1 py-1">
                  <span className="inline-flex rounded-full bg-[#fff1e5] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#d9660b]">{item.tag}</span>
                  <h3 className="mt-3 text-lg font-extrabold">{item.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#817a73]">{item.detail}</p>
                  <p className="mt-3 font-extrabold">₹{item.price}</p>
                  <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-[#f0e2d5] p-1">
                    <button type="button" onClick={()=>changeQty(item.id,-1)} aria-label={'Remove '+item.name} className="grid h-8 w-8 place-items-center rounded-lg text-[#d66a13] hover:bg-[#fff1e5]"><Minus size={15}/></button>
                    <span className="min-w-4 text-center text-sm font-extrabold">{cart[item.id] || 0}</span>
                    <button type="button" onClick={()=>changeQty(item.id,1)} aria-label={'Add '+item.name} className="grid h-8 w-8 place-items-center rounded-lg bg-[#fc8019] text-white hover:bg-[#ed710d]"><Plus size={15}/></button>
                  </div>
                </div>
                <img src={item.image} alt={item.name} className="h-32 w-32 shrink-0 rounded-2xl object-cover sm:h-36 sm:w-36"/>
              </article>
            ))}
          </section>

          <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between"><h3 className="text-xl font-black">Your order</h3><ShoppingBag size={21} className="text-[#fc8019]"/></div>
            <p className="mt-1 text-sm text-[#817a73]">{count} {count === 1 ? 'item' : 'items'} selected</p>
            {count === 0 ? <div className="my-8 rounded-2xl bg-[#fff8f1] px-4 py-7 text-center"><ShoppingBag size={30} className="mx-auto text-[#e8b184]"/><p className="mt-3 font-bold">Your cart is hungry</p><p className="mt-1 text-xs text-[#817a73]">Add a dish to get started.</p></div> : <div className="my-6 space-y-3">{menuItems.filter(item=>cart[item.id]).map(item=><div key={item.id} className="flex justify-between gap-3 text-sm"><span className="text-[#6c6259]">{item.name} × {cart[item.id]}</span><span className="font-bold">₹{item.price*cart[item.id]}</span></div>)}</div>}
            <div className="space-y-3 border-t border-dashed border-[#e9dfd5] pt-4 text-sm"><div className="flex justify-between text-[#817a73]"><span>Item total</span><span>₹{subtotal}</span></div><div className="flex justify-between text-[#817a73]"><span>Delivery fee</span><span>{count ? 'Calculated at checkout' : '—'}</span></div><div className="flex justify-between pt-2 text-base font-black"><span>Subtotal</span><span>₹{subtotal}</span></div></div>
            <button type="button" disabled={!count} onClick={placeOrder} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#fc8019] font-extrabold text-white transition hover:bg-[#ed710d] disabled:cursor-not-allowed disabled:bg-[#e8d6c7]">Continue to order <span>→</span></button>
            {ordered && <p role="status" className="mt-3 rounded-xl bg-green-50 p-3 text-xs font-semibold leading-5 text-green-800">Your order is ready to be submitted. Connect checkout to your backend to place it for delivery.</p>}
            <p className="mt-4 text-center text-[11px] leading-5 text-[#aaa198]">Demo menu and cart. Final availability and charges are confirmed at checkout.</p>
          </aside>
        </div>
      </div>
      <Footer/>
    </main>
  );
};

export default Order;
