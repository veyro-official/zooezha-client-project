"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Bird, Check, Clock3, Copy, MapPin, Menu, Mouse, Phone, ShoppingBag, X } from "lucide-react";
import { assetPath } from "./site-config";

const phone = "+375 (33) 314-04-44";
const phoneHref = "tel:+375333140444";
const address = "г. Минск, пр-т Независимости, 54, ЦУМ, 3 этаж, правое крыло";
const mapUrl = "https://yandex.by/maps/org/zooyezha/93380751777/";

const categories = ["Все", "Кошки", "Собаки", "Птицы", "Рыбки", "Грызуны"] as const;
type Category = (typeof categories)[number];
type Product = { pets: Category[]; brand: string; requestName: string; title: string; detail: string; image: string; alt: string; tone: string; number: string };

const products: Product[] = [
  { pets: ["Кошки"], brand: "ALMO NATURE DAILY", requestName: "Almo Nature Daily", title: "Муссы с натуральными ингредиентами", detail: "Grain Free · индейка, лосось и курица · 90 г", image: assetPath("/images/almo-nature.png"), alt: "Баночки Almo Nature Daily с муссом для кошек", tone: "almo", number: "01" },
  { pets: ["Кошки", "Собаки"], brand: "PRIMORDIAL HOLISTIC", requestName: "Primordial Holistic", title: "Беззерновой рацион для кошек и собак", detail: "Cat Sterilized, Cat Urinary и формулы для собак, включая Adult Mini", image: assetPath("/images/primordial-rio.png"), alt: "Корма Primordial для кошек и собак на полке магазина", tone: "primordial", number: "02" },
  { pets: ["Кошки"], brand: "BRIT CARE", requestName: "Brit Care", title: "Забота в каждой формуле", detail: "Adult, Sensitive, Hairball и другие рецепты для кошек", image: assetPath("/images/brit-care.png"), alt: "Линейка кормов Brit Care для кошек", tone: "brit", number: "03" },
  { pets: ["Кошки"], brand: "ROYAL CANIN", requestName: "Royal Canin", title: "Под разные привычки и потребности", detail: "Sterilised, Sensible, Indoor, Hair & Skin и другие корма", image: assetPath("/images/royal-canin.png"), alt: "Стеллаж с ассортиментом кормов Royal Canin", tone: "royal", number: "04" },
  { pets: ["Собаки"], brand: "РУЖАНСКАЯ ФЕРМА", requestName: "лакомства «Ружанская ферма»", title: "Натуральные сушёные лакомства", detail: "Сердце, трахея, хвост, куриные желудочки и свиные уши", image: assetPath("/images/ruzhanskaya-farm.png"), alt: "Крафтовые упаковки натуральных лакомств Ружанская ферма", tone: "farm", number: "05" },
  { pets: ["Рыбки"], brand: "TETRA", requestName: "корма Tetra", title: "Всё для яркого подводного мира", detail: "TetraMin, Guppy Mini, Rubin, Discus, Wafer Mix, Goldfish и Betta", image: assetPath("/images/tetra.png"), alt: "Ассортимент кормов Tetra для аквариумных рыб", tone: "tetra", number: "06" },
];

function Hedgehog({ small = false }: { small?: boolean }) {
  return <Image src={assetPath("/images/hedgehog.png")} alt="" aria-hidden="true" width={64} height={64} className={small ? "hedgehog-logo hedgehog-small" : "hedgehog-logo"}/>;
}

export default function Home() {
  const [active, setActive] = useState<Category>("Все");
  const [modalOpen, setModalOpen] = useState(false);
  const [requestedItem, setRequestedItem] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const visibleProducts = useMemo(() => active === "Все" ? products : products.filter((product) => product.pets.includes(active)), [active]);

  function openAvailability(item = "") {
    setRequestedItem(item);
    setCopyMessage("");
    setModalOpen(true);
  }

  async function copyPhone() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(phone);
      } else {
        const field = document.createElement("textarea");
        field.value = phone;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy unavailable");
      }
      setCopyMessage("Скопировано!");
    } catch {
      setCopyMessage("Не удалось скопировать");
    }
    window.setTimeout(() => setCopyMessage(""), 2200);
  }

  return <main>
    <header className="site-header"><div className="header-inner">
      <a className="brand" href="#top" aria-label="ZooEzha — на главную"><span className="brand-mark"><Hedgehog /></span><span className="brand-name">Zoo<span>Ezha</span><small>ЗООМАГАЗИН В ЦУМЕ</small></span></a>
      <nav className={mobileNav ? "main-nav nav-open" : "main-nav"} aria-label="Основная навигация"><a href="#catalog" onClick={() => setMobileNav(false)}>Ассортимент</a><a href="#about" onClick={() => setMobileNav(false)}>О магазине</a><a href="#visit" onClick={() => setMobileNav(false)}>Как нас найти</a></nav>
      <div className="header-hours"><Clock3 size={16}/><span>Каждый день<br/><b>11:00–20:00</b></span></div>
      <a className="header-call" href={phoneHref} aria-label={`Позвонить ${phone}`}><Phone size={17}/><span>Позвонить</span></a>
      <button className="mobile-menu" aria-label={mobileNav ? "Закрыть меню" : "Открыть меню"} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X/> : <Menu/>}</button>
    </div></header>

    <section className="hero" id="top"><div className="hero-inner">
      <div className="hero-copy"><div className="eyebrow"><span/> МАГАЗИН ДЛЯ ЛЮБИМЫХ ХВОСТИКОВ</div>
        <h1>Большая забота.<br/>В <em>самом центре</em><br/>Минска.</h1>
        <p className="hero-lead">Корма, лакомства и аксессуары для ваших любимцев в ЦУМе. Посмотрите ассортимент в наличии — и загляните по пути домой.</p>
        <div className="hero-actions"><a href="#catalog" className="button button-amber">Найти любимое <ArrowRight size={18}/></a><a href={phoneHref} className="hero-phone"><Phone size={17}/>{phone}</a></div>
        <div className="hero-badges"><span><Clock3 size={17}/> Ежедневно · 11:00–20:00</span><span><MapPin size={17}/> ЦУМ · 3 этаж · правое крыло</span></div>
      </div>
      <div className="hero-art"><div className="hero-image-frame"><Image src={assetPath("/images/storefront.png")} alt="Павильон зоомагазина ZooEzha с вывеской и входом" fill priority sizes="(max-width: 760px) 100vw, 58vw" className="hero-image"/></div><div className="hero-glass"><span className="hero-glass-icon"><MapPin size={18}/></span><span><b>Мы уже рядом</b><small>ст. м. Площадь Якуба Коласа</small></span><ArrowRight size={18}/></div><div className="hero-stamp"><Hedgehog small/><span>Хвостатым<br/>на радость</span></div><span className="hero-sparkle sparkle-one">✳</span><span className="hero-sparkle sparkle-two">✳</span></div>
      <a className="hero-scroll" href="#catalog"><span>ЛИСТАЙТЕ ЗА ХОРОШИМ</span><ArrowDown size={16}/></a>
    </div></section>

    <section className="welcome section-wrap" id="about"><div className="welcome-heading"><span className="welcome-icon"><ShoppingBag size={22}/></span><div><span className="welcome-kicker">НЕ ПРОСТО ПОЛКИ С КОРМОМ</span><h2>Здесь знают,<br/>как важно <em>заботиться.</em></h2></div></div><div className="welcome-benefits"><article className="welcome-benefit"><span className="benefit-number">01</span><span className="benefit-icon"><Hedgehog small/></span><h3>Подбор под питомца</h3><p>Подскажем состав, норму кормления и альтернативы для чувствительного пищеварения.</p></article><article className="welcome-benefit"><span className="benefit-number">02</span><span className="benefit-icon"><ShoppingBag size={22}/></span><h3>Проверенные бренды</h3><p>Надёжные поставщики кормов и натуральных лакомств. Следим за сроками.</p></article><article className="welcome-benefit"><span className="benefit-number">03</span><span className="benefit-icon"><MapPin size={22}/></span><h3>В самом центре</h3><p>Забегайте за кормом по пути с работы или из метро — без ожидания курьера.</p></article></div></section>

    <section className="catalog section-wrap" id="catalog"><div className="section-heading"><div><div className="eyebrow"><span/> НА ПОЛКАХ ZOOEZHA</div><h2>Найти своё.<br/><em>Для каждого.</em></h2></div><p>Знакомые марки и проверенные лакомства. Наличие конкретной позиции уточняйте по телефону — мы проверим.</p></div>
      <div className="filter-row" role="group" aria-label="Фильтр по питомцу">{categories.map((category) => <button key={category} className={active === category ? "filter-chip filter-active" : "filter-chip"} onClick={() => setActive(category)}>{category}</button>)}<span className="filter-count">{String(visibleProducts.length).padStart(2,"0")} позиции</span></div>
      {visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product) => <article className={`product-card ${product.tone}`} key={product.brand}><div className="product-image-wrap"><Image src={product.image} alt={product.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" className="product-image"/><span className="pet-label">{product.pets.length > 1 ? "Кошки · собаки" : product.pets[0]}</span><span className="product-number">{product.number}</span></div><div className="product-copy"><div className="product-brand">{product.brand}</div><h3>{product.title}</h3><p>{product.detail}</p><button className="text-button" onClick={() => openAvailability(product.requestName)}>Уточнить наличие <ArrowRight size={16}/></button></div></article>)}</div> : <div className="filter-note"><span className="filter-note-icon">{active === "Птицы" ? <Bird size={23}/> : <Mouse size={23}/>}</span><p><b>Для {active.toLowerCase()} — ассортимент указан ниже.</b><br/>Позиции можно уточнить по телефону.</p><a href="#also-in-store">К подборке <ArrowDown size={15}/></a></div>}
      <section className="also-bento" id="also-in-store" aria-labelledby="also-title"><div className="also-intro"><span className="also-kicker">ЕЩЁ НА НАШИХ ПОЛКАХ</span><h3 id="also-title">Также в наличии<br/>в магазине</h3><p>Корма и полезные мелочи для птиц и грызунов.</p></div><div className="also-item"><span className="also-icon bird-icon"><Bird size={25}/></span><div><span className="also-type">ДЛЯ ПТИЦ</span><b>Корма и лакомства RIO</b><small>Упаковки RIO есть в магазине</small></div></div><div className="also-item"><span className="also-icon mouse-icon"><Mouse size={25}/></span><div><span className="also-type">ДЛЯ ГРЫЗУНОВ</span><b>Корма и аксессуары</b><small>Для маленьких друзей</small></div></div><button className="also-ask" onClick={() => openAvailability()}>Спросить о наличии <ArrowRight size={17}/></button></section>
    </section>

    <section className="visit-section" id="visit"><div className="visit-inner section-wrap"><div className="visit-heading"><div><div className="eyebrow"><span/> НАЙТИ НАС ПРОСТО</div><h2>С улицы —<br/><em>к любимцам.</em></h2></div><p>Главный вход ЦУМа, третий этаж, правое крыло. Вот ориентиры, чтобы легко нас найти.</p></div>
      <div className="visit-layout"><div className="wayfinding-gallery"><figure className="wayfinding-building"><Image src={assetPath("/images/tsum-minsk.png")} alt="Фасад ЦУМ Минск — главный вход со стороны проспекта Независимости" fill sizes="(max-width: 760px) 100vw, 55vw"/><figcaption><span>01</span> Главный вход в ЦУМ</figcaption></figure><figure className="wayfinding-store"><Image src={assetPath("/images/storefront.png")} alt="Вывеска и павильон ZooEzha на третьем этаже ЦУМа" fill sizes="(max-width: 760px) 100vw, 35vw"/><figcaption><span>02</span> Вывеска «ZOO ЕЖА»</figcaption></figure><div className="gallery-route"><span className="route-line"/><span>ВХОД</span><ArrowRight size={14}/><span>3 ЭТАЖ</span><ArrowRight size={14}/><span>МЫ ЗДЕСЬ</span></div></div>
        <div className="visit-info"><p className="visit-lead">Ориентир — станция метро <b>«Площадь Якуба Коласа»</b>. Поднимитесь на 3 этаж и пройдите в правое крыло до нашей вывески.</p><div className="visit-detail"><span className="visit-icon"><MapPin size={19}/></span><div><small>АДРЕС</small><b>пр-т Независимости, 54<br/>ЦУМ · 3 этаж · правое крыло</b></div></div><div className="visit-detail"><span className="visit-icon"><Clock3 size={19}/></span><div><small>ВРЕМЯ РАБОТЫ</small><b>Ежедневно · 11:00–20:00</b></div></div><div className="visit-detail"><span className="visit-icon"><Phone size={19}/></span><div><small>ТЕЛЕФОН</small><b><a href={phoneHref}>{phone}</a></b></div></div><a href={mapUrl} target="_blank" rel="noreferrer" className="button button-green map-button">Открыть в Яндекс Картах <ArrowRight size={17}/></a></div></div>
    </div></section>

    <section className="closing-banner"><div className="closing-doodle"><Hedgehog/></div><div className="closing-copy"><span>ЗАБОТА БЛИЖЕ, ЧЕМ КАЖЕТСЯ</span><p>Загляните за чем-нибудь<br/>хорошим для любимца.</p></div><a href={phoneHref} className="button button-dark">Позвонить нам <ArrowRight size={18}/></a><span className="closing-orbit orbit-a"/><span className="closing-orbit orbit-b"/></section>

    <footer className="site-footer"><div className="footer-main section-wrap"><div className="footer-brand-col"><a className="brand footer-brand" href="#top"><span className="brand-mark"><Hedgehog/></span><span className="brand-name">Zoo<span>Ezha</span><small>ЗООМАГАЗИН В ЦУМЕ</small></span></a><p>Хорошие вещи<br/>для любимых рядом.</p></div><div className="footer-col"><span>ЖДЁМ В ГОСТИ</span><p>пр-т Независимости, 54<br/>ЦУМ · 3 этаж · правое крыло</p><a href={mapUrl} target="_blank" rel="noreferrer">Яндекс Карты <ArrowRight size={14}/></a></div><div className="footer-col"><span>МЫ ОТКРЫТЫ</span><p>Ежедневно<br/>11:00–20:00</p><a href={phoneHref}>{phone}</a></div><a href={phoneHref} className="footer-big-call"><Phone size={19}/><span>На связи<br/><b>позвонить нам</b></span><ArrowRight size={18}/></a></div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} ZooEzha · Минск</span><a className="veyro-badge" href="https://veyro-official.github.io/Veyro-portfolio/" target="_blank" rel="noopener noreferrer"><Image src={assetPath("/images/veyro-logo.png")} alt="VEYRO digital" width={32} height={32}/><span>Разработка и дизайн — <b>VEYRO digital</b></span><span className="veyro-arrow">↗</span></a></div></footer>

    {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><section className="availability-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" aria-label="Закрыть" onClick={() => setModalOpen(false)}><X size={20}/></button><div className="modal-mark"><Hedgehog small/></div><div className="eyebrow"><span/> МЫ НА СВЯЗИ</div><h2 id="modal-title">Уточнить наличие</h2><p>{requestedItem ? <>Хочу уточнить наличие: <b>{requestedItem}</b>. Позвоните нам — проверим позицию на полке.</> : "Позвоните нам — проверим, есть ли нужная позиция на полке, и подскажем по ассортименту."}</p><div className="modal-phone-row"><a href={phoneHref} className="button button-amber modal-call"><Phone size={18}/>{phone}</a><button type="button" className="copy-phone" onClick={copyPhone} aria-label="Скопировать номер телефона">{copyMessage === "Скопировано!" ? <Check size={18}/> : <Copy size={18}/>}<span>{copyMessage || "Скопировать номер"}</span></button></div><div className="copy-status" aria-live="polite">{copyMessage}</div><div className="modal-address"><MapPin size={17}/>{address}</div><div className="modal-hours"><Clock3 size={17}/>Ежедневно · 11:00–20:00</div></section></div>}
  </main>;
}
