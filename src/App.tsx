import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, Search, Globe, ShieldCheck, Award, Heart, Sparkles, 
  ArrowRight, X, Check, Lock, ChevronDown, Plus, Trash2, Edit3, Eye, 
  RotateCcw, Package, Clock, Compass, HelpCircle, User, SlidersHorizontal, Star, MessageCircle, Menu, Bookmark, MapPin, Gift, Send
} from 'lucide-react';
import { Product, CartItem, Order, LanguageCode, CurrencyCode, Category, ProductStatus } from './types';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import { TRANSLATIONS } from './utils/translations';
import { ConnectedImageJourney } from './components/ConnectedImageJourney';
import { FeelingsToTreasureTrail } from './components/FeelingsToTreasureTrail';
import { CinematicJourneyFilm, HeroPictureToFilmCard } from './components/CinematicJourneyFilm';

const CURRENCIES: Record<CurrencyCode, { symbol: string; rateToUSD: number }> = {
  USD: { symbol: '$', rateToUSD: 1 },
  INR: { symbol: '₹', rateToUSD: 83.5 },
  EUR: { symbol: '€', rateToUSD: 0.92 },
  JPY: { symbol: '¥', rateToUSD: 155 },
  GBP: { symbol: '£', rateToUSD: 0.79 },
  SGD: { symbol: 'S$', rateToUSD: 1.35 },
  AUD: { symbol: 'A$', rateToUSD: 1.52 }
};

export default function App() {
  // State management
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kora_katha_products_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kora_katha_cart_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('kora_katha_wishlist_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kora_katha_orders_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeCollection, setActiveCollection] = useState<string>('All');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'available' | 'sold'>('available');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  // Modals & Navigation
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customNoteInput, setCustomNoteInput] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);
  const pageContainerRef = useRef<HTMLDivElement | null>(null);
  const journeyTrailRef = useRef<HTMLDivElement | null>(null);

  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    name: 'Priya Sengupta',
    email: 'priyasengupta@example.com',
    phone: '+91 98765 43210',
    address: '12-A Heritage Lane, Civil Lines',
    country: 'India',
    paymentMethod: 'razorpay_sandbox'
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('kora_katha_products_v5', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kora_katha_cart_v5', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kora_katha_wishlist_v5', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('kora_katha_orders_v5', JSON.stringify(orders));
  }, [orders]);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Currency Converter helper
  const formatPrice = (usd: number, inr: number) => {
    const curr = CURRENCIES[currency];
    if (currency === 'INR') {
      return `₹${inr.toLocaleString()}`;
    }
    const converted = usd * curr.rateToUSD;
    return `${curr.symbol}${converted.toFixed(0)}`;
  };

  // Toggle Wishlist
  const toggleWishlist = (productId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  // Add to cart handler with strict 1-of-1 check & custom note
  const handleAddToCart = (product: Product, note?: string) => {
    if (product.status !== 'available') return;
    if (cart.some(item => item.product.id === product.id)) {
      alert('This unique 1-of-1 piece is already in your treasure bag.');
      setIsCartOpen(true);
      return;
    }
    setCart([...cart, { product, addedAt: Date.now(), customNote: note }]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  // Checkout execution with atomic stock update
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    for (const item of cart) {
      const currentProd = products.find(p => p.id === item.product.id);
      if (!currentProd || currentProd.status !== 'available') {
        alert(`Item "${item.product.title}" has just been acquired by another family member and is no longer available.`);
        setCart(cart.filter(i => i.product.id !== item.product.id));
        setIsCartOpen(false);
        return;
      }
    }

    const totalUSD = cart.reduce((sum, item) => sum + item.product.priceUSD, 0);
    const totalINR = cart.reduce((sum, item) => sum + item.product.priceINR, 0);

    const customNotesMap: Record<string, string> = {};
    cart.forEach(item => {
      if (item.customNote) {
        customNotesMap[item.product.id] = item.customNote;
      }
    });

    const newOrder: Order = {
      orderId: `KK-TREASURE-${Math.floor(100000 + Math.random() * 900000)}`,
      items: cart.map(i => i.product),
      totalUSD,
      totalINR,
      currency,
      customerName: checkoutForm.name,
      customerEmail: checkoutForm.email,
      customerPhone: checkoutForm.phone,
      shippingAddress: checkoutForm.address,
      country: checkoutForm.country,
      paymentMethod: checkoutForm.paymentMethod,
      paymentStatus: 'success',
      createdAt: new Date().toISOString(),
      customNotes: customNotesMap
    };

    const purchasedIds = cart.map(i => i.product.id);
    const updatedProducts = products.map(p => {
      if (purchasedIds.includes(p.id)) {
        return { ...p, status: 'sold' as ProductStatus };
      }
      return p;
    });

    setProducts(updatedProducts);
    setOrders([newOrder, ...orders]);
    setCart([]);
    setIsCheckoutOpen(false);
    setSuccessOrder(newOrder);
  };

  // Filter & Sort products
  const filteredProducts = products.filter(p => {
    if (availabilityFilter === 'available' && p.status !== 'available') return false;
    if (availabilityFilter === 'sold' && p.status !== 'sold') return false;
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;

    if (activeCollection === 'Words from the Heart' && p.category !== 'Stationery & Cards') return false;
    if (activeCollection === 'Little Moments of Warmth' && p.category !== 'Sculptural Candles') return false;
    if (activeCollection === 'Little Pieces of You' && p.category !== 'Jewellery & Art') return false;
    if (activeCollection === 'Treasures Made Just for You' && p.category !== 'Curated Gift Sets') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchId = p.id.toLowerCase().includes(q);
      const matchMaterial = p.materials.some(m => m.toLowerCase().includes(q));
      const matchRegion = p.region?.toLowerCase().includes(q) || false;
      const matchArtisan = p.artisanName?.toLowerCase().includes(q) || false;
      if (!matchTitle && !matchId && !matchMaterial && !matchRegion && !matchArtisan) {
        return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
    if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
    return 0;
  });

  const availableCount = products.filter(p => p.status === 'available').length;
  const soldCount = products.filter(p => p.status === 'sold').length;

  return (
    <div ref={pageContainerRef} className="min-h-screen bg-[#FAF6EE] text-[#2A2421] selection:bg-[#E8C5BC]/50 relative pb-20 md:pb-0">
      <ConnectedImageJourney containerRef={pageContainerRef} />
      
      {/* PRIVATE VAULT SCARCITY BAR */}
      <div className="bg-[#2D1F18] text-[#F4E6CE] text-[10px] sm:text-xs py-2.5 px-4 text-center tracking-[0.16em] uppercase font-serif flex items-center justify-center gap-3 border-b border-[#C8A26A]/45">
        <span className="truncate font-medium tabular-nums">
          Private Collector Archive · Only {availableCount} One-of-One Originals Remain · Never Restocked Once Claimed
        </span>
      </div>

      {/* 1. NAVIGATION & SEARCH HEADER */}
      <header className="sticky top-0 z-45 bg-[#FAF6EE]/95 backdrop-blur-md border-b-2 border-dashed border-[#A35C46]/40 px-4 sm:px-6 lg:px-12 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#543D35] hover:bg-[#F4EEDC] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <a href="#" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full overflow-hidden shadow-md shrink-0 bg-[#88010F] group-hover:scale-105 transition-transform">
                <img 
                  src="/src/assets/images/kora_katha_wax_seal_stamp.png" 
                  alt="Kora & Katha KK Wax Seal Stamp" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.05]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl tracking-tight font-bold text-[#543D35] leading-none">
                  Kora & Katha
                </span>
                <span className="font-handwriting text-xs text-[#A35C46] tracking-wide mt-0.5">
                  1-of-1 Handmade Atelier ✦
                </span>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-6 relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#A35C46]" />
            <input 
              type="text"
              placeholder="Search handmade cards, candles, jewellery & gifts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white rounded-full text-xs font-serif border border-[#A35C46]/40 focus:outline-none focus:ring-2 focus:ring-[#A35C46] shadow-inner"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative hidden sm:flex items-center bg-[#F4EEDC] rounded-full px-2 py-1 text-xs border border-[#A35C46]/40">
              <Globe className="w-3 h-3 text-[#543D35] mr-1" />
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-[#2A2421] font-medium focus:outline-none cursor-pointer text-xs"
                aria-label="Select Language"
              >
                <option value="en">EN</option>
                <option value="ja">JP</option>
                <option value="ko">KR</option>
                <option value="zh-cn">中</option>
                <option value="th">TH</option>
                <option value="id">ID</option>
                <option value="vi">VI</option>
                <option value="bn">BN</option>
                <option value="hi">HI</option>
              </select>
            </div>

            <button 
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2.5 text-[#543D35] hover:bg-[#F4EEDC] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="View Favorites"
              title="Saved Favorites"
            >
              <Heart className="w-5 h-5 text-[#A35C46]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#A35C46] text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shadow">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsAdminOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-serif text-[#543D35] bg-[#F4EEDC] hover:bg-[#543D35] hover:text-[#F4EEDC] rounded-full transition-all border border-[#A35C46]/40 shadow-sm"
              title="Admin Suite"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 bg-[#A35C46] text-[#FAF6EE] px-3.5 py-2 rounded-full text-xs font-serif font-semibold hover:bg-[#543D35] transition-all shadow-md min-h-[40px] min-w-[40px] justify-center"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#FAF6EE]" />
              <span className="hidden sm:inline">Bag</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#543D35] text-[#FAF6EE] w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border border-white shadow">
                  {cart.length}
                </span>
              )}
            </button>

          </div>

        </div>

        <div className="mt-2 md:hidden relative">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#A35C46]" />
          <input 
            type="text"
            placeholder="Search handmade treasures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white rounded-full text-xs font-serif border border-[#A35C46]/40 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
          />
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-start lg:hidden">
          <div className="bg-[#FAF6EE] w-4/5 max-w-xs h-full flex flex-col justify-between shadow-2xl border-r-4 border-[#A35C46] p-6 animate-in slide-in-from-left duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-dashed border-[#A35C46]/40 pb-4">
                <span className="font-serif text-2xl font-bold text-[#543D35]">Kora & Katha</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#F4EEDC] rounded-full">
                  <X className="w-5 h-5 text-[#543D35]" />
                </button>
              </div>

              <nav className="flex flex-col space-y-4 font-serif text-lg text-[#543D35]">
                <a href="#catalogue" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A35C46] py-2 border-b border-[#F4EEDC]">Catalogue</a>
                <a href="#journey" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A35C46] py-2 border-b border-[#F4EEDC]">The Journey Map</a>
                <a href="#making" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A35C46] py-2 border-b border-[#F4EEDC]">The Making</a>
                <a href="#family" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A35C46] py-2 border-b border-[#F4EEDC]">Our Family</a>
                <a href="#film" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A35C46] py-2 border-b border-[#F4EEDC]">Brand Film</a>
                <a href="#archive" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A35C46] py-2 border-b border-[#F4EEDC] flex items-center justify-between">
                  <span>Sold Archive</span>
                  <span className="bg-[#F4EEDC] px-2 py-0.5 rounded-full text-xs font-bold">{products.filter(p => p.status === 'sold').length}</span>
                </a>
                <button onClick={() => { setIsMobileMenuOpen(false); setIsWishlistOpen(true); }} className="text-left hover:text-[#A35C46] py-2 flex items-center justify-between border-b border-[#F4EEDC]">
                  <span>Favorites</span>
                  <span className="bg-[#F4EEDC] px-2 py-0.5 rounded-full text-xs font-bold">{wishlist.length}</span>
                </button>
                <button onClick={() => { setIsMobileMenuOpen(false); setIsAdminOpen(true); }} className="text-left hover:text-[#A35C46] py-2 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>Admin Suite</span>
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-dashed border-[#A35C46]/40 text-center font-serif text-xs text-[#2A2421]/60">
              <p>From Our Hands to Your Heart.</p>
            </div>
          </div>
        </div>
      )}

      {/* 2. HOMEPAGE STORYTELLING HERO */}
      <section className="relative overflow-hidden bg-[#F4EEDC] py-14 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-12 border-b-2 border-dashed border-[#A35C46]/40">
        <div className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none">
          <img 
            src="/src/assets/images/hero_craft_gallery_1797402986584.jpg" 
            alt="Journey of Little Treasures" 
            className="w-full h-full object-cover filter sepia-[0.3]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left relative z-20">
            
            <p className="text-[11px] sm:text-xs font-serif tracking-[0.2em] uppercase text-[#8C4835] font-semibold">
              Single-Edition Atelier · Strictly 1-of-1 Provenance
            </p>
            
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#543D35] leading-[1.12] text-balance">
              Every little treasure <br />
              <span className="italic text-[#A35C46]">exists only once.</span>
            </h1>
            
            <p className="font-serif text-base sm:text-xl text-[#2A2421]/85 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Handcrafted once by master artisans and sealed forever. Once an edition leaves our vault, the pattern is retired—you will never find these pieces anywhere else.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a 
                href="#catalogue"
                className="px-6 sm:px-8 py-3.5 bg-[#2D1F18] text-[#F8EDDB] font-serif text-xs sm:text-sm font-semibold rounded-full hover:bg-[#A35C46] transition-all shadow-lg flex items-center gap-2 tracking-wider min-h-[44px] border border-[#C8A26A]/45"
              >
                <span>Claim Before It&apos;s Gone</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a 
                href="#archive"
                className="px-6 sm:px-8 py-3.5 bg-[#FAF6EE] border border-[#A35C46]/70 text-[#543D35] font-serif text-xs sm:text-sm font-semibold rounded-full hover:bg-[#EAE2D0] transition-all tracking-wider shadow-sm min-h-[44px]"
              >
                View Retired Vault
              </a>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-xs font-serif text-[#543D35]/80 tabular-nums">
              <span>Edition 01 of 01</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#8C4835]">{availableCount} Unclaimed in Vault</span>
              <span aria-hidden="true">·</span>
              <span>{soldCount} Permanently Retired</span>
              <span aria-hidden="true">·</span>
              <span>Zero Restocks</span>
            </div>

          </div>

          <div className="lg:col-span-5 flex justify-center pt-4 lg:pt-0">
            <div data-journey-stop="hero" data-journey-group="hero" className="relative w-72 sm:w-80 hero-vintage-scrap-frame rotate-[2deg] rounded-[2px]">
              <div className="hero-scrap-tape" aria-hidden="true"></div>
              <HeroPictureToFilmCard />
              <div className="mt-3 flex items-center justify-between px-1">
                <p className="font-handwriting text-xl text-[#462C1E] flex-1 text-center">
                  "From Our Hands to Your Heart."
                </p>
                <span className="w-6 h-6 rounded-full bg-[#8E2F26]/90 border border-[#611B15] shadow-sm flex items-center justify-center text-[10px] text-[#F4D9B8] font-serif shrink-0" title="Wax Seal">
                  ✦
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. THE TREASURE MAP: 5 CONNECTED DESTINATIONS */}
      <section id="journey" className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3 relative z-20 bg-[#FAF6EE]/80 backdrop-blur-[1px] rounded-2xl px-4 py-2">
          <span className="font-handwriting text-3xl text-[#A35C46]">The Treasure Map Trail</span>
          <h2 className="font-serif text-4xl font-bold text-[#543D35]">A Journey Connected by Emotion</h2>
          <p className="font-serif text-sm text-[#2A2421]/70">
            Follow our illustrated trail from the initial spark of emotion to the moment your little treasure becomes an eternal memory.
          </p>
        </div>

        <div ref={journeyTrailRef} className="relative pt-4 pb-8">
          <FeelingsToTreasureTrail containerRef={journeyTrailRef} />

          <div className="grid grid-cols-1 md:grid-cols-6 gap-y-12 md:gap-6 items-start relative">
            {[
              {
                step: '01',
                title: 'The Feeling',
                desc: 'Where every creation begins—inspired by love, nostalgia and heartfelt intentions.',
                icon: Heart,
                bgImg: '/src/assets/images/journey_s1_card_painting_1797419788884.jpg',
                staggerDesktop: 'md:mt-12',
                staggerMobile: 'mr-auto w-[86%] sm:w-[78%] md:w-full',
                anchorPos: 'right-[-7px] top-1/2 -translate-y-1/2 md:right-[-7px] md:top-[38%]'
              },
              {
                step: '02',
                title: 'The Idea',
                desc: 'Where you share your personal requirements, names, dates and custom messages.',
                icon: Edit3,
                bgImg: '/src/assets/images/journey_s2_fountain_letter_1797419789570.jpg',
                staggerDesktop: 'md:mt-0',
                staggerMobile: 'ml-auto w-[86%] sm:w-[78%] md:w-full',
                anchorPos: 'left-[-7px] top-1/2 -translate-y-1/2 md:left-auto md:right-[-7px] md:top-[42%]'
              },
              {
                step: '03',
                title: 'The Making',
                desc: 'Where cards, candles and jewellery are lovingly handcrafted by skilled artisans.',
                icon: Sparkles,
                bgImg: '/src/assets/images/journey_s7_sculptural_candles_1797419791720.jpg',
                staggerDesktop: 'md:mt-24',
                staggerMobile: 'mr-auto w-[86%] sm:w-[78%] md:w-full',
                anchorPos: 'right-[-7px] top-1/2 -translate-y-1/2 md:left-[-7px] md:right-auto md:top-[32%]'
              },
              {
                step: '04',
                title: 'The Journey',
                desc: 'Where each treasure is wrapped with ribbons, pressed flowers and handwritten notes.',
                icon: Compass,
                bgImg: '/src/assets/images/journey_s3_closing_envelope_1797419789827.jpg',
                staggerDesktop: 'md:mt-14',
                staggerMobile: 'ml-auto w-[86%] sm:w-[78%] md:w-full',
                anchorPos: 'left-[-7px] top-1/2 -translate-y-1/2 md:left-auto md:right-[-7px] md:top-[45%]'
              },
              {
                step: '05',
                title: 'The Treasure',
                desc: 'Where the parcel reaches someone special and becomes a cherished memory.',
                icon: Gift,
                bgImg: '/src/assets/images/journey_s10_final_collection_1797419791910.jpg',
                staggerDesktop: 'md:mt-2',
                staggerMobile: 'mr-auto w-[86%] sm:w-[78%] md:w-full',
                anchorPos: 'right-[-7px] top-1/2 -translate-y-1/2 md:right-[-7px] md:top-[40%]'
              }
            ].map((dest, idx) => {
              const Icon = dest.icon;
              return (
                <div
                  key={dest.step}
                  data-journey-card={dest.step}
                  className={`scrapbook-note p-5 rounded-2xl flex flex-col justify-between relative group hover:scale-105 transition-transform ${dest.staggerDesktop} ${dest.staggerMobile}`}
                >
                  {/* Softly blurred relatable craft picture layer inside the box */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden z-0" aria-hidden="true">
                    <img
                      src={dest.bgImg}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover blur-[3px] scale-110 filter sepia-[0.15] transition-transform duration-700 group-hover:scale-115"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/80 via-[#FFFDF9]/70 to-[#FAF3E6]/82" />
                  </div>

                  {/* Invisible Trail Anchor Reference */}
                  <span
                    data-trail-anchor={dest.step}
                    className={`absolute ${dest.anchorPos} opacity-0 pointer-events-none w-1 h-1`}
                    aria-hidden="true"
                  />

                  <div className="absolute -top-3 -right-3 z-20 bg-[#A35C46] text-white font-serif w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow">
                    {dest.step}
                  </div>
                  <div className="space-y-3 relative z-10">
                    <div className="w-10 h-10 bg-[#F4EEDC]/95 rounded-full flex items-center justify-center text-[#A35C46] mb-2 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#543D35]">{dest.title}</h3>
                    <p className="font-serif text-xs text-[#2A2421]/85 leading-relaxed">{dest.desc}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-dashed border-[#A35C46]/30 font-handwriting text-sm text-[#A35C46] relative z-10">
                    Destination {idx + 1} ✦
                  </div>
                </div>
              );
            })}

            {/* Final Happy Customer Destination Node */}
            <div className="flex flex-col items-center justify-center text-center md:mt-4 relative z-20 ml-auto md:ml-0 w-[65%] md:w-full py-4">
              <div className="relative inline-flex items-center justify-center">
                <span
                  data-trail-anchor="end-x"
                  className="absolute -left-2 top-1/2 -translate-y-1/2 opacity-0 pointer-events-none w-1 h-1"
                  aria-hidden="true"
                />
                <div
                  data-journey-end="true"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#543D35] border-2 border-[#D9824C] overflow-hidden shadow-[0_0_24px_rgba(212,132,90,0.65)]"
                >
                  <img
                    src="/src/assets/images/happy_customer_gift_1797417181915.jpg"
                    alt="Happy customer smiling with customised handmade gift pack"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter sepia-[0.08]"
                  />
                </div>
              </div>
              <p className="font-serif text-sm font-bold text-[#543D35] mt-3">Memory Created</p>
              <p className="font-handwriting text-base text-[#A35C46]">From Our Hands to Your Heart</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURATED COLLECTIONS (Words from the Heart, Moments of Warmth, Pieces of You, Treasures Just For You) */}
      <section id="collections" className="py-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto bg-[#F4EEDC]/50 rounded-3xl border border-[#A35C46]/30 mb-12">
        <div className="text-center max-w-xl mx-auto mb-10 relative z-20">
          <span className="font-handwriting text-2xl text-[#A35C46]">Curated Collections</span>
          <h2 className="font-serif text-3xl font-bold text-[#543D35]">Treasures Categorized by Emotion</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              name: 'Words from the Heart',
              cat: 'Stationery & Cards',
              desc: 'Handmade personalised greeting cards & journals',
              img: '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg',
              paperClass: 'scrapbook-paper-aged rotate-[-1.2deg]',
              tapeStyle: 'bg-[#E6D3B3]/85 rotate-[-2deg]',
              labelClass: 'bg-[#FBF3E4]/85 border border-[#C8AD82]/70'
            },
            {
              name: 'Little Moments of Warmth',
              cat: 'Sculptural Candles',
              desc: 'Scented soy pillar & terracotta candles',
              img: '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg',
              paperClass: 'scrapbook-paper-sage rotate-[1deg]',
              tapeStyle: 'bg-[#DFC9A4]/85 rotate-[2deg]',
              labelClass: 'bg-[#FAF3E6]/92 border border-[#74826B]/40'
            },
            {
              name: 'Little Pieces of You',
              cat: 'Jewellery & Art',
              desc: 'Handcrafted temple brass & silver art',
              img: '/src/assets/images/indian_brass_jewellery_1797406886687.jpg',
              paperClass: 'scrapbook-paper-grid rotate-[-0.8deg]',
              tapeStyle: 'bg-[#D69D96]/75 rotate-[-1.5deg]',
              labelClass: 'bg-[#FAF2E1]/85 border border-[#C9B086]/70'
            },
            {
              name: 'Treasures Made Just for You',
              cat: 'Curated Gift Sets',
              desc: 'Personalised keepsake gift boxes',
              img: '/src/assets/images/bengali_gift_chest_1797406888324.jpg',
              paperClass: 'scrapbook-paper-kraft rotate-[1.4deg]',
              tapeStyle: 'bg-[#E8D5B7]/85 rotate-[1.5deg]',
              labelClass: 'bg-[#FAF1E0]/92 border border-[#A47B52]/50'
            }
          ].map(col => (
            <div 
              key={col.name}
              data-journey-stop={`col-${col.name}`}
              data-journey-group="collections"
              onClick={() => { setActiveCollection(col.name); setActiveCategory(col.cat); }}
              className={`scrapbook-paper-base ${col.paperClass} cursor-pointer group rounded-sm`}
            >
              <div className={`masking-tape ${col.tapeStyle}`} aria-hidden="true" />
              <div className="aspect-[4/3] overflow-hidden bg-[#EAD8B8] p-1 border border-[#8E6A47]/40 shadow-inner mb-3">
                <img src={col.img} alt={col.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter sepia-[0.12]" />
              </div>
              <div className={`${col.labelClass} px-2.5 py-2 rounded-[2px] shadow-sm`}>
                <h3 className="font-serif text-sm sm:text-base font-bold text-[#3D2820] leading-snug">{col.name}</h3>
                <p className="font-serif text-[11px] text-[#3D2820]/80 mt-0.5 leading-snug">{col.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* IRREPLACEABLE PROVENANCE LEDGER */}
      <section className="relative z-20 bg-[#2D1F18] text-[#F5EAD6] border-y border-[#C8A26A]/45 py-10 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#C8A26A]/25">
          <div className="pt-4 md:pt-0 md:pr-8 space-y-1.5">
            <p className="text-[11px] font-serif uppercase tracking-[0.18em] text-[#D7B27A]">01 · Strictly One-of-One</p>
            <h3 className="font-serif text-xl font-semibold text-[#FFF7EA]">Impossible to Duplicate</h3>
            <p className="font-serif text-xs sm:text-sm text-[#F5EAD6]/75 leading-relaxed">
              Every wildflower pressing, raw gemstone vein, and molten wax pour occurs once—even our own artisans cannot recreate an exact twin.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:px-8 space-y-1.5">
            <p className="text-[11px] font-serif uppercase tracking-[0.18em] text-[#D7B27A]">02 · Retired Upon Claim</p>
            <h3 className="font-serif text-xl font-semibold text-[#FFF7EA]">Never Restocked Anywhere</h3>
            <p className="font-serif text-xs sm:text-sm text-[#F5EAD6]/75 leading-relaxed">
              The moment a collector claims a piece, its mould is retired permanently into our Sold Archive—absent from any other storefront on earth.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:pl-8 space-y-1.5">
            <p className="text-[11px] font-serif uppercase tracking-[0.18em] text-[#D7B27A]">03 · Signed Archive Dossier</p>
            <h3 className="font-serif text-xl font-semibold text-[#FFF7EA]">Wax-Sealed Provenance</h3>
            <p className="font-serif text-xs sm:text-sm text-[#F5EAD6]/75 leading-relaxed">
              Each piece travels with its numbered registry certificate, hand-signed by the solitary village artisan who shaped it.
            </p>
          </div>
        </div>
      </section>

      {/* CATALOGUE SECTION */}
      <section id="catalogue" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        
        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12 border-b border-[#A35C46]/30 pb-6 bg-[#FAF6EE]/85 rounded-t-xl">
          <div>
            <span className="font-handwriting text-2xl text-[#A35C46]">Private Collector Vault</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#543D35] mt-1">The 1-of-1 Atelier Catalogue</h2>
            <p className="font-serif text-xs text-[#8C4835] mt-1.5 tabular-nums">
              {availableCount} unclaimed editions currently available · Once gone, retired forever
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 bg-[#F4EEDC] p-1.5 rounded-xl border border-[#A35C46]/40 overflow-x-auto max-w-full">
            {['All', 'Stationery & Cards', 'Sculptural Candles', 'Jewellery & Art', 'Curated Gift Sets'].map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setActiveCollection('All'); }}
                className={`px-3 sm:px-4 py-2 text-xs font-serif tracking-wider rounded-lg transition-all whitespace-nowrap min-h-[38px] flex items-center ${
                  activeCategory === cat && activeCollection === 'All'
                    ? 'bg-[#543D35] text-[#FAF6EE] shadow-sm font-semibold' 
                    : 'text-[#543D35] hover:text-[#A35C46]'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-20 bg-[#F4EEDC]/95 p-4 rounded-2xl mb-8 sm:mb-10 flex flex-col md:flex-row gap-4 items-center justify-between border border-[#A35C46]/40">
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#A35C46]" />
            <input 
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl text-xs sm:text-sm font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-end">
            
            <div className="flex items-center bg-white rounded-xl p-1 border border-[#A35C46]/40 overflow-x-auto">
              <button
                onClick={() => setAvailabilityFilter('available')}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-serif rounded-lg transition-colors whitespace-nowrap ${
                  availabilityFilter === 'available' ? 'bg-[#543D35] text-white font-semibold' : 'text-[#543D35] hover:text-[#2A2421]'
                }`}
              >
                Available Only
              </button>
              <button
                onClick={() => setAvailabilityFilter('sold')}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-serif rounded-lg transition-colors whitespace-nowrap ${
                  availabilityFilter === 'sold' ? 'bg-[#543D35] text-white font-semibold' : 'text-[#543D35] hover:text-[#2A2421]'
                }`}
              >
                Sold Archive ({products.filter(p => p.status === 'sold').length})
              </button>
              <button
                onClick={() => setAvailabilityFilter('all')}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-serif rounded-lg transition-colors whitespace-nowrap ${
                  availabilityFilter === 'all' ? 'bg-[#543D35] text-white font-semibold' : 'text-[#543D35] hover:text-[#2A2421]'
                }`}
              >
                All
              </button>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white px-3 py-2.5 rounded-xl text-xs sm:text-sm font-serif border border-[#A35C46]/40 focus:outline-none focus:ring-2 focus:ring-[#A35C46] cursor-pointer"
              aria-label="Sort by"
            >
              <option value="newest">Newest Discovery</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

          </div>

        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#F4EEDC]/40 rounded-3xl border-2 border-dashed border-[#A35C46]/50">
            <Package className="w-12 h-12 text-[#A35C46] mx-auto mb-4 stroke-1" />
            <h3 className="font-serif text-2xl font-bold text-[#543D35]">No matching creations found</h3>
            <p className="text-xs font-serif text-[#2A2421]/70 mt-2">Try adjusting your search criteria or switch to view the sold archive.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product, index) => {
              const isAvailable = product.status === 'available';
              const isInCart = cart.some(i => i.product.id === product.id);
              const isFav = wishlist.includes(product.id);
              const rotation = index % 2 === 0 ? 'rotate-[1deg]' : 'rotate-[-1deg]';
              return (
                <div 
                  key={product.id}
                  data-journey-stop={`prod-${product.id}`}
                  data-journey-group="catalogue"
                  className={`scrapbook-grid-sheet ${rotation} flex flex-col justify-between rounded-[2px] ${
                    !isAvailable ? 'opacity-85' : ''
                  }`}
                >
                  <div className="scrapbook-kraft-mount">
                    <div className="catalogue-tape" aria-hidden="true" />
                    <div 
                      className="relative aspect-[4/3] bg-[#EAD8B8] overflow-hidden cursor-pointer border border-[#6E4927]/35"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <img 
                        src={product.images[0]} 
                        alt={product.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isAvailable ? 'filter sepia-[0.1] hover:scale-105' : 'filter grayscale-[55%] brightness-75'
                        }`}
                      />
                      
                      <div className="absolute top-1.5 left-1.5">
                        {isAvailable ? (
                          <span className="bg-[#2D1F18]/92 text-[#F5E4C8] border border-[#C8A26A]/60 text-[8px] sm:text-[9px] font-serif uppercase tracking-[0.14em] px-2 py-0.5 shadow">
                            1 of 1 · {product.id}
                          </span>
                        ) : (
                          <span className="bg-[#241B16]/90 text-[#EAD8B8] border border-[#8E2F26]/70 text-[8px] sm:text-[9px] font-serif uppercase tracking-[0.14em] px-2 py-0.5 shadow">
                            Claimed Forever
                          </span>
                        )}
                      </div>

                      {!isAvailable && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <span className="border-2 border-[#FAF6EE]/80 bg-[#5C1F1A]/80 text-[#FAF6EE] font-serif text-[10px] sm:text-xs uppercase tracking-[0.2em] px-3 py-1 -rotate-12 shadow-lg">
                            Retired · Gone
                          </span>
                        </div>
                      )}

                      <button
                        onClick={(e) => toggleWishlist(product.id, e)}
                        className="absolute top-2 right-2 p-2 bg-[#FAF6EE]/90 hover:bg-[#FAF6EE] rounded-full shadow transition-transform hover:scale-110 min-h-[36px] min-w-[36px] flex items-center justify-center"
                        title={isFav ? "Remove from Favorites" : "Save to Favorites"}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-[#A35C46] text-[#A35C46]' : 'text-[#2A2421]'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
                    <div>
                      <span className="text-[9px] sm:text-[10px] uppercase font-serif text-[#8C4835] font-semibold tracking-wider block truncate">
                        {product.category} · {product.region}
                      </span>
                      
                      <h3 
                        onClick={() => setSelectedProduct(product)}
                        className="font-serif text-xs sm:text-base font-bold text-[#3D2820] line-clamp-2 hover:underline cursor-pointer mt-0.5"
                      >
                        {product.title}
                      </h3>

                      <p className="mt-1 text-[10px] font-serif text-[#543D35]/75 truncate">
                        {product.artisanName} · {isAvailable ? 'Never Restocked' : 'Permanently Archived'}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-dashed border-[#8E7C5C]/45 flex items-center justify-between gap-1">
                      <span className="font-serif text-sm sm:text-lg font-bold text-[#3D2820] truncate tabular-nums">
                        {formatPrice(product.priceUSD, product.priceINR)}
                      </span>

                      {isAvailable ? (
                        <button
                          onClick={() => handleAddToCart(product)}
                          className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[10px] sm:text-xs font-serif font-semibold transition-colors shadow-sm whitespace-nowrap min-h-[34px] flex items-center ${
                            isInCart
                              ? 'bg-[#2D1F18] text-[#E6C999] border border-[#C8A26A]/50'
                              : 'bg-[#A35C46] text-[#FAF6EE] hover:bg-[#2D1F18]'
                          }`}
                        >
                          {isInCart ? 'In Your Vault Bag' : 'Claim 1-of-1'}
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="text-[10px] sm:text-[11px] font-serif text-[#543D35]/75 hover:text-[#A35C46] italic whitespace-nowrap underline-offset-2 hover:underline"
                        >
                          View Archive
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 6. OUR MAKING JOURNEY ("Little things, made with lots of love.") */}
      <section id="making" className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto bg-[#F4EEDC]/40 border-t border-b border-[#A35C46]/30">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 relative z-20">
          <span className="font-handwriting text-3xl text-[#A35C46]">Atelier Craftsmanship</span>
          <h2 className="font-serif text-4xl font-bold text-[#543D35]">Little things, made with lots of love.</h2>
          <p className="font-serif text-sm text-[#2A2421]/70">
            Witness the unhurried handmade steps behind our cards, scented candles, and temple jewellery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div data-journey-stop="making-cards" data-journey-group="making" className="polaroid-card p-6 space-y-4">
            <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
              <img src="/src/assets/images/bengali_kantha_stationery_1797406887565.jpg" alt="Making Cards" className="w-full h-full object-cover filter sepia-[0.1]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#543D35]">Handmade Cards & Stationery</h3>
            <ul className="space-y-1.5 font-serif text-xs text-[#2A2421]/80">
              <li>✦ Selecting cotton rag paper pulp</li>
              <li>✦ Sketching & pressing dried flora</li>
              <li>✦ Traditional Kantha spine stitching</li>
              <li>✦ Hand-stamping 24k gold leaf</li>
            </ul>
          </div>

          <div data-journey-stop="making-candles" data-journey-group="making" className="polaroid-card p-6 space-y-4">
            <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
              <img src="/src/assets/images/bengali_terracotta_candle_1797406888361.jpg" alt="Making Candles" className="w-full h-full object-cover filter sepia-[0.1]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#543D35]">Scented Soy & Terracotta Candles</h3>
            <ul className="space-y-1.5 font-serif text-xs text-[#2A2421]/80">
              <li>✦ Wheel-throwing unglazed terracotta</li>
              <li>✦ Blending organic soy & beeswax</li>
              <li>✦ Infusing vetiver & sandalwood oils</li>
              <li>✦ Hand-pouring in small batches</li>
            </ul>
          </div>

          <div data-journey-stop="making-jewellery" data-journey-group="making" className="polaroid-card p-6 space-y-4">
            <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
              <img src="/src/assets/images/indian_brass_jewellery_1797406886687.jpg" alt="Making Jewellery" className="w-full h-full object-cover filter sepia-[0.1]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#543D35]">Handmade Jewellery & Art</h3>
            <ul className="space-y-1.5 font-serif text-xs text-[#2A2421]/80">
              <li>✦ Casting bell-metal temple brass</li>
              <li>✦ Setting uncut kemp rubies</li>
              <li>✦ Plating in 24k antique gold foil</li>
              <li>✦ Rigorous quality & polish check</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. 20-SECOND CINEMATIC HANDMADE JOURNEY */}
      <section id="film" className="py-20 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <div className="scrapbook-note p-6 sm:p-10 rounded-3xl space-y-6">
          <span className="font-handwriting text-3xl text-[#A35C46]">A Short Film</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#543D35] text-balance">
            From Emotion to Handmade Treasure
          </h2>
          <p className="font-serif text-sm text-[#2A2421]/80 max-w-xl mx-auto">
            Watch delicate brushstrokes, fountain ink, warm sealing wax, pressed blooms, glowing floral candles, and heirloom stones come together in a twenty-second visual story.
          </p>

          <CinematicJourneyFilm />
        </div>
      </section>

      {/* 7. THE FAMILY SECTION ("More than customers. Part of our family.") */}
      <section id="family" className="py-20 px-4 sm:px-6 lg:px-12 bg-[#F4EEDC]/40">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 relative z-20">
            <span className="font-handwriting text-3xl text-[#A35C46]">Our Growing Family</span>
            <h2 className="font-serif text-4xl font-bold text-[#543D35]">More than customers. Part of our family.</h2>
            <p className="font-serif text-sm text-[#2A2421]/70">
              Real memories, anniversary surprises, and unboxing moments shared by our beloved collectors across the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div data-journey-stop="family-1" data-journey-group="family" className="scrapbook-note p-6 rounded-xl space-y-4 rotate-[-1deg]">
              <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
                <img src="/src/assets/images/bengali_gift_chest_1797406888324.jpg" alt="Family moment 1" className="w-full h-full object-cover filter sepia-[0.1]" />
              </div>
              <div className="flex items-center gap-1 text-[#A35C46]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-serif text-sm text-[#2A2421] italic">
                "Receiving the Royal Kemp Brass Cuff felt like unboxing a family heirloom. Knowing nobody else in the world wears this exact piece makes it priceless."
              </p>
              <div>
                <p className="font-serif font-bold text-[#543D35] text-sm">Aarohi Mehta</p>
                <p className="font-handwriting text-sm text-[#A35C46]">Mumbai, India · Family Member since 2024</p>
              </div>
            </div>

            <div data-journey-stop="family-2" data-journey-group="family" className="scrapbook-note p-6 rounded-xl space-y-4 rotate-[1deg]">
              <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
                <img src="/src/assets/images/bengali_kantha_stationery_1797406887565.jpg" alt="Family moment 2" className="w-full h-full object-cover filter sepia-[0.1]" />
              </div>
              <div className="flex items-center gap-1 text-[#A35C46]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-serif text-sm text-[#2A2421] italic">
                "The botanical journal set arrived in Tokyo packed in exquisite mulberry paper. The handmade rag paper texture is pure vintage poetry."
              </p>
              <div>
                <p className="font-serif font-bold text-[#543D35] text-sm">Kenji Takahashi</p>
                <p className="font-handwriting text-sm text-[#A35C46]">Tokyo, Japan · Family Member since 2025</p>
              </div>
            </div>

            <div data-journey-stop="family-3" data-journey-group="family" className="scrapbook-note p-6 rounded-xl space-y-4 rotate-[-0.5deg]">
              <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
                <img src="/src/assets/images/bengali_terracotta_candle_1797406888361.jpg" alt="Family moment 3" className="w-full h-full object-cover filter sepia-[0.1]" />
              </div>
              <div className="flex items-center gap-1 text-[#A35C46]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-serif text-sm text-[#2A2421] italic">
                "The sculptural terracotta candle fills my room with the most grounding vetiver aroma. Unmatched nostalgic elegance and family warmth."
              </p>
              <div>
                <p className="font-serif font-bold text-[#543D35] text-sm">Clara Dupont</p>
                <p className="font-handwriting text-sm text-[#A35C46]">Singapore · Family Member since 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLD ARCHIVE SECTION */}
      <section id="archive" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12 border-b border-[#A35C46]/30 pb-6 bg-[#FAF6EE]/85">
          <div>
            <span className="font-handwriting text-2xl text-[#A35C46]">Gone Forever · Retired Vault</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#543D35] mt-1">
              Claimed Editions ({soldCount})
            </h2>
          </div>
          <p className="font-serif text-xs sm:text-sm text-[#2A2421]/75 max-w-md">
            Every creation below was crafted once, acquired by a collector, and retired permanently. If you missed one of these editions, it will never be remade or found anywhere again.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.filter(p => p.status === 'sold').map((product) => (
            <div
              key={product.id}
              data-journey-stop={`archive-${product.id}`}
              data-journey-group="archive"
              onClick={() => setSelectedProduct(product)}
              className="polaroid-card opacity-90 cursor-pointer group"
            >
              <div className="aspect-[4/3] rounded overflow-hidden mb-2 bg-[#2A2421] relative">
                <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover grayscale-[45%] brightness-80 group-hover:scale-105 transition-transform duration-500" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="border-2 border-[#FAF6EE]/80 bg-[#5C1F1A]/80 text-[#FAF6EE] font-serif text-[10px] sm:text-xs uppercase tracking-[0.2em] px-3 py-1 -rotate-12 shadow-lg">
                    Claimed · Retired
                  </span>
                </div>
              </div>
              <h4 className="font-serif text-xs sm:text-sm font-bold text-[#543D35] line-clamp-1">{product.title}</h4>
              <div className="flex items-center justify-between text-[11px] sm:text-xs font-serif text-[#2A2421]/65 mt-1">
                <span>{product.id} · 1/1</span>
                <span className="font-bold text-[#A35C46] tabular-nums">{formatPrice(product.priceUSD, product.priceINR)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL JOURNEY DESTINATION MARKER (PARCHMENT END-CAP BEFORE FOOTER) */}
      <section className="pt-8 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto space-y-3 relative z-20">
          <div className="h-14 flex items-center justify-center">
            <div data-journey-end="true" className="w-10 h-10" aria-hidden="true" />
          </div>
          <p className="font-handwriting text-3xl text-[#A35C46]">
            "YOU ARE OUR LITTLE TREASURE."
          </p>
          <p className="font-serif text-xs text-[#543D35]/75">
            Every picture is a destination · From Our Hands to Your Heart ✦
          </p>
        </div>
      </section>

      {/* MOBILE STICKY BOTTOM BAR (WhatsApp & Cart Access) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF6EE]/95 backdrop-blur-sm border-t-2 border-dashed border-[#A35C46]/50 px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
        <a 
          href="https://wa.me/919876543210?text=Hello%20Kora%20%26%20Katha%20Family,%20I%20would%20like%20to%20enquire%20about%20a%20custom%20handmade%20treasure." 
          target="_blank" 
          rel="noreferrer"
          className="flex-1 py-2.5 bg-[#8A9A86] text-[#FAF6EE] rounded-xl text-xs font-serif font-semibold flex items-center justify-center gap-2 shadow min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Family Chat</span>
        </a>

        <button 
          onClick={() => setIsCartOpen(true)}
          className="flex-1 py-2.5 bg-[#A35C46] text-[#FAF6EE] rounded-xl text-xs font-serif font-semibold flex items-center justify-center gap-2 shadow min-h-[44px]"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Bag ({cart.length})</span>
        </button>
      </div>

      {/* FOOTER */}
      <footer className="relative z-20 bg-[#543D35] text-[#F4EEDC] py-16 px-4 sm:px-6 lg:px-12 border-t-2 border-dashed border-[#A35C46]/55">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-3xl font-bold text-white tracking-wide">KORA & KATHA</span>
            <p className="font-serif text-sm text-[#F4EEDC]/80 leading-relaxed font-light">
              "We are not just a store. We are a family. From Our Hands to Your Heart."
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#A35C46] text-white px-4 py-2.5 rounded-full text-xs font-serif font-semibold hover:bg-[#FAF6EE] hover:text-[#543D35] transition-all shadow min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
            <p className="font-handwriting text-xl text-[#E8C5BC] pt-2">
              Every little treasure has a story. Every story connects a heart. ✦
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 font-serif">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">The Journey Map</h4>
            <ul className="space-y-2 text-[#F4EEDC]/80 text-sm">
              <li><a href="#journey" className="hover:text-white transition-colors">01. The Feeling</a></li>
              <li><a href="#journey" className="hover:text-white transition-colors">02. The Idea</a></li>
              <li><a href="#making" className="hover:text-white transition-colors">03. The Making</a></li>
              <li><a href="#journey" className="hover:text-white transition-colors">04. The Journey</a></li>
              <li><a href="#catalogue" className="hover:text-white transition-colors">05. The Treasure</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 font-serif">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">Our Family Promise</h4>
            <p className="text-xs text-[#F4EEDC]/80 leading-relaxed">
              Secure worldwide air courier dispatch from our family studios in Jaipur & West Bengal. Packaged in archival tissue and pressed floral boxes with love.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="bg-white/10 px-2.5 py-1 rounded text-[10px] font-mono">USD ($)</span>
              <span className="bg-white/10 px-2.5 py-1 rounded text-[10px] font-mono">INR (₹)</span>
              <span className="bg-white/10 px-2.5 py-1 rounded text-[10px] font-mono">EUR (€)</span>
              <span className="bg-white/10 px-2.5 py-1 rounded text-[10px] font-mono">JPY (¥)</span>
              <span className="bg-white/10 px-2.5 py-1 rounded text-[10px] font-mono">SGD (S$)</span>
            </div>
          </div>

        </div>
      </footer>

      {/* ================= MODALS & DRAWERS ================= */}

      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF6EE] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-[#A35C46]/50 p-6 relative animate-in fade-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 bg-white hover:bg-[#F4EEDC] text-[#2A2421] p-2.5 rounded-full shadow-md transition-all border border-[#A35C46] min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2 sm:pt-0">
              <div className="polaroid-card rotate-[-1deg] max-w-sm mx-auto md:max-w-none w-full relative">
                <div className="aspect-[4/3] rounded overflow-hidden bg-[#FAF6EE]">
                  <img src={selectedProduct.images[0]} alt={selectedProduct.title} className="w-full h-full object-cover filter sepia-[0.1]" />
                </div>
                <button
                  onClick={(e) => toggleWishlist(selectedProduct.id, e)}
                  className="absolute bottom-4 right-4 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-transform hover:scale-110 min-h-[44px] min-w-[44px] flex items-center justify-center"
                  title="Save to Favorites"
                >
                  <Heart className={`w-5 h-5 ${wishlist.includes(selectedProduct.id) ? 'fill-[#A35C46] text-[#A35C46]' : 'text-[#2A2421]'}`} />
                </button>
                <p className="font-handwriting text-xl sm:text-2xl text-[#543D35] text-center mt-2">
                  ID: {selectedProduct.id} · {selectedProduct.region}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[11px] uppercase font-serif tracking-[0.18em] font-semibold text-[#A35C46]">
                    Archive Registry {selectedProduct.id} · {selectedProduct.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#543D35] mt-1">
                    {selectedProduct.title}
                  </h2>
                  <p className="font-handwriting text-xl sm:text-2xl text-[#A35C46]">
                    Handcrafted Once by {selectedProduct.artisanName}
                  </p>
                </div>

                <div className="bg-[#2D1F18] text-[#F5E4C8] px-3.5 py-2.5 rounded-lg border border-[#C8A26A]/45 font-serif text-xs leading-snug">
                  {selectedProduct.status === 'available' ? (
                    <>
                      <strong className="text-[#E6C999] uppercase tracking-wider text-[11px] block">
                        Edition 1 of 1 · Strictly Unrepeatable
                      </strong>
                      Only this single physical piece exists anywhere. Once purchased, it retires permanently from production.
                    </>
                  ) : (
                    <>
                      <strong className="text-[#E6C999] uppercase tracking-wider text-[11px] block">
                        Permanently Claimed & Retired
                      </strong>
                      This singular edition has already entered a private collection and will never be recreated.
                    </>
                  )}
                </div>

                <p className="font-serif text-sm text-[#2A2421]/90 leading-relaxed">
                  {selectedProduct.story}
                </p>

                {selectedProduct.status === 'available' && (
                  <div className="bg-[#F4EEDC]/80 p-3.5 rounded-2xl border border-[#A35C46]/40 space-y-1.5">
                    <label className="block text-[11px] uppercase font-serif font-bold text-[#543D35]">
                      Personalisation / Handwritten Note for Recipient
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g. 'Happy Birthday Priya! With love from Rohit'"
                      value={customNoteInput}
                      onChange={(e) => setCustomNoteInput(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl text-xs font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
                    />
                    <p className="text-[10px] text-[#2A2421]/60 font-serif">Hand-inscribed onto vintage deckle cotton paper alongside your wax-sealed certificate of provenance.</p>
                  </div>
                )}

                <div className="space-y-1 font-serif text-xs text-[#2A2421]/80 pt-1">
                  <p><strong className="text-[#543D35]">Materials:</strong> {selectedProduct.materials.join(', ')}</p>
                  <p><strong className="text-[#543D35]">Dimensions:</strong> {selectedProduct.dimensions} ({selectedProduct.weight})</p>
                </div>

                <div className="pt-3 border-t border-dashed border-[#A35C46]/40 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-serif text-[#2A2421]/60 block font-medium">Sole Edition Value</span>
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-[#543D35] tabular-nums">
                      {formatPrice(selectedProduct.priceUSD, selectedProduct.priceINR)}
                    </span>
                  </div>

                  {selectedProduct.status === 'available' ? (
                    <div className="flex gap-2">
                      <a 
                        href={`https://wa.me/919876543210?text=Hello%20Kora%20%26%20Katha%20Family,%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(selectedProduct.title)}%20(${selectedProduct.id}).`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-3 bg-[#8A9A86] text-white rounded-xl text-xs font-serif font-semibold hover:bg-[#543D35] transition-all flex items-center justify-center min-h-[44px]"
                        title="Enquire on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => {
                          handleAddToCart(selectedProduct, customNoteInput);
                          setSelectedProduct(null);
                          setCustomNoteInput('');
                        }}
                        className="px-5 py-3 bg-[#2D1F18] text-[#F8EDDB] hover:bg-[#A35C46] rounded-xl text-xs sm:text-sm font-serif font-semibold transition-all shadow-md min-h-[44px] border border-[#C8A26A]/40"
                      >
                        {cart.some(i => i.product.id === selectedProduct.id) ? 'Reserved in Bag' : 'Claim 1-of-1 Piece'}
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs font-serif font-semibold text-[#5C1F1A] italic bg-[#F4EEDC] border border-[#A35C46]/40 px-4 py-2 rounded-xl">
                      Retired Forever
                    </span>
                  )}
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* SHOPPING BAG DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#FAF6EE] w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l-4 border-[#A35C46] animate-in slide-in-from-right duration-300">
            
            <div className="p-6 border-b border-dashed border-[#A35C46]/50 flex items-center justify-between bg-[#F4EEDC]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#543D35]" />
                <h3 className="font-serif text-xl font-bold text-[#543D35]">Your Treasure Bag</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-[#FAF6EE] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <Package className="w-12 h-12 text-[#A35C46] mx-auto stroke-1" />
                  <p className="font-serif text-xs text-[#2A2421]/70 max-w-xs mx-auto">Your bag is currently empty. Every piece is strictly 1-of-1.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="polaroid-card p-3 flex gap-3 items-center">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-16 h-16 object-cover rounded bg-[#FAF6EE]" />
                    <div className="flex-1">
                      <span className="text-[10px] uppercase font-serif font-bold text-[#A35C46]">{item.product.id}</span>
                      <h4 className="font-serif text-sm font-bold text-[#543D35] line-clamp-1">{item.product.title}</h4>
                      {item.customNote && (
                        <p className="text-[10px] text-[#A35C46] italic font-serif">Note: "{item.customNote}"</p>
                      )}
                      <p className="font-serif font-bold text-sm text-[#543D35] mt-1">
                        {formatPrice(item.product.priceUSD, item.product.priceINR)}
                      </p>
                    </div>
                    <button 
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="text-[#543D35]/60 hover:text-red-600 p-2 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-[#F4EEDC] border-t border-dashed border-[#A35C46]/50 space-y-4">
                <div className="flex items-center justify-between font-serif">
                  <span className="text-xs font-medium text-[#2A2421]/75">Subtotal</span>
                  <span className="text-2xl font-bold text-[#543D35]">
                    {formatPrice(
                      cart.reduce((s, i) => s + i.product.priceUSD, 0),
                      cart.reduce((s, i) => s + i.product.priceINR, 0)
                    )}
                  </span>
                </div>
                <p className="text-[10px] font-serif text-[#2A2421]/60 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#A35C46]" />
                  From Our Hands to Your Heart · Insured Dispatch
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 bg-[#A35C46] text-[#FAF6EE] hover:bg-[#543D35] rounded-xl text-xs font-serif font-semibold transition-all shadow-lg text-center tracking-wide min-h-[44px]"
                >
                  Proceed to Family Checkout
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* WISHLIST DRAWER */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#FAF6EE] w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l-4 border-[#A35C46] animate-in slide-in-from-right duration-300">
            
            <div className="p-6 border-b border-dashed border-[#A35C46]/50 flex items-center justify-between bg-[#F4EEDC]">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#A35C46] fill-[#A35C46]" />
                <h3 className="font-serif text-xl font-bold text-[#543D35]">Saved Favorites ({wishlist.length})</h3>
              </div>
              <button onClick={() => setIsWishlistOpen(false)} className="p-2 hover:bg-[#FAF6EE] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-4">
              {wishlist.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <Heart className="w-12 h-12 text-[#A35C46] mx-auto stroke-1" />
                  <p className="font-serif text-xs text-[#2A2421]/70 max-w-xs mx-auto">No saved favorites yet. Click the heart icon on any product card to save unique treasures.</p>
                </div>
              ) : (
                products.filter(p => wishlist.includes(p.id)).map((product) => (
                  <div key={product.id} className="polaroid-card p-3 flex gap-3 items-center">
                    <img src={product.images[0]} alt={product.title} className="w-16 h-16 object-cover rounded bg-[#FAF6EE]" />
                    <div className="flex-1">
                      <span className="text-[10px] uppercase font-serif font-bold text-[#A35C46]">{product.id}</span>
                      <h4 className="font-serif text-sm font-bold text-[#543D35] line-clamp-1">{product.title}</h4>
                      <p className="font-serif font-bold text-sm text-[#543D35] mt-1">
                        {formatPrice(product.priceUSD, product.priceINR)}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      {product.status === 'available' && (
                        <button 
                          onClick={() => {
                            handleAddToCart(product);
                            toggleWishlist(product.id);
                          }}
                          className="px-2.5 py-1 bg-[#A35C46] text-white rounded text-[10px] font-serif font-semibold"
                        >
                          Add
                        </button>
                      )}
                      <button 
                        onClick={() => toggleWishlist(product.id)}
                        className="text-[#543D35]/60 hover:text-red-600 p-1.5 text-center text-[10px] font-serif"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF6EE] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-4 border-[#A35C46]/50 relative animate-in fade-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white hover:bg-[#F4EEDC] text-[#2A2421] p-2 rounded-full shadow border border-[#A35C46] min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#543D35] mb-1">Family Treasure Checkout</h3>
            <p className="font-serif text-xs text-[#2A2421]/70 mb-6">Enter your delivery details. Your little treasure is atomically reserved.</p>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase font-serif font-bold text-[#543D35] mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={checkoutForm.name}
                    onChange={(e) => setCheckoutForm({...checkoutForm, name: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white rounded-xl text-xs font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase font-serif font-bold text-[#543D35] mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={checkoutForm.email}
                    onChange={(e) => setCheckoutForm({...checkoutForm, email: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white rounded-xl text-xs font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase font-serif font-bold text-[#543D35] mb-1">Phone Number</label>
                  <input 
                    type="text" 
                    required
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white rounded-xl text-xs font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase font-serif font-bold text-[#543D35] mb-1">Country / Region</label>
                  <select 
                    value={checkoutForm.country}
                    onChange={(e) => setCheckoutForm({...checkoutForm, country: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white rounded-xl text-xs font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
                  >
                    <option value="India">India</option>
                    <option value="Japan">Japan</option>
                    <option value="South Korea">South Korea</option>
                    <option value="Singapore">Singapore</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                    <option value="Germany">Germany</option>
                    <option value="Other">Other International</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase font-serif font-bold text-[#543D35] mb-1">Delivery Address</label>
                <textarea 
                  rows={2}
                  required
                  value={checkoutForm.address}
                  onChange={(e) => setCheckoutForm({...checkoutForm, address: e.target.value})}
                  className="w-full px-4 py-2.5 bg-white rounded-xl text-xs font-serif border border-[#A35C46]/50 focus:outline-none focus:ring-2 focus:ring-[#A35C46]"
                />
              </div>

              <div className="bg-[#F4EEDC] p-4 rounded-2xl border border-[#A35C46]/50 flex items-center justify-between font-serif">
                <div>
                  <p className="text-xs font-semibold text-[#543D35]">Total Investment</p>
                  <p className="text-[10px] text-[#2A2421]/70">Includes insured express worldwide courier</p>
                </div>
                <span className="text-2xl font-bold text-[#543D35]">
                  {formatPrice(
                    cart.reduce((s, i) => s + i.product.priceUSD, 0),
                    cart.reduce((s, i) => s + i.product.priceINR, 0)
                  )}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#A35C46] text-[#FAF6EE] hover:bg-[#543D35] rounded-xl text-xs font-serif font-semibold transition-all shadow-xl tracking-wide flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Lock className="w-4 h-4 text-[#FAF6EE]" />
                <span>Confirm & Complete Secure Family Payment</span>
              </button>
            </form>

          </div>
        </div>
      )}

      {/* ORDER SUCCESS MODAL */}
      {successOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF6EE] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-[#A35C46]/50 text-center space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
            
            <div className="w-16 h-16 bg-[#543D35] text-[#FAF6EE] rounded-full flex items-center justify-center mx-auto shadow-lg">
              <Check className="w-8 h-8 text-[#A35C46]" />
            </div>

            <div>
              <span className="font-handwriting text-3xl text-[#A35C46]">Welcome to the Family</span>
              <h3 className="font-serif text-3xl font-bold text-[#543D35] mt-1">Your Treasure is on its Way</h3>
              <p className="font-serif text-xs text-[#2A2421]/70 mt-2">
                Order <strong className="font-mono">{successOrder.orderId}</strong> has been received with love. Our family has begun handcrafting your little treasure.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#A35C46]/40 text-left space-y-2 font-serif text-xs">
              <p><strong className="text-[#543D35]">Family Member:</strong> {successOrder.customerName}</p>
              <p><strong className="text-[#543D35]">Email:</strong> {successOrder.customerEmail}</p>
              <p><strong className="text-[#543D35]">Destination:</strong> {successOrder.shippingAddress}, {successOrder.country}</p>
              <div className="pt-2 border-t border-dashed border-[#A35C46]/40">
                <p className="font-semibold text-[#543D35] mb-1">Adopted Treasures:</p>
                {successOrder.items.map(item => (
                  <p key={item.id} className="text-[11px] text-[#2A2421]/80">· {item.title} ({item.id})</p>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSuccessOrder(null)}
              className="w-full py-3.5 bg-[#543D35] text-[#FAF6EE] hover:bg-[#A35C46] rounded-xl text-xs font-serif font-semibold transition-all shadow-md min-h-[44px]"
            >
              Return to Family Gallery
            </button>

          </div>
        </div>
      )}

      {/* ADMIN DASHBOARD MODAL */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF6EE] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-[#A35C46]/50 p-6 sm:p-8 relative">
            
            <button 
              onClick={() => setIsAdminOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white hover:bg-[#F4EEDC] text-[#2A2421] p-2 rounded-full shadow border border-[#A35C46] min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-dashed border-[#A35C46]/50">
              <div>
                <span className="font-handwriting text-2xl text-[#A35C46]">Management Suite</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#543D35]">Admin Dashboard</h3>
              </div>
              <div className="flex gap-2 font-serif text-xs">
                <span className="bg-[#543D35] text-white px-3 py-1.5 rounded-xl font-medium">
                  Total: {products.length}
                </span>
                <span className="bg-[#A35C46] text-white px-3 py-1.5 rounded-xl font-medium">
                  Adopted: {products.filter(p => p.status === 'sold').length}
                </span>
              </div>
            </div>

            <div className="space-y-8">
              
              <div className="bg-white p-6 rounded-2xl border border-[#A35C46]/40 space-y-4">
                <h4 className="font-serif text-xl font-bold text-[#543D35] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#A35C46]" />
                  <span>List New 1-of-1 Treasure</span>
                </h4>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget as HTMLFormElement;
                    const formData = new FormData(form);
                    const newProd: Product = {
                      id: `KK-TREASURE-${Math.floor(100 + Math.random() * 900)}`,
                      title: formData.get('title') as string,
                      category: formData.get('category') as Category,
                      priceUSD: Number(formData.get('priceUSD')),
                      priceINR: Number(formData.get('priceUSD')) * 83.5,
                      images: [formData.get('image') as string || '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg'],
                      story: formData.get('story') as string,
                      materials: [(formData.get('materials') as string) || 'Handmade materials'],
                      dimensions: formData.get('dimensions') as string || 'Standard size',
                      weight: '350g',
                      shippingInfo: 'Insured air courier dispatch.',
                      careInstructions: 'Keep dry and away from direct sunlight.',
                      status: 'available',
                      createdAt: new Date().toISOString(),
                      artisanName: formData.get('artisanName') as string || 'Master Artisan',
                      region: formData.get('region') as string || 'India'
                    };
                    setProducts([newProd, ...products]);
                    form.reset();
                    alert('New 1-of-1 treasure successfully listed!');
                  }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 font-serif text-xs"
                >
                  <div>
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Product Title</label>
                    <input name="title" required placeholder="e.g. Hand-carved Brass Diya" className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40 min-h-[40px]" />
                  </div>
                  <div>
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Category</label>
                    <select name="category" className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40 min-h-[40px]">
                      <option value="Stationery & Cards">Stationery & Cards</option>
                      <option value="Sculptural Candles">Sculptural Candles</option>
                      <option value="Jewellery & Art">Jewellery & Art</option>
                      <option value="Curated Gift Sets">Curated Gift Sets</option>
                    </select>
                  </div>
                  <div>
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Price (USD)</label>
                    <input name="priceUSD" type="number" required placeholder="120" className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40 min-h-[40px]" />
                  </div>
                  <div>
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Artisan Name</label>
                    <input name="artisanName" placeholder="e.g. Ramesh Soni" className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40 min-h-[40px]" />
                  </div>
                  <div>
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Region / Origin</label>
                    <input name="region" placeholder="e.g. Jaipur, Rajasthan" className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40 min-h-[40px]" />
                  </div>
                  <div>
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Image URL</label>
                    <input name="image" placeholder="/src/assets/images/..." className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40 min-h-[40px]" />
                  </div>
                  <div className="md:col-span-3">
                    <label className="block uppercase font-bold text-[#543D35] mb-1">Product Story</label>
                    <textarea name="story" rows={2} required placeholder="Handcrafted details..." className="w-full px-3 py-2 bg-[#FAF6EE] rounded-xl border border-[#A35C46]/40" />
                  </div>
                  <div className="md:col-span-3">
                    <button type="submit" className="px-6 py-3 bg-[#543D35] text-white rounded-xl font-semibold hover:bg-[#A35C46] transition-all min-h-[44px]">
                      Publish 1-of-1 Treasure
                    </button>
                  </div>
                </form>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#A35C46]/40 space-y-4">
                <h4 className="font-serif text-xl font-bold text-[#543D35]">Inventory Status (Strictly Quantity = 1)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-serif text-xs">
                    <thead>
                      <tr className="border-b border-[#A35C46]/40 text-[#543D35] uppercase text-[10px]">
                        <th className="pb-3">ID</th>
                        <th className="pb-3">Title</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Price</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#A35C46]/20">
                      {products.map(p => (
                        <tr key={p.id} className="hover:bg-[#F4EEDC]/40">
                          <td className="py-3 font-mono font-bold text-[#543D35]">{p.id}</td>
                          <td className="py-3 font-medium text-[#2A2421] max-w-xs truncate">{p.title}</td>
                          <td className="py-3 text-[#2A2421]/70">{p.category}</td>
                          <td className="py-3 font-bold">{formatPrice(p.priceUSD, p.priceINR)}</td>
                          <td className="py-3">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              p.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {p.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button 
                              onClick={() => {
                                const newStatus = p.status === 'available' ? 'sold' : 'available';
                                setProducts(products.map(item => item.id === p.id ? { ...item, status: newStatus } : item));
                              }}
                              className="px-3 py-1.5 bg-[#F4EEDC] hover:bg-[#543D35] hover:text-white rounded-lg transition-colors font-medium text-[11px] min-h-[36px]"
                            >
                              Toggle
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
