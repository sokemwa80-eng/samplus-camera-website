"use client";

import { useState } from "react";
import { Camera, MessageCircle, ShoppingBag } from "lucide-react";
import { products } from "../data/products";

type CatalogProduct = {
  name: string; price: string; oldPrice?: string; image: string;
  category: string; description?: string; specs?: string[]; outOfStock?: boolean;
};

const departments = [
  { name: "Cameras", categories: ["DSLR and Mirrorless Cameras", "Cinema Cameras", "Professional Video Camcorders", "PTZ Cameras", "Action Cameras"] },
  { name: "Lenses & Adapters", categories: ["Camera Lenses", "Adapters"] },
  { name: "Drones", categories: ["Drones"] },
  { name: "Audio", categories: ["Audio Equipment"] },
  { name: "Lighting", categories: ["Lighting Equipment"] },
  { name: "Live Streaming & Video", categories: ["Live Streaming Equipment", "Video Switchers", "Wireless Video Transmission Systems", "Monitors & Recorders"] },
  { name: "Accessories", categories: ["Camera Accessories", "Memory Cards & Storage", "Batteries & Chargers", "Tripods & Stabilizers", "Gimbals", "Video Camera Accessories"] },
  { name: "Phones & Tablets", categories: ["Phones & Tablets"] },
  { name: "Computers & Gaming", categories: ["Computers & Editing Equipment", "Gaming Laptops", "Gaming Consoles"] },
];

const catalog: CatalogProduct[] = products.filter((item, index, all) => all.findIndex((candidate) => JSON.stringify(candidate) === JSON.stringify(item)) === index);
const categoryOf = (item: CatalogProduct) => item.category === "Cameras" ? "DSLR and Mirrorless Cameras" : item.category;
const known = departments.flatMap((entry) => entry.categories);
const categories = [...known, ...new Set(catalog.map(categoryOf).filter((category) => !known.includes(category)))];
const priceNumber = (price: string) => Number(price.replace(/[^\d]/g, ""));
const savings = (item: CatalogProduct) => item.oldPrice ? Math.max(0, priceNumber(item.oldPrice) - priceNumber(item.price)) : 0;
const hotDeals = catalog.filter((item) => !item.outOfStock && savings(item) > 0);
const grid = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5";

function ProductCard({ item }: { item: CatalogProduct }) {
  const message = encodeURIComponent(`Hello Samplus Camera,\n\nI am interested in this product:\n\n${item.name}\n\nPrice: ${item.price}\n\nProduct Image:\n${new URL(item.image, "https://shop.sampluscamera.com").href}`);
  const saving = savings(item);
  return (
    <a href={`https://wa.me/254720082614?text=${message}`} target="_blank" rel="noopener noreferrer"
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950 transition hover:border-red-500 focus-visible:outline-2 focus-visible:outline-red-500">
      <div className="relative aspect-[4/3] bg-white flex items-center justify-center p-3">
        <img src={item.image} alt={item.name} loading="lazy" className="max-w-full max-h-full object-contain" />
        {item.outOfStock ? <span className="absolute top-2 left-2 rounded bg-zinc-900 px-2 py-1 text-[10px] md:text-xs font-bold">OUT OF STOCK</span> : saving > 0 ? <span className="absolute top-2 left-2 rounded bg-red-600 px-2 py-1 text-[10px] md:text-xs font-bold">SAVE KSh {saving.toLocaleString("en-KE")}</span> : null}
      </div>
      <div className="flex flex-1 flex-col p-3 md:p-4 gap-2">
        <h3 className="text-sm md:text-base font-bold leading-snug break-words">{item.name}</h3>
        <div className="mt-auto">
          {saving > 0 && <p className="text-xs md:text-sm text-zinc-400 line-through">{item.oldPrice}</p>}
          <p className="text-base md:text-xl font-black text-red-400 break-words">{item.price}</p>
          <span className="mt-2 flex items-center justify-center rounded-lg bg-green-700 group-hover:bg-green-600 px-2 py-2 text-xs md:text-sm font-bold">{item.outOfStock ? "Ask availability" : "Enquire on WhatsApp"}</span>
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const [department, setDepartment] = useState("All");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [showDeals, setShowDeals] = useState(false);
  const selected = departments.find((entry) => entry.name === department);
  const visibleCategories = selected ? selected.categories : categories;
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matching = catalog.filter((item) =>
    visibleCategories.includes(categoryOf(item)) && (category === "All" || categoryOf(item) === category) &&
    (!availableOnly || !item.outOfStock) && terms.every((term) => [item.name, categoryOf(item), item.description, ...(item.specs || [])].join(" ").toLowerCase().includes(term))
  );
  const filtered = matching.slice().sort((a, b) => {
    if (sort === "price-low") return priceNumber(a.price) - priceNumber(b.price);
    if (sort === "price-high") return priceNumber(b.price) - priceNumber(a.price);
    if (sort === "name") return a.name.localeCompare(b.name);
    return Number(!!a.outOfStock) - Number(!!b.outOfStock);
  });
  const browsing = !query.trim() && department === "All" && category === "All" && sort === "featured" && !availableOnly;
  const selectDepartment = (name: string) => { setDepartment(name); setCategory("All"); setExpanded([]); };
  const clearFilters = () => { selectDepartment("All"); setQuery(""); setSort("featured"); setAvailableOnly(false); };
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden w-full max-w-full">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/95 border-b border-red-600">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">

          <a href="#" className="flex items-center gap-3 whitespace-nowrap">
            <Camera className="text-red-600 w-7 h-7 md:w-8 md:h-8" />

            <span className="text-base sm:text-xl lg:text-4xl font-black whitespace-nowrap">
              <span className="text-red-600">SAMPLUS</span>{" "}
              <span className="text-white">CAMERA</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7 font-bold text-lg">
            <a href="#" className="text-red-500">
              Home
            </a>

            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href="https://wa.me/254720082614"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 px-3 md:px-6 py-2 md:py-3 rounded-2xl font-bold flex items-center gap-2 whitespace-nowrap text-sm md:text-base"
          >
            <MessageCircle size={22} />
            WhatsApp
          </a>

        </div>
      </nav>

      {/* LOCATION */}
      <div className="bg-red-600 text-white text-center py-2 text-sm md:text-lg font-bold">
        📍 Simara Mall (Former Tuskys), Opposite Kenya National Archives, Tom Mboya Street, Nairobi CBD | 4th Floor, Room F64
      </div>

      {/* JIJI BANNER */}
      <div className="bg-black border-b border-red-600 py-3">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-center gap-4 px-4">

          <span className="text-white font-extrabold uppercase text-sm md:text-xl">
            SHOP IN OUR STORE ON
          </span>

          <a
            href="https://jiji.co.ke/shop/sampluscamera"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-2 rounded-full text-sm md:text-lg transition"
          >
            JIJI.CO.KE
          </a>

        </div>
      </div>

      {/* HERO */}
      <section className="relative min-h-[120px] md:min-h-[300px] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
          alt="Camera"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/30" />

        <div className="relative z-10 max-w-screen-2xl mx-auto px-4 md:px-6 w-full">
          <div className="w-full">

            <h1 className="hidden md:block text-8xl font-black leading-none mb-6 mt-0 text-center w-full">
              <span className="text-red-600">SAMPLUS</span>{" "}
              <span className="text-white">CAMERA</span>
            </h1>

            <p className="text-base md:text-2xl text-gray-300 leading-7 md:leading-8 max-w-8xl mx-auto text-center">
              Professional Cameras, Video Equipment, Drones, Audio Gear,
              Livestreaming Equipment and Accessories. We provide high-quality
              products for photographers, videographers, content creators,
              journalists and businesses. Whether you are capturing memories,
              producing content, or growing your brand, Samplus Camera has the
              right equipment to bring your vision to life.
            </p>

            <div className="flex flex-col md:flex-row gap-3 md:gap-5 mt-4 md:mt-0">

              <a
                href="#products"
                className="bg-red-600 hover:bg-red-700 px-5 md:px-10 py-3 md:py-5 rounded-2xl font-bold text-base md:text-xl flex items-center justify-center gap-3 transition whitespace-nowrap"
              >
                <ShoppingBag size={24} />
                Shop Products
              </a>

              <a
                href="https://wa.me/254720082614"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex border border-white/30 hover:bg-white hover:text-black px-5 md:px-10 py-3 md:py-5 rounded-2xl font-bold text-base md:text-xl items-center justify-center gap-3 transition whitespace-nowrap"
              >
                <MessageCircle size={24} />
                Chat on WhatsApp
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="mx-auto max-w-screen-2xl scroll-mt-24 px-3 md:px-8 py-8 md:py-12">
        <div className="mb-5">
          <p className="text-xs font-black uppercase tracking-widest text-red-400">Shop by department</p>
          <h2 className="text-3xl md:text-5xl font-black">Explore our products</h2>
          <p className="mt-2 text-zinc-400">Find the gear you need by category, brand or model.</p>
        </div>
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-3 md:p-5 mb-7">
          <label htmlFor="product-search" className="text-sm font-bold block mb-2">Search products</label>
          <input id="product-search" type="search" placeholder="Try Canon R5, DJI or iPhone…" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-lg border border-zinc-500 bg-black px-4 py-3 text-white text-base focus:border-red-500 focus:outline-none" />
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Product departments">
            {["All", ...departments.filter((entry) => catalog.some((item) => entry.categories.includes(categoryOf(item)))).map((entry) => entry.name)].map((name) => (
              <button key={name} type="button" aria-pressed={department === name} onClick={() => selectDepartment(name)} className={`rounded-full border px-3 py-2 text-xs md:text-sm font-bold transition ${department === name ? "border-red-600 bg-red-600" : "border-zinc-600 bg-black hover:border-red-500"}`}>{name === "All" ? "All products" : name}</button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 items-end">
            <label className="block text-xs text-zinc-300 font-semibold">Category
              <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1 w-full rounded-lg border border-zinc-600 bg-black p-2.5 text-sm text-white">
                <option value="All">All categories</option>
                {visibleCategories.filter((name) => catalog.some((item) => categoryOf(item) === name)).map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </label>
            <label className="block text-xs text-zinc-300 font-semibold">Sort products
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1 w-full rounded-lg border border-zinc-600 bg-black p-2.5 text-sm text-white">
                <option value="featured">Featured first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option>
              </select>
            </label>
            <label className="flex items-center gap-2 py-2 text-sm font-semibold"><input type="checkbox" checked={availableOnly} onChange={(event) => setAvailableOnly(event.target.checked)} className="accent-red-600 w-4 h-4" /> Hide items marked out of stock</label>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 text-sm">
            <p aria-live="polite" className="text-zinc-300">{matching.length} {matching.length === 1 ? "product" : "products"} found</p>
            {!browsing && <button type="button" onClick={clearFilters} className="text-red-400 hover:underline font-bold">Clear filters</button>}
          </div>
        </div>
        {browsing && hotDeals.length > 0 && (
          <div className="mb-10 pb-5 border-b border-zinc-800">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div><p className="text-xs font-black tracking-widest text-red-400 uppercase">Special offers</p><h2 className="text-2xl md:text-4xl font-black">🔥 Hot Deals</h2></div>
              <button type="button" onClick={() => setShowDeals(!showDeals)} className="rounded-lg border border-red-600 px-4 py-2 text-sm font-bold hover:bg-red-600" aria-expanded={showDeals}>{showDeals ? "Show fewer deals" : `View all ${hotDeals.length} deals`}</button>
            </div>
            <div className={grid}>{(showDeals ? hotDeals : hotDeals.slice(0, 5)).map((item, index) => <ProductCard key={`${item.name}-${index}`} item={item} />)}</div>
          </div>
        )}
        {matching.length === 0 ? <div className="rounded-xl border border-zinc-700 p-8 text-center"><h3 className="font-bold text-xl">No matching products</h3><p className="mt-2 text-zinc-400">Try another model or clear your filters.</p><button type="button" onClick={clearFilters} className="mt-4 rounded-lg bg-red-600 px-4 py-2 font-bold">Show all products</button></div> : sort !== "featured" ? (
          <div className={grid}>{filtered.map((item, index) => <ProductCard key={`${item.name}-${index}`} item={item} />)}</div>
        ) : visibleCategories.map((name) => {
          const items = filtered.filter((item) => categoryOf(item) === name);
          if (!items.length) return null;
          const isExpanded = expanded.includes(name) || !browsing;
          return (
            <div key={name} className="mb-10">
              <div className="mb-4 pb-3 border-b border-zinc-800 flex flex-wrap justify-between items-end gap-2">
                <div><h3 className="text-xl md:text-3xl font-black">{name}</h3><p className="text-sm text-zinc-400 mt-1">{items.length} {items.length === 1 ? "product" : "products"}</p></div>
                {browsing && items.length > 5 && <button type="button" aria-expanded={isExpanded} onClick={() => setExpanded((current) => isExpanded ? current.filter((entry) => entry !== name) : [...current, name])} className="rounded-lg border border-red-600 px-3 py-2 text-sm text-red-300 hover:bg-red-600 hover:text-white font-bold">{isExpanded ? "Show fewer" : `View all ${items.length}`}</button>}
              </div>
              <div className={grid}>{(isExpanded ? items : items.slice(0, 5)).map((item, index) => <ProductCard key={`${item.name}-${index}`} item={item} />)}</div>
            </div>
          );
        })}
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-20 px-6 bg-black border-t border-red-600"
      >

        <div className="w-full">

          <h2 className="text-2xl md:text-6xl font-black mb-6 whitespace-nowrap text-center">
            ABOUT <span className="text-red-600">SAMPLUS</span> CAMERA
          </h2>

          <div className="w-20 h-1 bg-red-600 mb-8 mx-auto" />

          <p className="text-base md:text-xl text-gray-300 leading-7 md:leading-8 max-w-5xl mx-auto text-center">
            At Samplus Camera, we are passionate about empowering creators,
            professionals, and businesses with the right tools to bring their
            vision to life. From high-quality cameras to professional
            accessories, we provide reliable equipment, expert advice, and
            exceptional service. Whether you are capturing memories,
            producing content, or growing your brand, Samplus Camera is your
            trusted partner.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-20">

            {[
              [
                "QUALITY PRODUCTS",
                "We offer only genuine and high-quality camera gear.",
              ],
              [
                "EXPERT SUPPORT",
                "Our team is always ready to help you make the right choice.",
              ],
              [
                "FAST DELIVERY",
                "Quick and reliable delivery across Kenya.",
              ],
              [
                "TRUSTED PARTNER",
                "Hundreds of creators and businesses trust us.",
              ],
            ].map(([title, text]) => (
              <div key={title}>

                <h3 className="text-red-600 font-black text-xl mb-3">
                  {title}
                </h3>

                <p className="text-gray-300 leading-7">
                  {text}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-20 px-6 bg-zinc-950">

        <div className="max-w-screen-2xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-black mb-4">
            WHY CHOOSE{" "}
            <span className="text-red-600">
              SAMPLUS
            </span>{" "}
            CAMERA?
          </h2>

          <div className="w-20 h-1 bg-red-600 mx-auto mb-8" />

          <p className="text-base md:text-xl text-gray-300 max-w-4xl mx-auto leading-7 mb-12">
            We are more than just a camera store. We are a one-stop shop for
            photographers, videographers, content creators, and businesses
            that want the best equipment and unmatched customer service.
          </p>

        </div>
      </section>

      {/* TRUSTED BRANDS */}
      <section className="py-10 px-6 bg-black border-t border-white/10">

        <div className="max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">

          <img
            src="/brands/canon.png"
            alt="Canon"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/nikon.png"
            alt="Nikon"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/sony.png"
            alt="Sony"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/panasonic.png"
            alt="Panasonic"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/lumix.png"
            alt="Lumix"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/dji.png"
            alt="DJI"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/blackmagic.png"
            alt="Blackmagic Design"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/red.png"
            alt="RED Digital Cinema"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/sigma.png"
            alt="Sigma"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/tamron.png"
            alt="Tamron"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

          <img
            src="/brands/godox.png"
            alt="Godox"
            className="h-12 md:h-20 w-auto max-w-full object-contain mx-auto"
          />

        </div>
      </section>

      {/* MPESA PAYMENT */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-black border-t border-white/10">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            PAY VIA{" "}
            <span className="text-green-500">
              M-PESA
            </span>
          </h2>

          <div className="w-24 h-1 bg-green-500 mx-auto mb-8" />

          <img
            src="/images/mpesa-till.jpg"
            alt="Samplus Camera M-Pesa Till Number"
            className="w-full rounded-3xl shadow-2xl"
          />

        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-10 px-6 bg-black border-t border-white/10"
      >

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-2xl md:text-5xl font-black text-red-500 mb-4 whitespace-nowrap">
            Contact Samplus Camera
          </h2>

          <p className="text-base md:text-lg text-gray-300 leading-6 md:leading-7 mb-4">
            📍 Simara Mall (Former Tuskys)<br />
            Opposite Kenya National Archives<br />
            Tom Mboya Street, Nairobi CBD<br />
            4th Floor, Room F64
          </p>

          <p className="text-2xl md:text-3xl font-black text-white mb-6">
            📞 0720 082 614
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-4">

            <a
              href="https://wa.me/254720082614"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 px-10 py-5 rounded-2xl font-bold text-xl transition"
            >
              Chat on WhatsApp
            </a>

            <a
              href="https://jiji.co.ke/shop/sampluscamera"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 px-10 py-5 rounded-2xl font-bold text-xl transition"
            >
              Visit Jiji Shop
            </a>

          </div>
        </div>

        <div className="mt-8 text-center">

          <h3 className="text-xl font-bold text-red-500 mb-4">
            Follow Samplus Camera
          </h3>

          <div className="flex flex-wrap justify-center gap-6 text-white">

            <a
              href="https://x.com/SamplusCamera"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              X (Twitter)
            </a>

            <a
              href="https://tiktok.com/@sampluscamera"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              TikTok
            </a>

            <a
              href="https://instagram.com/samplus_camera"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              Instagram
            </a>

            <a
              href="https://facebook.com/sampluscamera"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              Facebook
            </a>

            <a
              href="https://youtube.com/@sampluscamera"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              YouTube
            </a>

          </div>
        </div>
      </section>

    </main>
  );
}