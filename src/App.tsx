/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Square, 
  Brush, 
  Camera, 
  Link as LinkIcon, 
  Folder, 
  Menu,
  Search,
  MapPin,
  Heart,
  MessageCircle,
  TrendingUp,
  TrendingDown,
  Verified,
  Network,
  FileText,
  ExternalLink,
  ChevronRight,
  Flashlight,
  Scaling,
  Rotate3d,
  ArrowRight,
  Scan
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type View = 'square' | 'workshop' | 'capture' | 'chain' | 'archive';

// --- Components ---

const Header = () => (
  <header className="fixed top-0 left-0 w-full z-50 glass-effect h-16 px-6 flex items-center justify-between border-b border-black/5">
    <div className="flex items-center gap-4">
      <button className="text-secondary hover:opacity-70 active:scale-95 transition-all">
        <Menu size={24} />
      </button>
      <h1 className="text-xl font-bold font-serif tracking-tight text-primary">GBA Art-Co-Link AI</h1>
    </div>
    <div className="w-9 h-9 rounded-full overflow-hidden border border-secondary/20 shadow-sm ring-2 ring-primary/5">
      <img 
        alt="User Profile" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBI8avmHaPC8izhOOS--ep3exGcj7azeVd-5sz2OoN247kX7scMxSD-J-53kGkl_hYZZYHgw30QurVMqK8I8nIRIfNMakz0v1nUGFkloJW78jQ88jWkb7kMEEhFBAXY0Xy92bXoh6rc3BWX-zIYf7SgmZL9KYgFfxONkN-17orKnlBiB7oxMbcQ4mYQGq2vq7TzRC3xWw_88IbZcPKRO69BoMuvgH9z_gBzC3pN7ks6SLrZ0UATBaLu43ipvVT06w_1PXqDm00uvUUM"
        className="w-full h-full object-cover"
      />
    </div>
  </header>
);

const BottomNav = ({ activeView, setView }: { activeView: View, setView: (view: View) => void }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: View, icon: any, label: string }) => {
    const isActive = activeView === view;
    return (
      <button 
        onClick={() => setView(view)}
        className={`flex flex-col items-center gap-1 transition-all duration-200 active:scale-90 ${isActive ? 'text-secondary font-bold' : 'text-primary/40'}`}
      >
        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive ? "currentColor" : "none"} style={{ fillOpacity: isActive ? 0.1 : 0 }} />
        <span className="text-[10px] uppercase font-bold tracking-widest">{label}</span>
      </button>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 nav-glass h-24 flex items-center justify-around px-4 pb-4">
      <NavItem view="square" icon={Square} label="Square" />
      <NavItem view="workshop" icon={Brush} label="Workshop" />
      
      <div className="relative -top-6">
        <button 
          onClick={() => setView('capture')}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all border-4 border-white active:scale-95 ${activeView === 'capture' ? 'bg-accent text-white shadow-accent/40' : 'bg-secondary text-white shadow-secondary/40'}`}
        >
          <Camera size={36} />
        </button>
      </div>

      <NavItem view="chain" icon={LinkIcon} label="Chain" />
      <NavItem view="archive" icon={Folder} label="Archive" />
    </nav>
  );
};

// --- View Components ---

const SquareView = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-6"
  >
    <section className="mb-10">
      <h2 className="text-4xl font-bold font-serif text-primary mb-2">Global Pulse</h2>
      <p className="text-lg italic text-primary/70 font-serif">Discovering dialogues between space, time, and human spirit.</p>
      
      <div className="flex gap-3 mt-8 overflow-x-auto no-scrollbar pb-2">
        {['Contemporary', 'Bio-Art', 'Kinetic', 'Installation'].map((tag, i) => (
          <button 
            key={tag}
            className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all ${i === 0 ? 'bg-primary text-white shadow-md' : 'bg-white text-primary/70 border border-primary/20'}`}
          >
            {tag}
          </button>
        ))}
      </div>
    </section>

    <div className="masonry-grid">
      {[
        { title: 'Celestial Loop', loc: 'Guangzhou', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsUqrzJA9ImKsTuKdeGOiKrxU0IK3P1JO_UMUl1EqKEfylMaY6YBJ9VFu5He3-jkBN0f9-VDbfwdD0mY6y5ZwsC7F95wB4S6O3Km0unjIEUPvP0sChVAEgcKh5AIwQ3GvM2HYHk8ajaYVzz5NH47CBcevRcRyhw-g8s_0fH6gt_6qXiDEoyY8-tFZ2mu6WFrgzj4WIVGIn4-6L6AXJiZIOY0n7A1eOPtMdEOQVAx13TjNO6PNZci4oVMI5zvL0AEXpIjrU1rQGyEcD', live: true, ratio: 'aspect-[3/4]', likes: '1.2k' },
        { title: 'Ethereal Fog', loc: 'Shenzhen', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8DhMVqzgRcvXblLpnol9OyQ-zxFLRLv7UCXYHRl0bTrN9GWxPAjDI40x2UdpEd0vKlmVAsA5CqCBv5GtxY6nQIpt_mOLK2oLfrQlh3ev_mAQxxZIzOlKvjdoOvkHkIsWXMHM30CO7dzNTmu17OTS9843nKu4aC3Wu3oHulZXYft1EKtvNFEfUlgb8NRBcdA6357sovQ4IEOB5DYot-X-Zhbh1A0kOpA7QuFys8aIRHpnVtasAy5VebABF6Lntqc32UKB_BCGWg83c', ratio: 'aspect-square', likes: '856' },
        { title: 'Timber Rhythm', loc: 'Hong Kong', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2bFnsoTz9j5xb7S0enWfDWzktHODkkD2B0-F5_KfGJSI4-UnAn2XUVyBh45ZPnN3a93hgrhvDv5DlOpXIs2qaFnGQAhJv_9exwsCy5d8k-O3rqgxP9oObh-WN7X0-Z74T_Dg30rzPROX8-h79nldpyl1RLzAWG38rPFr9uiM_ZOQq8hDV7s-ipyW5MVpMxN08N6HVj59dgDy3QkiMjyl8sKG-boV6Yt5WwF9SolweiF1xuFJnO3GqpfWwCemoxkOm9nZi_xR3LFEn', ratio: 'aspect-[4/5]', likes: '3.4k' },
        { title: 'Aqua Canvas', loc: 'Macau', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVm71reT3_arUml-hW14ldSAVvKII1mLxOZTzsPTcid6WzcIV05LyR1DPK9jsgQSGxJ-hBDN1A7ZyLkBtDJSGd4mn4EFcjow0qRT9WyHLf_uaHO1BedH7VfdajOfVubYiM6dZ_nCOEBB4NeRY4VyoI37QkQx2Vtf6brXPb4MDZR28Q0Dr2hPzYLx63KZjShT-m3EIjkwW938caRm0GKoRuENJHhL9pdxhgNkudVKwwzoJRqf8BLARZGxMa3JC7OdUaDrJdghoK6Ork', ratio: 'aspect-[3/2]', likes: '654' }
      ].map((card, i) => (
        <article key={i} className={`masonry-item card-glass rounded-2xl overflow-hidden group hover:border-secondary/30`}>
          <div className={`relative ${card.ratio} overflow-hidden`}>
            <img src={card.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={card.title} />
            {card.live && (
              <div className="absolute top-3 left-3 px-2 py-1 bg-secondary text-white rounded text-[10px] uppercase font-bold tracking-widest">Live</div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-serif text-lg leading-tight text-primary mb-1">{card.title}</h3>
            <p className="text-sm text-primary/60 flex items-center gap-1">
              <MapPin size={14} className="text-secondary" /> {card.loc}
            </p>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-black/5">
              <div className="flex gap-4">
                <button className="flex items-center gap-1.5 text-primary/40 hover:text-red-500 transition-colors">
                  <Heart size={16} /> <span className="text-xs font-bold">{card.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-primary/40 hover:text-secondary transition-colors">
                  <MessageCircle size={16} /> <span className="text-xs font-bold">{Math.floor(Math.random() * 50)}</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </motion.div>
);

const WorkshopView = () => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-6 max-w-2xl mx-auto"
  >
    <section className="mb-8">
      <h2 className="text-4xl font-serif text-primary">Workshop</h2>
      <p className="italic text-primary/60 font-serif">The digital kiln of co-creation</p>
    </section>

    <nav className="flex p-1 bg-primary/5 rounded-xl mb-8">
      <button className="flex-1 py-2 rounded-lg bg-white shadow-sm text-secondary text-[11px] font-bold uppercase tracking-wider">Text-To-Image</button>
      <button className="flex-1 py-2 text-primary/40 text-[11px] font-bold uppercase tracking-wider">Image-To-Image</button>
    </nav>

    <div className="card-glass p-6 rounded-2xl mb-12">
      <textarea 
        placeholder="Describe your artistic vision..."
        className="w-full h-32 bg-transparent border-none resize-none focus:ring-0 text-primary placeholder:text-primary/30"
      />
      <div className="flex items-center justify-between pt-4 border-t border-primary/10">
        <div className="flex gap-2">
          {['Ink Wash', 'Lingnan'].map(tag => (
            <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-bold uppercase rounded-full">{tag}</span>
          ))}
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-secondary text-white rounded-xl text-[11px] font-bold uppercase shadow-lg shadow-secondary/20 active:scale-95 transition-transform">
          <Brush size={16} /> CO-CREATE
        </button>
      </div>
    </div>

    <section>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary/40">Recent Creations</h3>
        <button className="text-secondary text-[11px] font-bold uppercase flex items-center gap-1">VIEW GALLERY <ArrowRight size={14} /></button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAjmvqq-ek4Dq92mOIsuV17o-xr1RB0y4rroJlcTJRjAXMBiBagvKK8Q7mhAB6XYqZHfxwRvQVCY-p3_bB8BMaTLQFt2fUtNNoyh4oRJ2gpJOmaE-qdl3aE7tb6S3eQzl4wbn_TAOR2bkD-Ssyg7YDfGuxt4NsC4HtECyMWfHia6gza2XwiLPVs2ILhYduWhU45knD_Ce16V4HNzdkAEF3G-lnx36rrASHrDanZuDlqpICsZ56YWvyJKGsQEm9uzf0j1JiX-MFJWQqL',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDQazj32Hg0p9LzIGiscbDqbPsWVm551z6IcsedkThrqONsQ_B-ykza_RBWI3CE7Q-kn-o384RVC7qx3iF4bg-lf3qBvyLMpgQsnDiSnSNofeMjgwySV0CnM4Vo-s6tH2ZezmAUdjE7z0UXRmSsMp16NnGjhIfWDdcvBALJQCTokRkPSNY9VYtE8UHqaVK5ZuuZQxY3PNbriBf2p1g4mDzS1t9j-Rw26EQa0AiEAMpVcqQwrm0TAuimIkINZBY7NB-2sRekE8DQ1i',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD3015Weh56bowTJKiCzoOwAYy4mAByB3Nq0vSxfSUN8p4QTXQN6vFa5iO7nF-hoQpVg1vwVjgo6YYA_dQfWyveAyJYvLykvqf6sva8sFdugshC9U5FBUbm4cijCTmrYoAARr6e7V3_DoviOJAoscVhWifkIZbv17cokg7Ito4BZJgMYZbYmbFycxUP8s2URXkogo1Mw3mhUIgHFbXzZIrmZKqF6gHjfZPd5zNh6OOcSghLlHwom4qMRWaxx56hXiozF_pyhr4szdUf',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAVdSUD5PPPVXXsfCgHSgDrKCTu3Ahp0mq27nOwtaBCBL75JYsSmnG8WgQRBeHV-QZSZhXpP3Aa11mhIljt49wf6yNJks3fAcSmUjRYk0mDFfWIJYvBzv4tP1bpmpSyMwgyRi9oXMhQTeGz7kMXlPUyfuEj82hysBbblA91kEvCjlELK8MkfHZfwW9R5rgIxIiOgQWtUPOhIQmwMOqnjnJ6WhPtdpiCSIBrKjJAQ7Pcz48b0zaN5zU7qhRd81OjwN-uWIjEQhLU5Sxn'
        ].map((img, i) => (
          <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm border border-black/5">
            <img src={img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Created art" />
            <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 backdrop-blur-sm">
              <span className="text-secondary font-bold text-[9px] uppercase tracking-widest">Artifact {i+1}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  </motion.div>
);

const CaptureView = () => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-40 bg-black flex flex-col overflow-hidden"
  >
    <div className="absolute inset-0 opacity-80">
      <img alt="Camera View" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm00XEpKSIsa13fe7bhZ8z5pDbmXwfprxudWclH-QsNhXMENA5-D7NbiqitJpSH7R7qNcJsP_nipqMjODsyrKK-nI_Od1Aoxk-Fn1lcQ6zxiZ5mtbcnfGn_lGrXF6jASj6_fMc6Xu3-yEqo4E4kXEx4hLIsJsRgJWif5CD4IgROgP-4jivrTC38ucTu3ticlbNAoxeycxOvNUk_XkEiAvETRsmpQ3CgDi-nkiF-2JXkg-OUjitWqbY_OkmpOrcNqUmzO7KeZhrO9h3" />
    </div>

    <div className="absolute inset-0 flex items-center justify-center p-12">
      <div className="w-full aspect-square max-w-sm rounded-3xl border border-accent/40 relative flex items-center justify-center shadow-[0_0_0_100vmax_rgba(0,0,0,0.5)] backdrop-blur-[2px]">
        <div className="scanner-line absolute left-0 right-0 h-[2px] z-20"></div>
        <div className="w-20 h-20 rounded-full flex items-center justify-center bg-accent/20 backdrop-blur-xl border border-white/30 shadow-2xl">
          <Scan size={36} className="text-white drop-shadow-[0_0_12px_rgba(0,123,255,0.8)]" />
        </div>
        {/* Corners */}
        <div className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-accent rounded-tl-2xl"></div>
        <div className="absolute top-6 right-6 w-10 h-10 border-t-2 border-r-2 border-accent rounded-tr-2xl"></div>
        <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-accent rounded-bl-2xl"></div>
        <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-accent rounded-br-2xl"></div>
      </div>
    </div>

    <div className="absolute left-6 top-28 z-30 flex flex-col gap-6">
      <div className="bg-primary/20 backdrop-blur-2xl p-5 rounded-3xl w-60 border border-white/20">
        <div className="flex items-center gap-2 mb-5">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">AI Analysis</span>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Materiality', val: 'Bronze & Glass', pct: 89 },
            { label: 'Context', val: 'Post-Modern', pct: 92 }
          ].map(item => (
            <div key={item.label} className="border-t border-white/10 pt-3">
              <span className="text-[9px] uppercase font-bold text-white/50 tracking-wider font-sans">{item.label}</span>
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm font-medium text-white">{item.val}</span>
                <span className="text-[10px] font-bold text-accent">{item.pct}%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${item.pct}%` }}></div>
              </div>
            </div>
          ))}
          <div className="border-t border-white/10 pt-3 flex items-center justify-between">
            <span className="text-[10px] italic text-white/70">Processing Impact...</span>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
              <Scaling size={14} className="text-accent" />
            </motion.div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 max-w-[240px]">
        {['Contemporary', 'Kinetic'].map(tag => (
          <span key={tag} className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase border border-white/20">{tag}</span>
        ))}
      </div>
    </div>

    <div className="absolute right-6 top-28 z-30 flex flex-col gap-4">
      {[Flashlight, Scaling, Rotate3d].map((Icon, i) => (
        <button key={i} className="w-13 h-13 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 active:scale-90 hover:bg-white/20 transition-all">
          <Icon size={24} />
        </button>
      ))}
    </div>
  </motion.div>
);

const ChainView = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-6 max-w-4xl mx-auto"
  >
    <section className="mb-10">
      <div className="relative group mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40" size={20} />
        <input 
          placeholder="Search materials, fabrication units..." 
          className="w-full pl-12 pr-4 py-4 card-glass rounded-2xl outline-none focus:ring-2 focus:ring-secondary/10 transition-all"
        />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-serif text-primary">Global Price Trends</h2>
        <span className="text-sm italic text-primary/40 font-serif">Market Index Q3</span>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Steel', val: '¥4,120', trend: '+2.4%', up: true },
          { label: 'Acrylic', val: '¥185', trend: '-1.2%', up: false },
          { label: 'LED Units', val: '¥42', trend: 'Stable', up: null },
          { label: 'Aluminum', val: '¥18.4k', trend: '+0.8%', up: true }
        ].map(card => (
          <div key={card.label} className="card-glass p-5 rounded-2xl flex flex-col h-32 justify-between">
            <span className="text-[10px] uppercase font-bold text-primary/40 tracking-wider underline decoration-primary/10">{card.label}</span>
            <div className="flex items-baseline justify-between mt-4">
              <span className="text-xl font-bold font-serif">{card.val}</span>
              {card.up !== null && (
                <span className={`text-[10px] flex items-center gap-0.5 font-bold ${card.up ? 'text-red-500' : 'text-secondary'}`}>
                  {card.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {card.trend}
                </span>
              )}
            </div>
            <div className="w-full h-1 bg-black/5 rounded-full mt-2 overflow-hidden">
              <div className={`h-full ${card.up ? 'bg-red-500/40' : 'bg-secondary'}`} style={{ width: card.up ? '70%' : '30%' }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="mb-10">
      <h2 className="text-2xl font-serif text-primary mb-6">Verified Suppliers</h2>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 card-glass rounded-2xl overflow-hidden group">
          <div className="h-56 relative bg-gray-200">
            <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOKvh2EkU30bO62LSACk-jUQobqdOVRItqfeR-IMMVl4ZOeR7aGRYS7LUMyuC6Pmo5Jd-OCV08MUmUdZvhxq9W0Whub8-uNpKXq31dteruNQcY7FD4hoUvG4FUEwH-GZ-_bySjJxPY91yUMGwDyuST7cY3SOv389EB1416a_Xs5ZothRg88l15HtjrIec2ZzrMwRBfCy-ohH2fnCKCgQ1LlojvluooPYCjTtPjXCRKZRPnO-n5V92N8g6p7B8BO-iuBHm_gb6AnuKG" alt="Workshop" />
            <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 shadow-lg">
              <Verified size={14} /> DIAMOND TIER
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-lg font-serif mb-2">Precision Metalworks GBA</h3>
            <p className="text-sm text-primary/60 leading-relaxed mb-4">Specializing in titanium and aerospace-grade aluminum for large-scale outdoor art installations. ISO 9001 certified.</p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-primary/5 rounded-lg text-[9px] font-bold text-primary/60 border border-black/5">LASER CUTTING</span>
              <span className="px-3 py-1 bg-primary/5 rounded-lg text-[9px] font-bold text-primary/60 border border-black/5">ANODIZING</span>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-80 space-y-3">
          {[
            { name: 'Glass Master Co.', tag: 'STRUCTURAL GLASS' },
            { name: 'Shenzhen Tech-Fab', tag: '3D PRINTED RESIN' },
            { name: 'Illumina Systems', tag: 'LIGHTING NODES' }
          ].map(s => (
            <div key={s.name} className="p-4 card-glass rounded-xl flex items-center justify-between hover:bg-white cursor-pointer transition-all">
              <div className="flex flex-col">
                <span className="text-sm font-bold">{s.name}</span>
                <span className="text-[9px] font-bold text-primary/30 uppercase tracking-widest">{s.tag}</span>
              </div>
              <ChevronRight className="text-primary/20" size={18} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-serif text-primary">Construction Partners</h2>
        <button className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] flex items-center gap-2">View Map</button>
      </div>
      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
        {[
          { name: 'Arcadis Project Mgmt', loc: 'HONG KONG', projects: 12 },
          { name: 'Southern Const. Group', loc: 'GUANGZHOU', projects: 8 }
        ].map(p => (
          <div key={p.name} className="min-w-[320px] card-glass p-6 rounded-2xl flex flex-col h-64 justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <Network size={24} />
                </div>
                <span className="px-3 py-1 bg-primary text-white text-[9px] font-bold rounded-lg tracking-widest">{p.loc}</span>
              </div>
              <h3 className="text-xl font-serif">{p.name}</h3>
              <p className="text-sm text-primary/60 mt-2">Specializing in high-density urban logistics and kinetic structures.</p>
            </div>
            <div className="flex justify-between items-center border-t border-black/5 pt-4">
              <div className="flex -space-x-2">
                {[1, 2].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Team" />
                  </div>
                ))}
              </div>
              <span className="text-[10px] font-bold text-secondary">{p.projects} Active Projects</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  </motion.div>
);

const ArchiveView = () => (
  <motion.div 
    initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-6 max-w-2xl mx-auto space-y-12"
  >
    <section className="card-glass p-8 rounded-3xl flex flex-col items-center text-center">
      <div className="relative mb-6">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-primary/5">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAagfw8OQpG-sMD7tMuqKop3rKhpV_5W7awc4Srf_xvph2dt0EUshkoSPf5kbtkeyZDjyc4sp3nlEChYgE8LuPDq7leLDjHLMTnEz9Oa-DeqgnBjpwJyWl5Evwky1WZSKwNZOHGn99Ov9HsanNb8USq8IYR8m_E2LCNw3uCMu3b60lEGKdH4Wa0NfRoAL5e59kGAJYSkRT2yvHpY7uLon-kVcYbVlMnbUd9pAL4og4S7QjAb7R373gg8apnh-ERKWSkwgh1yhs2KjHM" className="w-full h-full object-cover" alt="Profile" />
        </div>
        <span className="absolute bottom-2 right-2 bg-accent text-white text-[9px] px-2 py-0.5 rounded-full font-bold shadow-md tracking-wider">PRO</span>
      </div>
      <h2 className="text-3xl font-serif text-primary">Adrian Thorne</h2>
      <p className="text-lg italic text-primary/60 font-serif mt-1">Senior Curator & Digital Ethnographer</p>
      
      <div className="flex gap-12 mt-8">
        <div className="text-center">
          <span className="block text-2xl font-bold font-serif text-primary">124</span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary/40">Assets</span>
        </div>
        <div className="w-px h-10 bg-primary/10"></div>
        <div className="text-center">
          <span className="block text-2xl font-bold font-serif text-primary">12</span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary/40">Journeys</span>
        </div>
      </div>
    </section>

    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-serif text-primary font-bold">Co-creation Journey</h2>
        <button className="text-secondary text-[11px] font-bold uppercase flex items-center gap-1">VIEW ALL <ChevronRight size={16} /></button>
      </div>
      <div className="card-glass p-6 rounded-2xl space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-secondary/5 border border-secondary/10 flex items-center justify-center text-secondary">
            <Network size={28} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold">Canton Textile Archive</h3>
            <p className="text-sm italic text-primary/40">Community Documentation Project</p>
          </div>
          <span className="text-xl font-bold text-accent">78%</span>
        </div>
        <div className="w-full h-2 bg-secondary/10 rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-secondary shadow-[0_0_12px_rgba(0,96,172,0.4)]" style={{ width: '78%' }}></div>
        </div>
        <div className="flex justify-between items-center text-xs text-primary/40">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => <div key={i} className={`w-7 h-7 rounded-full border-2 border-white ${i === 3 ? 'bg-secondary text-white flex items-center justify-center text-[9px]' : 'bg-gray-100'}`}>{i === 3 ? '+14' : ''}</div>)}
          </div>
          <span className="font-bold">Est. Completion: Oct 24</span>
        </div>
      </div>
    </section>

    <div className="grid grid-cols-2 gap-6">
      <div className="col-span-2 card-glass p-6 rounded-2xl relative overflow-hidden h-48 flex flex-col justify-between">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-secondary shadow-sm mb-4 border border-black/5">
          <FileText size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-serif font-bold mb-1">PDF Reports</h3>
          <p className="text-sm text-primary/60 max-w-[80%]">Curated academic findings & AI analysis exports.</p>
        </div>
        <button className="absolute bottom-6 right-6 text-secondary active:scale-90 transition-transform">
          <ExternalLink size={20} />
        </button>
      </div>

      {[
        { title: 'Ceramic Links', items: '42 ARTIFACTS', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyc6n0krm5DFhfouYfWzbFhcuEKGogkcHqXEq9XcqmSa0PUTia1avjsZ4d1bJRsjzMMtlGj__vPvc2Mzaj4QN78mtooPi9ZB53lxOKTLjaI-5bLlZsigLsmSkHViyjjvG_ooTXCIKh26uAwAqVUNa019M6B4Xqoh_CarwpVMH3RT_DLSbeYOUJJkuHh9RtS3kgS-7R3ZGCusU0rezgVzwGG89WJc-jKjmcOAydyVau32g2Cjv77HNV_iSKLEwaOcvSyBA2CY2RxWGY' },
        { title: 'Textile Logic', items: '89 PATTERNS', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwJfzCJaabte_fjP0CwPBc99mXpYE1pMBdHEKaPcZhH1WMLdZkHvCJ7GlgDHG104aTzy8UGpWXg5-tUhPBt56f4Rht4GiB6X2y8hzs7o0sE6rm9N_EbGMhbgFYfvhBI4aKfHHr1_PT1KoOnRkMnByQDuThn7i3hlMT7Sh5kLD1OUvjO3YdElsL9Z4p8Wi9xPi31T_lGhk4W_Jyv8D9V8GddODnfzMWDMi3eWvoXoseKKMbw8jTTOCbnF3CxfIPnZThEufGGd4_5okn' }
      ].map(c => (
        <div key={c.title} className="card-glass p-4 rounded-2xl flex flex-col items-center text-center gap-4">
          <div className="w-full h-28 rounded-xl overflow-hidden border border-white/40">
            <img src={c.img} className="w-full h-full object-cover opacity-90" alt={c.title} />
          </div>
          <div>
            <h4 className="text-sm font-bold">{c.title}</h4>
            <span className="text-[9px] uppercase font-bold text-primary/30 tracking-widest">{c.items}</span>
          </div>
        </div>
      ))}
    </div>

    <section>
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/30 mb-6">Recent Classifications</h3>
      <div className="flex flex-wrap gap-2.5">
        {['Ming Dynasty', 'Glaze Analysis', 'Lingnan School', 'Ink Wash'].map(tag => (
          <span key={tag} className="px-5 py-2 card-glass rounded-full text-xs font-bold text-primary/60">{tag}</span>
        ))}
      </div>
    </section>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('square');

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 overflow-x-hidden selection:bg-accent/20 selection:text-primary">
      {view !== 'capture' && <Header />}
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'square' && <SquareView key="square" />}
          {view === 'workshop' && <WorkshopView key="workshop" />}
          {view === 'capture' && <CaptureView key="capture" />}
          {view === 'chain' && <ChainView key="chain" />}
          {view === 'archive' && <ArchiveView key="archive" />}
        </AnimatePresence>
      </main>

      <BottomNav activeView={view} setView={setView} />
      
      {/* Background radial washes */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-secondary blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-accent blur-[120px]" />
      </div>
    </div>
  );
}
