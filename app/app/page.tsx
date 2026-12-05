'use client';
import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Essential Sweatshirt", category: "ÜST GİYİM", price: 1490, color: "Krem", tone: "cream", tag: "YENİ" },
  { id: 2, name: "Relaxed Track Pant", category: "ALT GİYİM", price: 1690, color: "Orman Yeşili", tone: "green", tag: "ÇOK YAKINDA" },
  { id: 3, name: "Everyday Set", category: "TAKIM", price: 2890, color: "Antrasit", tone: "charcoal", tag: "ÖNE ÇIKAN" }
];
const money = (n: number) => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(n);

export default function Home() {
  const [cart, setCart] = useState<number[]>([]);
  const [menu, setMenu] = useState(false);
  const count = cart.length;
  const total = useMemo(() => cart.reduce((sum, id) => sum + (products.find(p => p.id === id)?.price || 0), 0), [cart]);
  return <main>
    <div className="announcement">CAELAN — YENİ SEZON ÇOK YAKINDA</div>
    <header className="header">
      <button className="menuBtn" onClick={() => setMenu(!menu)}>☰</button>
      <a className="wordmark" href="#">CAELAN<span>®</span></a>
      <nav className={menu ? "nav open" : "nav"}><a href="#koleksiyon">KOLEKSİYON</a><a href="#hikaye">HİKÂYEMİZ</a><a href="#iletisim">İLETİŞİM</a></nav>
      <button className="cartBtn" onClick={() => document.getElementById("cart")?.scrollIntoView({behavior:"smooth"})}>ÇANTA ({count})</button>
    </header>
    <section className="hero">
      <div className="heroText"><p className="eyebrow">FORM / FUNCTION / FREEDOM</p><h1>Less, but<br/><i>better.</i></h1><p className="intro">Günlük yaşamın ritmine uyum sağlayan, yalın çizgilerle tasarlanmış parçalar.</p><a className="cta" href="#koleksiyon">KOLEKSİYONU KEŞFET <span>↗</span></a></div>
      <div className="heroVisual"><div className="heroShape"><span> C / 01 </span></div><p>DESIGNED FOR EVERY DAY.</p></div>
      <div className="heroIndex">01 — 03</div>
    </section>
    <section className="collection" id="koleksiyon">
      <div className="sectionHead"><div><p className="eyebrow">THE FIRST EDITION</p><h2>İlk koleksiyon.</h2></div><p>Az parça. Güçlü karakter.<br/>Her gün yeniden.</p></div>
      <div className="products">{products.map(p => <article className="product" key={p.id}>
        <div className={"productVisual " + p.tone}><span className="productTag">{p.tag}</span><div className="garment"><b>CAELAN</b></div><span className="visualNo">C / 0{p.id}</span></div>
        <div className="productInfo"><div><p className="category">{p.category}</p><h3>{p.name}</h3><p className="color">{p.color}</p></div><strong>{money(p.price)}</strong></div>
        <button className="addBtn" onClick={() => setCart([...cart, p.id])}>ÇANTAYA EKLE <span>＋</span></button>
      </article>)}</div>
    </section>
    <section className="manifesto" id="hikaye"><p className="eyebrow">OUR POINT OF VIEW</p><h2>İyi tasarım,<br/><i>fazlalıktan arınır.</i></h2><p>CAELAN, zamansız formları ve günlük konforu bir araya getiren bağımsız bir giyim markasıdır.</p></section>
    <section className="cartSection" id="cart"><div><p className="eyebrow">YOUR SELECTION</p><h2>Alışveriş çantası</h2></div><div className="cartContent">{count === 0 ? <p>Çantan henüz boş.</p> : <><p>{count} ürün seçildi</p>{cart.map((id, i) => <div className="cartLine" key={i}><span>{products.find(p=>p.id===id)?.name}</span><button onClick={() => setCart(cart.filter((_, index)=>index!==i))}>Kaldır</button><b>{money(products.find(p=>p.id===id)?.price || 0)}</b></div>)}<div className="total"><span>TOPLAM</span><b>{money(total)}</b></div><p className="checkoutNote">Ödeme entegrasyonu, şirket ve sanal POS hesabı seçildikten sonra etkinleştirilecektir.</p></>}</div></section>
    <footer id="iletisim"><a className="wordmark" href="#">CAELAN<span>®</span></a><p>© 2026 CAELAN. TÜM HAKLARI SAKLIDIR.</p><a href="mailto:info@caelantr.com">INFO@CAELANTR.COM</a></footer>
  </main>;
}
