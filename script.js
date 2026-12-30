// =========================================================
    // 1. SAFE STORAGE (localStorage + in-memory fallback)
    // =========================================================
    const STORAGE_KEY = 'sanva_recent_v1';
    const THEME_KEY = 'sanva_theme_v1';

    const safeStorage = (() => {
      const mem = new Map();
      return {
        get(key, fallback = null) {
          try {
            const v = window.localStorage.getItem(key);
            return v !== null ? v : (mem.has(key) ? mem.get(key) : fallback);
          } catch {
            return mem.has(key) ? mem.get(key) : fallback;
          }
        },
        set(key, val) {
          mem.set(key, val);
          try {
            window.localStorage.setItem(key, val);
            return true;
          } catch {
            return false;
          }
        },
        remove(key) {
          mem.delete(key);
          try { window.localStorage.removeItem(key); } catch {}
        }
      };
    })();

    // =========================================================
    // 2. GLOBAL STATE & STATIC DATA
    // =========================================================
    const state = {
      id: null,
      title: 'sanva-design',
      width: 512,
      height: 512,
      zoom: 1,
      showGrid: false,
      background: { type: 'solid', color: '#ffffff', color2: '#e0e7ff' },
      elements: [],
      selectedId: null,
      activeLeftTab: 'elements',
      activeMainTab: 'home',
      history: [],
      historyIndex: -1
    };

    const aiConfig = { style: 'gradient', paletteIdx: 0 };
    let aiGeneratedDesigns = [];
    const imageCache = new Map();
    let samplePhotos = [];
    let pendingConfirmCb = null;
    let showTextCurve = false;
    let framesInspectorActive = false;
    let textTemplatesInspectorActive = false;
    let canvasColorTarget = null; // 'fill' | 'gradColor2' | 'stroke' | null
    let canvasColorElId = null;
    const TEXT_COLOR_SWATCHES = [
      '#FFFFFF', '#F8FAFC', '#CBD5E1', '#64748B', '#1E293B', '#000000',
      '#EF4444', '#F97316', '#FACC15', '#10B981', '#22D3EE', '#3B82F6',
      '#3A5BFF', '#7D2AE8', '#A855F7', '#EC4899', '#F43F5E', '#78350F'
    ];
    const cropState = {
      active: false, id: null, ratio: null,
      fullL: 0, fullT: 0, fullR: 0, fullB: 0,
      l: 0, t: 0, r: 0, b: 0,
      startLocal: null, origRect: null
    };

    const interact = {
      mode: null, handle: null, startX: 0, startY: 0, origEl: null,
      snapX: false, snapY: false, downX: 0, downY: 0,
      lastTapTime: 0, lastTapId: null, lastTapX: 0, lastTapY: 0
    };

    const SHAPES = [
      { id: 'circle', label: 'Circle' },
      { id: 'rounded', label: 'Rounded' },
      { id: 'hexagon', label: 'Hexagon' },
      { id: 'star', label: 'Star' },
      { id: 'shield', label: 'Shield' },
      { id: 'ring', label: 'Ring' }
    ];

    const VECTOR_ICONS = [
      { id: 'crown', name: 'Crown', path: 'M2 18h20v2H2v-2zm0-2l2-10 5 5 3-7 3 7 5-5 2 10H2z' },
      { id: 'bolt', name: 'Bolt', path: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
      { id: 'heart', name: 'Heart', path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' },
      { id: 'mic', name: 'Mic', path: 'M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2H3v2a9 9 0 008 8.94V23h2v-2.06A9 9 0 0021 12v-2h-2z' },
      { id: 'rainbow', name: 'Rainbow', path: 'M2 18a10 10 0 0120 0h-3a7 7 0 00-14 0H2zm4 0a6 6 0 0112 0h-3a3 3 0 00-6 0H6z' },
      { id: 'rocket', name: 'Rocket', path: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09zM12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z' },
      { id: 'camera', name: 'Camera', path: 'M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11zM12 17a4 4 0 100-8 4 4 0 000 8z' },
      { id: 'leaf', name: 'Leaf', path: 'M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z' }
    ];

    const FONTS = [
      'Inter', 'Poppins', 'Montserrat', 'Anton', 'Bebas Neue', 'Oswald',
      'Noto Sans Devanagari', 'Khand', 'Teko', 'Pacifico', 'Playfair Display', 'Roboto Mono'
    ];

    const TYPOGRAPHY_TEMPLATES = [
      {
        id: 'clear', name: 'Clear Blank Canvas',
        cardStyle: 'background:#111827;border:1.5px dashed #475569;color:#F8FAFC;',
        cardHtml: '<span style="font-weight:800;font-size:12px;">CLEAR</span><span style="font-size:9px;color:#94A3B8;margin-top:2px;">BLANK CANVAS</span>',
        bg: { type: 'solid', color: '#0F172A', color2: '#1E293B' },
        elements: []
      },
      {
        id: 'new_quote', name: 'New Quote',
        cardStyle: 'background:linear-gradient(135deg,#1E1B4B,#090D16);border-color:#4338CA;color:#FACC15;',
        cardHtml: '<span style="font-family:Montserrat,sans-serif;font-weight:800;font-size:11px;">NEW QUOTE</span><span style="font-family:\'Noto Sans Devanagari\',sans-serif;font-size:9px;margin-top:2px;">नया सुविचार</span>',
        bg: { type: 'radial', color: '#1E1B4B', color2: '#090D16' },
        elements: [
          { text: 'NEW QUOTE', yOff: -0.08, fontFamily: 'Montserrat', fontSize: 0.095, fontWeight: '800', fill: '#FACC15' },
          { text: 'नया सुविचार', yOff: 0.09, fontFamily: 'Noto Sans Devanagari', fontSize: 0.075, fontWeight: '700', fill: '#FACC15' }
        ]
      },
      {
        id: '3d_gold', name: '3D Gold',
        cardStyle: 'background:linear-gradient(135deg,#1C0D02,#090502);border-color:#92400E;color:#FACC15;',
        cardHtml: '<span style="font-family:\'Noto Sans Devanagari\',sans-serif;font-weight:800;font-size:11px;text-shadow:1.5px 1.5px 0 #B91C1C;">लोग भगवान<br/>3D GOLD</span>',
        bg: { type: 'linear', color: '#1C0D02', color2: '#090502' },
        elements: [
          { text: 'लोग भगवान\n3D GOLD', yOff: 0, fontFamily: 'Noto Sans Devanagari', fontSize: 0.11, fontWeight: '800', fill: '#FACC15', textEffect: '3d-gold' }
        ]
      },
      {
        id: '3d_news', name: '3D News',
        cardStyle: 'background:linear-gradient(135deg,#1F070A,#090304);border-color:#991B1B;color:#FFFFFF;',
        cardHtml: '<span style="font-family:\'Noto Sans Devanagari\',sans-serif;font-weight:800;font-size:11px;text-shadow:-1.5px -1px 0 #22D3EE,1.5px 1px 0 #EF4444;">ताज़ा खबर 3D NEWS</span>',
        bg: { type: 'linear', color: '#1F070A', color2: '#090304' },
        elements: [
          { text: 'ताज़ा खबर\n3D NEWS', yOff: 0, fontFamily: 'Noto Sans Devanagari', fontSize: 0.105, fontWeight: '800', fill: '#FFFFFF', textEffect: '3d-rgb' }
        ]
      },
      {
        id: 'manzil', name: 'Motivation',
        cardStyle: 'background:#000000;border-color:#1E293B;color:#FACC15;',
        cardHtml: '<span style="font-family:\'Noto Sans Devanagari\',sans-serif;font-weight:800;font-size:11px;">मंज़िल <span style="font-family:Montserrat,sans-serif;font-size:9px;font-weight:600;">MOTIVATION</span></span>',
        bg: { type: 'solid', color: '#000000', color2: '#0F172A' },
        elements: [
          { text: 'मंज़िल', yOff: -0.08, fontFamily: 'Noto Sans Devanagari', fontSize: 0.13, fontWeight: '800', fill: '#FACC15' },
          { text: 'MOTIVATION', yOff: 0.1, fontFamily: 'Montserrat', fontSize: 0.068, fontWeight: '700', letterSpacing: 3, fill: '#FACC15' }
        ]
      },
      {
        id: 'breaking', name: 'Breaking News',
        cardStyle: 'background:#000000;border-color:#1E293B;color:#FACC15;',
        cardHtml: '<span style="font-family:Montserrat,sans-serif;font-weight:800;font-size:12px;">BREAKING<br/>NEWS</span>',
        bg: { type: 'solid', color: '#000000', color2: '#0F172A' },
        elements: [
          { text: 'BREAKING\nNEWS', yOff: 0, fontFamily: 'Montserrat', fontSize: 0.125, fontWeight: '800', fill: '#FACC15' }
        ]
      },
      {
        id: 'badi_khabar', name: 'Badi Khabar',
        cardStyle: 'background:#DC2626;border-color:#B91C1C;color:#FFFFFF;',
        cardHtml: '<span style="font-family:\'Noto Sans Devanagari\',sans-serif;font-weight:800;font-size:14px;">बड़ी खबर</span>',
        bg: { type: 'solid', color: '#DC2626', color2: '#991B1B' },
        elements: [
          { text: 'बड़ी खबर', yOff: 0, fontFamily: 'Noto Sans Devanagari', fontSize: 0.15, fontWeight: '800', fill: '#FFFFFF' }
        ]
      },
      {
        id: 'viral_post', name: 'Viral Post',
        cardStyle: 'background:#FACC15;border-color:#EAB308;color:#0F172A;',
        cardHtml: '<span style="font-family:Anton,Impact,sans-serif;font-size:15px;letter-spacing:0.5px;">VIRAL<br/>POST</span>',
        bg: { type: 'solid', color: '#FACC15', color2: '#EAB308' },
        elements: [
          { text: 'VIRAL\nPOST', yOff: 0, fontFamily: 'Anton', fontSize: 0.18, fontWeight: '400', letterSpacing: 2, fill: '#0F172A' }
        ]
      },
      {
        id: 'trending', name: 'Trending Neon',
        cardStyle: 'background:radial-gradient(circle,#1E293B,#090D16);border-color:#334155;color:#FFFFFF;',
        cardHtml: '<span style="font-family:Montserrat,sans-serif;font-weight:800;font-size:12px;text-shadow:0 0 8px #22D3EE;">TRENDING</span>',
        bg: { type: 'radial', color: '#1E293B', color2: '#090D16' },
        elements: [
          { text: 'TRENDING', yOff: 0, fontFamily: 'Montserrat', fontSize: 0.12, fontWeight: '800', letterSpacing: 2, fill: '#FFFFFF', textEffect: 'glow', glowColor: '#22D3EE' }
        ]
      },
      {
        id: 'quote_white', name: 'Quote White',
        cardStyle: 'background:#FFFFFF;border-color:#CBD5E1;color:#0F172A;',
        cardHtml: '<span style="font-family:Montserrat,sans-serif;font-weight:800;font-size:13px;">QUOTE</span>',
        bg: { type: 'solid', color: '#FFFFFF', color2: '#F8FAFC' },
        elements: [
          { text: 'QUOTE', yOff: 0, fontFamily: 'Montserrat', fontSize: 0.15, fontWeight: '800', letterSpacing: 2, fill: '#0F172A' }
        ]
      },
      {
        id: 'gold_quote', name: 'Gold Quote',
        cardStyle: 'background:#09090B;border-color:#27272A;color:#FACC15;',
        cardHtml: '<span style="font-family:Montserrat,sans-serif;font-weight:800;font-size:12px;">GOLD<br/>QUOTE</span>',
        bg: { type: 'solid', color: '#09090B', color2: '#18181B' },
        elements: [
          { text: 'GOLD\nQUOTE', yOff: 0, fontFamily: 'Montserrat', fontSize: 0.13, fontWeight: '800', letterSpacing: 2, fill: '#FACC15' }
        ]
      },
      {
        id: 'update', name: 'Update',
        cardStyle: 'background:#000000;border-color:#1E293B;color:#EF4444;',
        cardHtml: '<span style="font-family:Montserrat,sans-serif;font-weight:800;font-size:14px;">UPDATE</span>',
        bg: { type: 'solid', color: '#000000', color2: '#0F172A' },
        elements: [
          { text: 'UPDATE', yOff: 0, fontFamily: 'Montserrat', fontSize: 0.145, fontWeight: '800', letterSpacing: 1, fill: '#EF4444' }
        ]
      }
    ];

    const FRAME_TEMPLATES = [
      { id: 'solid', label: 'Classic', stroke: '#0F172A', gradColor2: '#7D2AE8', strokeWidth: 14, cornerRadius: 0, preview: 'border:3px solid #0F172A;' },
      { id: 'double', label: 'Double', stroke: '#7D2AE8', gradColor2: '#25C2FA', strokeWidth: 12, cornerRadius: 6, preview: 'border:3px double #7D2AE8;' },
      { id: 'rounded', label: 'Rounded', stroke: '#3A5BFF', gradColor2: '#25C2FA', strokeWidth: 14, cornerRadius: 36, preview: 'border:3px solid #3A5BFF;border-radius:9px;' },
      { id: 'neon', label: 'Neon', stroke: '#22D3EE', gradColor2: '#A855F7', strokeWidth: 10, cornerRadius: 18, preview: 'border:2.5px solid #22D3EE;box-shadow:0 0 6px #22D3EE;background:#0F172A;' },
      { id: 'gradient', label: 'Gradient', stroke: '#7D2AE8', gradColor2: '#EC4899', strokeWidth: 16, cornerRadius: 20, preview: 'border:3px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#7D2AE8,#EC4899) border-box;border-radius:7px;' },
      { id: 'brackets', label: 'Brackets', stroke: '#F59E0B', gradColor2: '#EF4444', strokeWidth: 12, cornerRadius: 0, preview: 'border:2px dashed #F59E0B;' },
      { id: 'polaroid', label: 'Polaroid', stroke: '#FFFFFF', gradColor2: '#E2E8F0', strokeWidth: 18, cornerRadius: 6, preview: 'border:3px solid #CBD5E1;border-bottom-width:8px;background:#F8FAFC;' },
      { id: 'dashed', label: 'Stamp', stroke: '#EF4444', gradColor2: '#F97316', strokeWidth: 10, cornerRadius: 8, preview: 'border:2.5px dashed #EF4444;border-radius:5px;' },
      { id: 'circle', label: 'Circle', stroke: '#10B981', gradColor2: '#06B6D4', strokeWidth: 12, cornerRadius: 0, preview: 'border:3px solid #10B981;border-radius:50%;width:26px;' },
      { id: 'gold', label: 'Gold Luxe', stroke: '#D97706', gradColor2: '#FACC15', strokeWidth: 14, cornerRadius: 10, preview: 'border:3px double #D97706;background:#1C0D02;' },
      { id: 'hexagon', label: 'Hexagon', stroke: '#EC4899', gradColor2: '#8B5CF6', strokeWidth: 12, cornerRadius: 0, preview: 'border:2.5px solid #EC4899;transform:skewX(-8deg);' },
      { id: 'film', label: 'Film', stroke: '#0F172A', gradColor2: '#94A3B8', strokeWidth: 16, cornerRadius: 4, preview: 'border:3px solid #0F172A;border-top-width:6px;border-bottom-width:6px;' }
    ];

    const AI_PALETTES = [
      { name: 'Sanva Aura', c1: '#7D2AE8', c2: '#25C2FA', fg: '#FFFFFF', bg: '#0F172A' },
      { name: 'Sunset Pop', c1: '#F97316', c2: '#EC4899', fg: '#FFFFFF', bg: '#FFF7ED' },
      { name: 'Emerald Mint', c1: '#10B981', c2: '#0D9488', fg: '#FFFFFF', bg: '#ECFDF5' },
      { name: 'Royal Gold', c1: '#FACC15', c2: '#D97706', fg: '#0F172A', bg: '#1E1B4B' }
    ];

    const BG_GRADIENTS = [
      { name: 'Sanva Aura', c1: '#7D2AE8', c2: '#25C2FA', type: 'linear' },
      { name: 'Pastel Hero', c1: '#CCFBF1', c2: '#E9D5FF', type: 'linear' },
      { name: 'Sunset', c1: '#F97316', c2: '#EC4899', type: 'linear' },
      { name: 'Oceanic', c1: '#0EA5E9', c2: '#3B82F6', type: 'linear' },
      { name: 'Emerald', c1: '#10B981', c2: '#06B6D4', type: 'linear' },
      { name: 'Midnight', c1: '#0F172A', c2: '#4C1D95', type: 'radial' }
    ];

    const FILTER_PRESETS = [
      { name: 'Original', f: { brightness: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
      { name: 'Vivid', f: { brightness: 108, contrast: 125, saturate: 155, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
      { name: 'B&W', f: { brightness: 105, contrast: 120, saturate: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100 } },
      { name: 'Vintage', f: { brightness: 105, contrast: 95, saturate: 80, hue: -10, blur: 0, sepia: 48, grayscale: 0 } },
      { name: 'Warm', f: { brightness: 106, contrast: 108, saturate: 125, hue: -14, blur: 0, sepia: 24, grayscale: 0 } },
      { name: 'Cool', f: { brightness: 102, contrast: 110, saturate: 112, hue: 20, blur: 0, sepia: 0, grayscale: 0 } },
      { name: 'High Contrast', f: { brightness: 106, contrast: 165, saturate: 120, hue: 0, blur: 0, sepia: 0, grayscale: 0 } }
    ];

    const STARTER_TEMPLATES = [
      {
        id: 'tpl_co', name: 'CO Gradient Monogram', category: 'logo', width: 512, height: 512,
        background: { type: 'solid', color: '#ffffff', color2: '#e0e7ff' },
        elements: [
          { id: 'e1', type: 'shape', shape: 'circle', x: 256, y: 256, w: 360, h: 360, rotation: 0, fill: '#06B6D4', useGradient: true, gradColor2: '#4F46E5', stroke: '#ffffff', strokeWidth: 0, cornerRadius: 0, opacity: 1, shadow: true, visible: true, locked: false },
          { id: 'e2', type: 'text', text: 'CO', x: 256, y: 262, w: 280, h: 140, rotation: 0, fontFamily: 'Montserrat', fontSize: 132, fontWeight: '800', fontStyle: 'normal', letterSpacing: -4, curved: false, curveRadius: 160, fill: '#FFFFFF', stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false }
        ]
      },
      {
        id: 'tpl_fm', name: 'FM Rainbow Badge', category: 'badge', width: 512, height: 512,
        background: { type: 'solid', color: '#ffffff', color2: '#ffffff' },
        elements: [
          { id: 'f1', type: 'shape', shape: 'circle', x: 256, y: 256, w: 370, h: 370, rotation: 0, fill: '#F97316', useGradient: true, gradColor2: '#EC4899', stroke: '#0F172A', strokeWidth: 10, cornerRadius: 0, opacity: 1, shadow: true, visible: true, locked: false },
          { id: 'f2', type: 'icon', iconId: 'rainbow', x: 256, y: 215, w: 210, h: 150, rotation: 0, fill: '#FACC15', useGradient: true, gradColor2: '#38BDF8', stroke: '#0F172A', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false },
          { id: 'f3', type: 'icon', iconId: 'mic', x: 256, y: 235, w: 72, h: 72, rotation: 0, fill: '#FFFFFF', useGradient: false, gradColor2: '#FFFFFF', stroke: '#0F172A', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false },
          { id: 'f4', type: 'text', text: 'fm rainbow', x: 256, y: 332, w: 360, h: 78, rotation: 0, fontFamily: 'Pacifico', fontSize: 52, fontWeight: '400', fontStyle: 'normal', letterSpacing: 1, curved: false, curveRadius: 160, fill: '#FFFFFF', stroke: '#0F172A', strokeWidth: 7, opacity: 1, shadow: false, visible: true, locked: false }
        ]
      },
      {
        id: 'tpl_hex', name: 'Tech Hexagon Icon', category: 'icon', width: 512, height: 512,
        background: { type: 'linear', color: '#0F172A', color2: '#1E1B4B' },
        elements: [
          { id: 'h1', type: 'shape', shape: 'hexagon', x: 256, y: 256, w: 340, h: 340, rotation: 0, fill: '#7D2AE8', useGradient: true, gradColor2: '#25C2FA', stroke: '#FFFFFF', strokeWidth: 6, cornerRadius: 0, opacity: 1, shadow: true, visible: true, locked: false },
          { id: 'h2', type: 'icon', iconId: 'bolt', x: 256, y: 256, w: 150, h: 150, rotation: 0, fill: '#FFFFFF', useGradient: false, gradColor2: '#FFFFFF', stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: true, visible: true, locked: false }
        ]
      },
      {
        id: 'tpl_coffee', name: 'Minimal Coffee Emblem', category: 'badge', width: 512, height: 512,
        background: { type: 'solid', color: '#FEF3C7', color2: '#FDE68A' },
        elements: [
          { id: 'c1', type: 'shape', shape: 'ring', x: 256, y: 256, w: 370, h: 370, rotation: 0, fill: '#78350F', useGradient: false, gradColor2: '#78350F', stroke: '#78350F', strokeWidth: 14, cornerRadius: 0, opacity: 1, shadow: false, visible: true, locked: false },
          { id: 'c2', type: 'text', text: 'ROASTERY • EST 2026', x: 256, y: 256, w: 320, h: 320, rotation: 0, fontFamily: 'Montserrat', fontSize: 28, fontWeight: '800', fontStyle: 'normal', letterSpacing: 4, curved: true, curveRadius: 138, fill: '#78350F', stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false },
          { id: 'c3', type: 'text', text: 'BREWS', x: 256, y: 274, w: 280, h: 80, rotation: 0, fontFamily: 'Playfair Display', fontSize: 64, fontWeight: '700', fontStyle: 'normal', letterSpacing: 2, curved: false, curveRadius: 160, fill: '#451A03', stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false }
        ]
      },
      {
        id: 'tpl_neon', name: 'Neon Studio Badge', category: 'logo', width: 512, height: 512,
        background: { type: 'radial', color: '#2E1065', color2: '#020617' },
        elements: [
          { id: 'n1', type: 'shape', shape: 'rounded', x: 256, y: 256, w: 360, h: 360, rotation: 0, fill: '#1E1B4B', useGradient: false, gradColor2: '#0F172A', stroke: '#22D3EE', strokeWidth: 10, cornerRadius: 72, opacity: 1, shadow: true, visible: true, locked: false },
          { id: 'n2', type: 'icon', iconId: 'crown', x: 256, y: 196, w: 120, h: 120, rotation: 0, fill: '#F472B6', useGradient: true, gradColor2: '#22D3EE', stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false },
          { id: 'n3', type: 'text', text: 'STUDIO', x: 256, y: 318, w: 300, h: 72, rotation: 0, fontFamily: 'Montserrat', fontSize: 54, fontWeight: '800', fontStyle: 'normal', letterSpacing: 6, curved: false, curveRadius: 160, fill: '#FFFFFF', stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false }
        ]
      },
      {
        id: 'tpl_botanical', name: 'Botanical Circle', category: 'photo', width: 512, height: 512,
        background: { type: 'solid', color: '#ECFDF5', color2: '#D1FAE5' },
        elements: [
          { id: 'b1', type: 'image', src: '__SAMPLE_0__', x: 256, y: 256, w: 340, h: 340, rotation: 0, mask: 'circle', preset: 'Original', flipX: false, flipY: false, borderWidth: 12, borderColor: '#10B981', opacity: 1, shadow: true, visible: true, locked: false, filters: { brightness: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 } }
        ]
      }
    ];

    const QUICK_TOOLS = [
      { id: 'filters', title: 'Photo Filter Studio', desc: 'Apply vivid presets, blur, sepia & live sliders', icon: '🎨', bg: 'linear-gradient(135deg,#7D2AE8,#EC4899)' },
      { id: 'masking', title: 'Circle Avatar Maker', desc: 'Crop any photo into a circle, squircle or star', icon: '⭕', bg: 'linear-gradient(135deg,#06B6D4,#3A5BFF)' },
      { id: 'textlogo', title: 'Text Logo Maker', desc: 'Create curved badge & bold monogram logos', icon: '✒️', bg: 'linear-gradient(135deg,#10B981,#06B6D4)' }
    ];

    // =========================================================
    // 3. FILTER SUPPORT DETECTION & PIXEL FALLBACK ENGINE
    // =========================================================
    const CANVAS_FILTER_SUPPORTED = (() => {
      try {
        const c = document.createElement('canvas');
        c.width = 2; c.height = 2;
        const cx = c.getContext('2d');
        if (typeof cx.filter !== 'string') return false;
        cx.fillStyle = '#ff0000';
        cx.fillRect(0, 0, 2, 2);
        const c2 = document.createElement('canvas');
        c2.width = 2; c2.height = 2;
        const cx2 = c2.getContext('2d');
        cx2.filter = 'grayscale(100%)';
        cx2.drawImage(c, 0, 0);
        const d = cx2.getImageData(0, 0, 1, 1).data;
        return Math.abs(d[0] - d[1]) < 5 && Math.abs(d[1] - d[2]) < 5;
      } catch {
        return false;
      }
    })();

    const photoFilterBuffer = document.createElement('canvas');

    function applyPixelFilters(ctx, w, h, f) {
      const b = (f.brightness ?? 100) / 100;
      const c = (f.contrast ?? 100) / 100;
      const s = (f.saturate ?? 100) / 100;
      const hueDeg = f.hue ?? 0;
      const sp = (f.sepia ?? 0) / 100;
      const gr = (f.grayscale ?? 0) / 100;
      const bl = Math.round(f.blur ?? 0);

      if (b === 1 && c === 1 && s === 1 && hueDeg === 0 && sp === 0 && gr === 0 && bl === 0) return;

      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      const rad = (hueDeg * Math.PI) / 180;
      const cosH = Math.cos(rad), sinH = Math.sin(rad);
      const lumR = 0.213, lumG = 0.715, lumB = 0.072;
      const h00 = lumR + cosH * (1 - lumR) + sinH * (-lumR);
      const h01 = lumG + cosH * (-lumG) + sinH * (-lumG);
      const h02 = lumB + cosH * (-lumB) + sinH * (1 - lumB);
      const h10 = lumR + cosH * (-lumR) + sinH * 0.143;
      const h11 = lumG + cosH * (1 - lumG) + sinH * 0.14;
      const h12 = lumB + cosH * (-lumB) + sinH * (-0.283);
      const h20 = lumR + cosH * (-lumR) + sinH * (-(1 - lumR));
      const h21 = lumG + cosH * (-lumG) + sinH * lumG;
      const h22 = lumB + cosH * (1 - lumB) + sinH * lumB;

      for (let i = 0; i < d.length; i += 4) {
        let r = d[i], g = d[i + 1], blc = d[i + 2];
        if (b !== 1) { r *= b; g *= b; blc *= b; }
        if (c !== 1) { r = (r - 128) * c + 128; g = (g - 128) * c + 128; blc = (blc - 128) * c + 128; }
        if (s !== 1) {
          const gray = 0.2126 * r + 0.7152 * g + 0.0722 * blc;
          r = gray + (r - gray) * s; g = gray + (g - gray) * s; blc = gray + (blc - gray) * s;
        }
        if (hueDeg !== 0) {
          const nr = r * h00 + g * h01 + blc * h02;
          const ng = r * h10 + g * h11 + blc * h12;
          const nb = r * h20 + g * h21 + blc * h22;
          r = nr; g = ng; blc = nb;
        }
        if (sp > 0) {
          const sr = r * 0.393 + g * 0.769 + blc * 0.189;
          const sg = r * 0.349 + g * 0.686 + blc * 0.168;
          const sb = r * 0.272 + g * 0.534 + blc * 0.131;
          r = r * (1 - sp) + sr * sp; g = g * (1 - sp) + sg * sp; blc = blc * (1 - sp) + sb * sp;
        }
        if (gr > 0) {
          const gv = 0.2126 * r + 0.7152 * g + 0.0722 * blc;
          r = r * (1 - gr) + gv * gr; g = g * (1 - gr) + gv * gr; blc = blc * (1 - gr) + gv * gr;
        }
        d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
        d[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
        d[i + 2] = blc < 0 ? 0 : blc > 255 ? 255 : blc;
      }
      ctx.putImageData(imgData, 0, 0);

      if (bl > 0) {
        const factor = Math.max(0.08, 1 / (1 + bl * 0.45));
        const sw = Math.max(2, Math.round(w * factor));
        const sh = Math.max(2, Math.round(h * factor));
        const tmp = document.createElement('canvas');
        tmp.width = sw; tmp.height = sh;
        const tctx = tmp.getContext('2d');
        tctx.imageSmoothingEnabled = true;
        tctx.drawImage(ctx.canvas, 0, 0, sw, sh);
        ctx.clearRect(0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(tmp, 0, 0, w, h);
      }
    }

    // =========================================================
    // 4. LOCAL SAMPLE PHOTOS (ZERO CORS TAINT) & THEME
    // =========================================================
    function generateSamplePhotos() {
      const makeArt = (name, drawFn) => {
        const c = document.createElement('canvas');
        c.width = 480; c.height = 480;
        const ctx = c.getContext('2d');
        drawFn(ctx, 480, 480);
        return { name, dataUrl: c.toDataURL('image/png') };
      };

      samplePhotos = [
        makeArt('Sunset Peaks', (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, '#4F46E5'); g.addColorStop(0.55, '#EC4899'); g.addColorStop(1, '#F59E0B');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(w * 0.65, h * 0.34, 72, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#312E81'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.35, h * 0.48); ctx.lineTo(w * 0.72, h); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#1E1B4B'; ctx.beginPath(); ctx.moveTo(w * 0.28, h); ctx.lineTo(w * 0.72, h * 0.42); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
        }),
        makeArt('Neon Waves', (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, '#0F172A'); g.addColorStop(1, '#3B0764');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          ['#22D3EE', '#A855F7', '#F472B6'].forEach((col, i) => {
            ctx.fillStyle = col; ctx.globalAlpha = 0.7;
            ctx.beginPath(); ctx.arc(140 + i * 110, 180 + i * 70, 130, 0, Math.PI * 2); ctx.fill();
          });
          ctx.globalAlpha = 1;
        }),
        makeArt('Botanical Mint', (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, '#A7F3D0'); g.addColorStop(1, '#34D399');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#065F46';
          for (let i = 0; i < 6; i++) {
            ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate((Math.PI / 3) * i);
            ctx.beginPath(); ctx.ellipse(0, -90, 42, 95, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = '#FEF3C7'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2); ctx.fill();
        })
      ];
    }

    function initTheme() {
      const saved = safeStorage.get(THEME_KEY, 'light');
      document.documentElement.classList.toggle('dark', saved === 'dark');
      updateThemeIcons();
    }

    function toggleTheme() {
      const isDark = document.documentElement.classList.toggle('dark');
      safeStorage.set(THEME_KEY, isDark ? 'dark' : 'light');
      updateThemeIcons();
    }

    function updateThemeIcons() {
      const isDark = document.documentElement.classList.contains('dark');
      const ico = isDark ? '☀️' : '🌙';
      const b1 = document.getElementById('dashThemeBtn');
      const b2 = document.getElementById('studioThemeBtn');
      if (b1) b1.textContent = ico;
      if (b2) b2.textContent = ico;
    }

    // =========================================================
    // 5. NAVIGATION & DASHBOARD RENDERING
    // =========================================================
    function switchMainTab(tab) {
      state.activeMainTab = tab;
      document.querySelectorAll('.main-tab').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById(`tab-${tab}`);
      if (target) target.classList.remove('hidden');

      document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.dataset.nav === tab));
      document.querySelectorAll('[data-mnav]').forEach(b => b.classList.toggle('active', b.dataset.mnav === tab));

      const labels = { home: 'Sanva Creative Studio', designs: 'Your Designs', templates: 'Templates Gallery', ai: 'Sanva AI Generator', more: 'Settings & Shortcuts' };
      const hdr = document.getElementById('desktopHeaderLabel');
      if (hdr) hdr.textContent = labels[tab] || 'Sanva';

      if (tab === 'home') renderRecentDesigns();
      if (tab === 'designs') renderDesignsPage(document.getElementById('designsSearchInput')?.value || '');
      if (tab === 'templates') renderTemplatesPage('all');
      if (tab === 'ai') renderAiPalettes();
    }

    function showEditor() {
      showTextCurve = false;
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      canvasColorTarget = null;
      canvasColorElId = null;
      cropState.active = false;
      document.getElementById('dashboardShell').classList.add('hidden');
      document.getElementById('editorView').classList.remove('hidden');
      fitCanvasToWorkspace();
      selectLeftTab(state.activeLeftTab || 'elements');
      if (window.innerWidth <= 900) closeLeftDrawer();
      renderCanvas();
      renderInspector();
    }

    function exitToHome() {
      saveRecentDesign(false);
      document.getElementById('editorView').classList.add('hidden');
      document.getElementById('dashboardShell').classList.remove('hidden');
      renderRecentDesigns();
    }

    function filterHomeContent(q) {
      const term = (q || '').trim().toLowerCase();
      const filtered = STARTER_TEMPLATES.filter(t => !term || t.name.toLowerCase().includes(term) || t.category.includes(term));
      renderTemplateCards(filtered, 'homeTemplatesGrid');
      renderRecentDesigns(term);
    }

    function renderTemplateCards(list, containerId) {
      const el = document.getElementById(containerId);
      if (!el) return;
      if (!list.length) {
        el.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-muted);font-size:13px;">No templates match your search.</div>`;
        return;
      }
      el.innerHTML = list.map(tpl => {
        const previewDesign = {
          width: tpl.width, height: tpl.height, background: tpl.background,
          elements: tpl.elements.map(x => x.type === 'image' && x.src === '__SAMPLE_0__' ? { ...x, src: samplePhotos[0].dataUrl } : x)
        };
        const thumb = renderDesignToDataUrl(previewDesign, 200);
        return `
          <div class="design-card" onclick="loadTemplate('${tpl.id}')">
            <div class="card-thumb checkerboard"><img src="${thumb}" alt="${tpl.name}" /></div>
            <div class="card-meta">
              <p class="card-title">${tpl.name}</p>
              <p class="card-sub" style="text-transform:capitalize;">${tpl.category} · ${tpl.width}×${tpl.height}</p>
            </div>
          </div>`;
      }).join('');
    }

    function renderTemplatesPage(cat = 'all') {
      document.querySelectorAll('.cat-pill').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
      const list = cat === 'all' ? STARTER_TEMPLATES : STARTER_TEMPLATES.filter(t => t.category === cat);
      renderTemplateCards(list, 'allTemplatesGrid');
    }

    function renderQuickTools() {
      const grid = document.getElementById('quickToolsGrid');
      if (!grid) return;
      grid.innerHTML = QUICK_TOOLS.map(t => `
        <button type="button" onclick="launchQuickTool('${t.id}')" class="tool-card">
          <div class="tool-card-ico" style="background:${t.bg};color:#fff;">${t.icon}</div>
          <div>
            <div style="font-size:14px;font-weight:800;">${t.title}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${t.desc}</div>
          </div>
        </button>`).join('');
    }

    // =========================================================
    // 6. SANVA AI PROCEDURAL GENERATOR
    // =========================================================
    function selectAiStyle(style) {
      aiConfig.style = style;
      document.querySelectorAll('[data-ai-style]').forEach(b => b.classList.toggle('active', b.dataset.aiStyle === style));
    }

    function renderAiPalettes() {
      const wrap = document.getElementById('aiPaletteGroup');
      if (!wrap) return;
      wrap.innerHTML = AI_PALETTES.map((p, idx) => `
        <button type="button" onclick="aiConfig.paletteIdx=${idx}; renderAiPalettes();" class="opt-btn ${aiConfig.paletteIdx === idx ? 'active' : ''}" style="display:flex;align-items:center;gap:8px;justify-content:center;">
          <span style="width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,${p.c1},${p.c2});flex-shrink:0;"></span>
          <span>${p.name}</span>
        </button>`).join('');
    }

    function generateAiVariations() {
      const brand = (document.getElementById('aiBrandName')?.value || 'SANVA').trim().toUpperCase();
      const tag = (document.getElementById('aiTagline')?.value || '').trim().toUpperCase();
      const pal = AI_PALETTES[aiConfig.paletteIdx] || AI_PALETTES[0];
      const initials = brand.slice(0, 2);
      const icons = ['crown', 'bolt', 'rocket', 'leaf'];
      const shapes = ['circle', 'rounded', 'hexagon', 'shield'];

      aiGeneratedDesigns = [0, 1, 2, 3].map(i => {
        const els = [];
        const shapeType = aiConfig.style === 'badge' ? 'circle' : shapes[i];
        els.push({
          id: genId(), type: 'shape', shape: shapeType, x: 256, y: 256, w: 360, h: 360, rotation: 0,
          fill: i % 2 === 0 ? pal.c1 : pal.c2, useGradient: true, gradColor2: i % 2 === 0 ? pal.c2 : pal.c1,
          stroke: '#FFFFFF', strokeWidth: aiConfig.style === 'badge' ? 10 : 0, cornerRadius: 72,
          opacity: 1, shadow: true, visible: true, locked: false
        });
        if (aiConfig.style === 'monogram') {
          els.push({
            id: genId(), type: 'text', text: initials, x: 256, y: 252, w: 280, h: 140, rotation: 0,
            fontFamily: 'Montserrat', fontSize: 136, fontWeight: '800', fontStyle: 'normal', letterSpacing: -4,
            curved: false, curveRadius: 160, fill: pal.fg, stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false
          });
        } else {
          els.push({
            id: genId(), type: 'icon', iconId: icons[i], x: 256, y: 196, w: 112, h: 112, rotation: 0,
            fill: pal.fg, useGradient: false, gradColor2: pal.fg, stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false
          });
          els.push({
            id: genId(), type: 'text', text: brand, x: 256, y: 312, w: 320, h: 68, rotation: 0,
            fontFamily: 'Montserrat', fontSize: brand.length > 8 ? 36 : 48, fontWeight: '800', fontStyle: 'normal', letterSpacing: 3,
            curved: false, curveRadius: 160, fill: pal.fg, stroke: '#000000', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false
          });
        }
        if (tag) {
          els.push({
            id: genId(), type: 'text', text: tag, x: 256, y: 362, w: 300, h: 36, rotation: 0,
            fontFamily: 'Inter', fontSize: 18, fontWeight: '700', fontStyle: 'normal', letterSpacing: 3,
            curved: false, curveRadius: 160, fill: pal.fg, stroke: '#000000', strokeWidth: 0, opacity: 0.9, shadow: false, visible: true, locked: false
          });
        }
        return {
          title: `${brand} Concept ${i + 1}`,
          width: 512, height: 512,
          background: { type: 'solid', color: aiConfig.style === 'neon' ? '#0F172A' : pal.bg, color2: pal.c2 },
          elements: els
        };
      });

      document.getElementById('aiResultsSec').classList.remove('hidden');
      document.getElementById('aiResultsGrid').innerHTML = aiGeneratedDesigns.map((d, idx) => `
        <div class="design-card" onclick="openAiDesign(${idx})">
          <div class="card-thumb checkerboard"><img src="${renderDesignToDataUrl(d, 200)}" alt="${d.title}" /></div>
          <div class="card-meta"><p class="card-title">${d.title}</p><p class="card-sub">Click to edit in Studio</p></div>
        </div>`).join('');
      showToast('Generated 4 live logo variations!');
    }

    function openAiDesign(idx) {
      const d = aiGeneratedDesigns[idx];
      if (!d) return;
      state.id = 'sanva_' + Date.now();
      state.title = d.title;
      state.width = d.width;
      state.height = d.height;
      state.background = JSON.parse(JSON.stringify(d.background));
      state.elements = JSON.parse(JSON.stringify(d.elements));
      state.selectedId = null;
      document.getElementById('projectTitleInput').value = state.title;
      resetHistory();
      showEditor();
    }

    // =========================================================
    // 7. RECENT DESIGNS PERSISTENCE
    // =========================================================
    function getSavedDesigns() {
      try {
        const raw = safeStorage.get(STORAGE_KEY, '[]');
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function saveRecentDesign(notify = false) {
      const list = getSavedDesigns();
      const entry = {
        id: state.id || ('sanva_' + Date.now()),
        title: state.title || 'sanva-design',
        width: state.width,
        height: state.height,
        background: state.background,
        elements: state.elements,
        thumb: renderThumbnailDataUrl(),
        updatedAt: Date.now()
      };
      state.id = entry.id;
      const idx = list.findIndex(item => item.id === entry.id);
      if (idx >= 0) list.splice(idx, 1);
      list.unshift(entry);

      let saved = false;
      for (let max = Math.min(list.length, 12); max >= 1; max--) {
        if (safeStorage.set(STORAGE_KEY, JSON.stringify(list.slice(0, max)))) {
          saved = true;
          break;
        }
      }
      if (notify) showToast(saved ? 'Saved to Your Designs!' : 'Saved in session memory');
    }

    function renderDesignCard(item, horizontal = false) {
      return `
        <div class="design-card ${horizontal ? 'horizontal' : ''}" onclick="openSavedDesign('${item.id}')">
          <div class="card-thumb checkerboard">
            <img src="${item.thumb}" alt="${item.title}" />
            <div class="card-actions">
              <button type="button" onclick="event.stopPropagation(); duplicateSavedDesign('${item.id}')" title="Duplicate" class="card-mini-btn">❐</button>
              <button type="button" onclick="event.stopPropagation(); confirmDeleteSavedDesign('${item.id}')" title="Delete" class="card-mini-btn del">✕</button>
            </div>
          </div>
          <div class="card-meta">
            <p class="card-title">${item.title}</p>
            <p class="card-sub">${item.width}×${item.height} px</p>
          </div>
        </div>`;
    }

    function renderRecentDesigns(query = '') {
      const q = (query || '').trim().toLowerCase();
      const list = getSavedDesigns().filter(i => !q || i.title.toLowerCase().includes(q));
      const sec = document.getElementById('recentSec');
      if (!sec) return;
      if (!list.length) { sec.classList.add('hidden'); return; }
      sec.classList.remove('hidden');
      document.getElementById('homeRecentGrid').innerHTML = list.map(i => renderDesignCard(i, true)).join('');
    }

    function renderDesignsPage(query = '') {
      const q = (query || '').trim().toLowerCase();
      const list = getSavedDesigns().filter(i => !q || i.title.toLowerCase().includes(q));
      const grid = document.getElementById('allDesignsGrid');
      if (!grid) return;
      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:44px;color:var(--text-muted);font-size:13px;">No saved designs yet. Create a logo or open a template to get started!</div>`;
        return;
      }
      grid.innerHTML = list.map(i => renderDesignCard(i, false)).join('');
    }

    function openSavedDesign(id) {
      const item = getSavedDesigns().find(x => x.id === id);
      if (!item) return;
      state.id = item.id;
      state.title = item.title;
      state.width = item.width;
      state.height = item.height;
      state.background = JSON.parse(JSON.stringify(item.background));
      state.elements = JSON.parse(JSON.stringify(item.elements));
      state.selectedId = null;
      document.getElementById('projectTitleInput').value = state.title;
      rehydrateImages();
      resetHistory();
      showEditor();
    }

    function duplicateSavedDesign(id) {
      const list = getSavedDesigns();
      const item = list.find(x => x.id === id);
      if (!item) return;
      const copy = JSON.parse(JSON.stringify(item));
      copy.id = 'sanva_' + Date.now();
      copy.title = item.title + ' (Copy)';
      list.unshift(copy);
      safeStorage.set(STORAGE_KEY, JSON.stringify(list.slice(0, 12)));
      renderRecentDesigns();
      renderDesignsPage(document.getElementById('designsSearchInput')?.value || '');
      showToast('Design duplicated');
    }

    function confirmDeleteSavedDesign(id) {
      openConfirmModal('Delete this design?', 'This action cannot be undone.', () => {
        const list = getSavedDesigns().filter(x => x.id !== id);
        safeStorage.set(STORAGE_KEY, JSON.stringify(list));
        renderRecentDesigns();
        renderDesignsPage(document.getElementById('designsSearchInput')?.value || '');
        showToast('Design deleted');
      });
    }

    function clearAllRecentDesigns() {
      safeStorage.remove(STORAGE_KEY);
      renderRecentDesigns();
      renderDesignsPage('');
      showToast('All saved designs cleared');
    }

    // =========================================================
    // 8. LAUNCHERS & UNDO/REDO HISTORY
    // =========================================================
    function genId() { return 'el_' + Math.random().toString(36).slice(2, 9); }

    function startBlankProject(w, h, title, opts = {}) {
      state.id = 'sanva_' + Date.now();
      state.title = title;
      state.width = w;
      state.height = h;
      state.background = { type: 'solid', color: '#ffffff', color2: '#e0e7ff' };
      state.elements = [];
      state.selectedId = null;
      document.getElementById('projectTitleInput').value = title;
      if (opts.squircle) {
        state.background.type = 'transparent';
        state.elements.push({
          id: genId(), type: 'shape', shape: 'rounded', x: w / 2, y: h / 2, w: w * 0.84, h: h * 0.84,
          rotation: 0, fill: '#7D2AE8', useGradient: true, gradColor2: '#25C2FA', stroke: '#ffffff', strokeWidth: 0,
          cornerRadius: Math.round(w * 0.18), opacity: 1, shadow: true, visible: true, locked: false
        });
      }
      resetHistory();
      showEditor();
    }

    function startBadgeProject() {
      startBlankProject(800, 800, 'Sanva Badge');
      addShapeElement('circle', { w: 560, h: 560, fill: '#10B981', useGradient: true, gradColor2: '#06B6D4', stroke: '#ffffff', strokeWidth: 12, shadow: true });
      addIconElement('crown', { w: 190, h: 190, fill: '#ffffff' });
    }

    function openUploadPhotoQuick() {
      startBlankProject(800, 800, 'Sanva Photo');
      state.activeLeftTab = 'uploads';
      showEditor();
      document.getElementById('globalFileInput').click();
    }

    function launchQuickTool(tool) {
      if (tool === 'filters' || tool === 'masking') {
        startBlankProject(800, 800, tool === 'filters' ? 'Sanva Filters' : 'Sanva Circle Avatar');
        addImageElement(samplePhotos[0].dataUrl, { mask: tool === 'masking' ? 'circle' : 'none', w: 580, h: 580 });
        if (window.innerWidth <= 900) toggleMobileInspector(true);
      } else {
        startBlankProject(512, 512, 'Sanva Text Logo');
        addTextElement('curved', false);
      }
    }

    function loadTemplate(id) {
      const tpl = STARTER_TEMPLATES.find(t => t.id === id);
      if (!tpl) return;
      state.id = 'sanva_' + Date.now();
      state.title = tpl.name;
      state.width = tpl.width;
      state.height = tpl.height;
      state.background = JSON.parse(JSON.stringify(tpl.background));
      state.elements = JSON.parse(JSON.stringify(tpl.elements)).map(el => {
        if (el.type === 'image' && el.src === '__SAMPLE_0__') el.src = samplePhotos[0].dataUrl;
        return el;
      });
      state.selectedId = null;
      document.getElementById('projectTitleInput').value = state.title;
      rehydrateImages();
      resetHistory();
      showEditor();
      showToast(`Loaded "${tpl.name}"`);
    }

    function snapshotState() {
      return JSON.stringify({ width: state.width, height: state.height, background: state.background, elements: state.elements });
    }

    function resetHistory() {
      state.history = [snapshotState()];
      state.historyIndex = 0;
      updateHistoryButtons();
    }

    function commitHistory() {
      const snap = snapshotState();
      state.history = state.history.slice(0, state.historyIndex + 1);
      state.history.push(snap);
      if (state.history.length > 40) state.history.shift();
      state.historyIndex = state.history.length - 1;
      updateHistoryButtons();
    }

    function undo() {
      if (state.historyIndex <= 0) return;
      cropState.active = false;
      state.historyIndex--;
      restoreSnapshot(state.history[state.historyIndex]);
    }

    function redo() {
      if (state.historyIndex >= state.history.length - 1) return;
      cropState.active = false;
      state.historyIndex++;
      restoreSnapshot(state.history[state.historyIndex]);
    }

    function restoreSnapshot(snapStr) {
      const data = JSON.parse(snapStr);
      state.width = data.width;
      state.height = data.height;
      state.background = data.background;
      state.elements = data.elements;
      if (!state.elements.some(e => e.id === state.selectedId)) state.selectedId = null;
      rehydrateImages();
      updateHistoryButtons();
      renderCanvas();
      renderInspector();
      if (state.activeLeftTab === 'layers') renderLeftDrawer();
    }

    function updateHistoryButtons() {
      const u = document.getElementById('undoBtn');
      const r = document.getElementById('redoBtn');
      if (u) u.disabled = state.historyIndex <= 0;
      if (r) r.disabled = state.historyIndex >= state.history.length - 1;
    }

    // =========================================================
    // 9. ELEMENTS & IMAGE RE-HYDRATION
    // =========================================================
    function loadImageToCache(src, onLoad) {
      if (!src) return null;
      if (imageCache.has(src)) {
        const cached = imageCache.get(src);
        if (!cached.complete && onLoad && !cached._hasLoadCb) {
          cached._hasLoadCb = true;
          cached.addEventListener('load', onLoad, { once: true });
        }
        return cached;
      }
      const img = new Image();
      if (onLoad) {
        img._hasLoadCb = true;
        img.addEventListener('load', onLoad, { once: true });
      }
      img.src = src;
      imageCache.set(src, img);
      return img;
    }

    function rehydrateImages() {
      state.elements.forEach(el => {
        if (el.type === 'image' && el.src) loadImageToCache(el.src, () => renderCanvas());
      });
    }

    function addShapeElement(shape, overrides = {}) {
      const size = Math.round(Math.min(state.width, state.height) * 0.45);
      const el = {
        id: genId(), type: 'shape', shape, x: state.width / 2, y: state.height / 2,
        w: size, h: size, rotation: 0, fill: '#7D2AE8', useGradient: false, gradColor2: '#25C2FA',
        stroke: '#0F172A', strokeWidth: shape === 'ring' ? 14 : 0, cornerRadius: 28,
        opacity: 1, shadow: false, visible: true, locked: false, ...overrides
      };
      state.elements.push(el);
      state.selectedId = el.id;
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      commitHistory(); renderCanvas(); renderInspector();
    }

    function addIconElement(iconId, overrides = {}) {
      const size = Math.round(Math.min(state.width, state.height) * 0.34);
      const el = {
        id: genId(), type: 'icon', iconId, x: state.width / 2, y: state.height / 2,
        w: size, h: size, rotation: 0, fill: '#3A5BFF', useGradient: false, gradColor2: '#25C2FA',
        stroke: '#0F172A', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false, ...overrides
      };
      state.elements.push(el);
      state.selectedId = el.id;
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      commitHistory(); renderCanvas(); renderInspector();
    }

    function addTextElement(preset = 'heading', openEditorNow = true) {
      const base = Math.min(state.width, state.height);
      const isCurved = preset === 'curved';
      const el = {
        id: genId(), type: 'text',
        text: isCurved ? 'SANVA STUDIO' : (preset === 'subheading' ? 'Creative Studio' : 'Sanva Brand'),
        x: state.width / 2, y: state.height / 2,
        w: isCurved ? Math.round(base * 0.68) : Math.round(state.width * 0.72),
        h: isCurved ? Math.round(base * 0.68) : Math.round(base * 0.16),
        rotation: 0, fontFamily: 'Montserrat',
        fontSize: Math.round(base * (isCurved ? 0.068 : preset === 'subheading' ? 0.075 : 0.12)),
        fontWeight: '800', fontStyle: 'normal', letterSpacing: isCurved ? 4 : 0,
        curved: isCurved, curveRadius: Math.round(base * 0.32),
        fill: '#0F172A', stroke: '#FFFFFF', strokeWidth: 0, opacity: 1, shadow: false, visible: true, locked: false
      };
      state.elements.push(el);
      state.selectedId = el.id;
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      if (openEditorNow) showTextCurve = true;
      commitHistory(); renderCanvas(); renderInspector();
      if (window.innerWidth <= 900) closeLeftDrawer();
      if (openEditorNow) openInlineTextEditor(el);
    }

    function addImageElement(src, overrides = {}) {
      const size = Math.round(Math.min(state.width, state.height) * 0.65);
      const el = {
        id: genId(), type: 'image', src, x: state.width / 2, y: state.height / 2,
        w: size, h: size, rotation: 0, mask: 'none', preset: 'Original', flipX: false, flipY: false,
        borderWidth: 0, borderColor: '#ffffff', opacity: 1, shadow: false, visible: true, locked: false,
        filters: { brightness: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 },
        ...overrides
      };
      loadImageToCache(src, () => renderCanvas());
      state.elements.push(el);
      state.selectedId = el.id;
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      commitHistory(); renderCanvas(); renderInspector();
    }

    function addFrameElement(idx = 0) {
      const tpl = FRAME_TEMPLATES[idx] || FRAME_TEMPLATES[0];
      const w = Math.round(state.width * 0.86);
      const h = Math.round(state.height * 0.86);
      const el = {
        id: genId(), type: 'frame',
        frameStyle: tpl.id, frameLabel: tpl.label,
        x: state.width / 2, y: state.height / 2,
        w, h, rotation: 0,
        stroke: tpl.stroke, gradColor2: tpl.gradColor2,
        strokeWidth: tpl.strokeWidth, cornerRadius: tpl.cornerRadius,
        opacity: 1, shadow: false, visible: true, locked: false
      };
      state.elements.push(el);
      state.selectedId = el.id;
      showTextCurve = false;
      cropState.active = false;
      textTemplatesInspectorActive = false;
      framesInspectorActive = true;
      commitHistory(); renderCanvas(); renderInspector();
      showToast(`Added "${tpl.label}" frame`);
    }

    function selectOrAddFrame(idx) {
      const tpl = FRAME_TEMPLATES[idx] || FRAME_TEMPLATES[0];
      const el = getSelectedElement();
      if (el && el.type === 'frame') {
        if (el.locked) { showToast('Frame layer is locked'); return; }
        el.frameStyle = tpl.id;
        el.frameLabel = tpl.label;
        el.stroke = tpl.stroke;
        el.gradColor2 = tpl.gradColor2;
        el.strokeWidth = tpl.strokeWidth;
        el.cornerRadius = tpl.cornerRadius;
        commitHistory(); renderCanvas(); renderInspector();
      } else {
        addFrameElement(idx);
      }
    }

    function openFramesInspector() {
      showTextCurve = false;
      cropState.active = false;
      textTemplatesInspectorActive = false;
      framesInspectorActive = true;
      if (window.innerWidth <= 900) {
        closeLeftDrawer();
        toggleMobileInspector(true);
      }
      renderLeftDrawer();
      renderInspector();
    }

    function openTextTemplatesInspector() {
      showTextCurve = false;
      cropState.active = false;
      framesInspectorActive = false;
      textTemplatesInspectorActive = true;
      if (window.innerWidth <= 900) {
        closeLeftDrawer();
        toggleMobileInspector(true);
      }
      renderLeftDrawer();
      renderInspector();
    }

    const IMAGE_EXT_MIME = {
      png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', jfif: 'image/jpeg',
      webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml', bmp: 'image/bmp',
      ico: 'image/x-icon', avif: 'image/avif', tif: 'image/tiff', tiff: 'image/tiff',
      heic: 'image/heic', heif: 'image/heif', apng: 'image/apng'
    };

    function resolveImageMime(file) {
      if (!file) return '';
      if (file.type && file.type.startsWith('image/')) return file.type;
      const ext = (file.name || '').split('.').pop().toLowerCase();
      return IMAGE_EXT_MIME[ext] || '';
    }

    function computeFitSize(nw, nh) {
      const maxDim = Math.round(Math.min(state.width, state.height) * 0.65);
      if (!nw || !nh) return { w: maxDim, h: maxDim };
      if (nw >= nh) return { w: maxDim, h: Math.max(24, Math.round(maxDim * (nh / nw))) };
      return { w: Math.max(24, Math.round(maxDim * (nw / nh))), h: maxDim };
    }

    function importDecodedImage(src, fileName, nw, nh) {
      const fit = computeFitSize(nw, nh);
      addImageElement(src, fit);
      if (window.innerWidth <= 900) closeLeftDrawer();
      showToast(`Added "${fileName}"`);
    }

    async function normalizeSvgBlob(blob) {
      try {
        let text = await blob.text();
        if (!/<svg[\s>]/i.test(text)) return blob;
        if (!/\sxmlns\s*=/i.test(text)) {
          text = text.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
        }
        const vbMatch = text.match(/viewBox\s*=\s*["']\s*[-.\d]+\s+[-.\d]+\s+([.\d]+)\s+([.\d]+)\s*["']/i);
        const wMatch = text.match(/<svg[^>]*\swidth\s*=\s*["']([^"']+)["']/i);
        const hMatch = text.match(/<svg[^>]*\sheight\s*=\s*["']([^"']+)["']/i);
        const needsW = !wMatch || /%/.test(wMatch[1]);
        const needsH = !hMatch || /%/.test(hMatch[1]);
        if (needsW || needsH) {
          const vw = vbMatch ? Math.max(1, parseFloat(vbMatch[1])) : 512;
          const vh = vbMatch ? Math.max(1, parseFloat(vbMatch[2])) : 512;
          if (needsW) text = text.replace(/<svg\b([^>]*)>/i, `<svg$1 width="${vw}">`);
          if (needsH) text = text.replace(/<svg\b([^>]*)>/i, `<svg$1 height="${vh}">`);
        }
        return new Blob([text], { type: 'image/svg+xml' });
      } catch {
        return blob;
      }
    }

    async function handleFileUpload(files) {
      if (!files || !files.length) return;
      for (const file of Array.from(files)) {
        const mime = resolveImageMime(file);
        if (!mime) {
          showToast(`Unsupported file: "${file.name}"`);
          continue;
        }
        let blob = file.type && file.type.startsWith('image/') ? file : new Blob([file], { type: mime });
        if (mime === 'image/svg+xml' || /\.svg$/i.test(file.name || '')) {
          blob = await normalizeSvgBlob(blob);
        }
        const reader = new FileReader();
        reader.onload = async e => {
          const dataUrl = e.target.result;
          const img = new Image();
          img.onload = () => {
            imageCache.set(dataUrl, img);
            importDecodedImage(dataUrl, file.name, img.naturalWidth || img.width, img.naturalHeight || img.height);
          };
          img.onerror = async () => {
            if (typeof createImageBitmap === 'function') {
              try {
                const bmp = await createImageBitmap(blob);
                const c = document.createElement('canvas');
                c.width = bmp.width;
                c.height = bmp.height;
                c.getContext('2d').drawImage(bmp, 0, 0);
                bmp.close?.();
                const pngUrl = c.toDataURL('image/png');
                importDecodedImage(pngUrl, file.name, c.width, c.height);
                return;
              } catch {}
            }
            showToast(`Could not import "${file.name}" in this browser`);
          };
          img.src = dataUrl;
        };
        reader.readAsDataURL(blob);
      }
    }

    function setupDragAndDrop() {
      const ws = document.getElementById('workspaceContainer');
      const overlay = document.getElementById('dropOverlay');
      ws.addEventListener('dragover', e => { e.preventDefault(); overlay.classList.remove('hidden'); });
      ws.addEventListener('dragleave', e => { if (!ws.contains(e.relatedTarget)) overlay.classList.add('hidden'); });
      ws.addEventListener('drop', e => {
        e.preventDefault();
        overlay.classList.add('hidden');
        if (e.dataTransfer.files && e.dataTransfer.files.length) handleFileUpload(e.dataTransfer.files);
      });
    }

    function getSelectedElement() { return state.elements.find(e => e.id === state.selectedId) || null; }

    function updateSelected(patch, save = true) {
      const el = getSelectedElement();
      if (!el) return;
      Object.assign(el, patch);
      renderCanvas();
      if (save) commitHistory();
    }

    function toggleSelectedLock() {
      toggleLock(state.selectedId);
    }

    function deleteSelected() {
      const el = getSelectedElement();
      if (!el) return;
      if (el.locked) { showToast('Layer is locked'); return; }
      if (cropState.active && cropState.id === el.id) cropState.active = false;
      state.elements = state.elements.filter(e => e.id !== state.selectedId);
      state.selectedId = null;
      commitHistory(); renderCanvas(); renderInspector();
      if (state.activeLeftTab === 'layers') renderLeftDrawer();
    }

    function duplicateSelected() {
      const el = getSelectedElement();
      if (!el) return;
      const copy = JSON.parse(JSON.stringify(el));
      copy.id = genId();
      copy.x += 20; copy.y += 20; copy.locked = false;
      state.elements.push(copy);
      state.selectedId = copy.id;
      if (copy.type === 'image') loadImageToCache(copy.src, () => renderCanvas());
      commitHistory(); renderCanvas(); renderInspector();
      if (state.activeLeftTab === 'layers') renderLeftDrawer();
    }

    function moveLayer(id, dir) {
      const idx = state.elements.findIndex(e => e.id === id);
      if (idx < 0) return;
      const next = idx + dir;
      if (next < 0 || next >= state.elements.length) return;
      const [item] = state.elements.splice(idx, 1);
      state.elements.splice(next, 0, item);
      commitHistory(); renderCanvas();
      if (state.activeLeftTab === 'layers') renderLeftDrawer();
    }

    // =========================================================
    // 10. CANVAS RENDERING ENGINE
    // =========================================================
    function traceShapePath(ctx, shape, w, h, radius = 24) {
      const hw = w / 2, hh = h / 2;
      ctx.beginPath();
      if (shape === 'circle' || shape === 'ring') {
        ctx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
      } else if (shape === 'rounded' || shape === 'squircle') {
        const r = Math.min(hw, hh, shape === 'squircle' ? Math.min(w, h) * 0.26 : radius);
        ctx.moveTo(-hw + r, -hh);
        ctx.arcTo(hw, -hh, hw, hh, r);
        ctx.arcTo(hw, hh, -hw, hh, r);
        ctx.arcTo(-hw, hh, -hw, -hh, r);
        ctx.arcTo(-hw, -hh, hw, -hh, r);
        ctx.closePath();
      } else if (shape === 'diamond') {
        ctx.moveTo(0, -hh); ctx.lineTo(hw, 0); ctx.lineTo(0, hh); ctx.lineTo(-hw, 0); ctx.closePath();
      } else if (shape === 'hexagon') {
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i - Math.PI / 2;
          const px = Math.cos(a) * hw, py = Math.sin(a) * hh;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (shape === 'star') {
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 1 : 0.45;
          const a = (Math.PI / 5) * i - Math.PI / 2;
          const px = Math.cos(a) * hw * r, py = Math.sin(a) * hh * r;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (shape === 'shield') {
        ctx.moveTo(0, -hh);
        ctx.lineTo(hw, -hh * 0.55);
        ctx.quadraticCurveTo(hw, hh * 0.45, 0, hh);
        ctx.quadraticCurveTo(-hw, hh * 0.45, -hw, -hh * 0.55);
        ctx.closePath();
      } else {
        ctx.rect(-hw, -hh, w, h);
      }
    }

    function drawBackground(ctx, bg, w, h, forceTransparent = false) {
      ctx.clearRect(0, 0, w, h);
      if (forceTransparent || !bg || bg.type === 'transparent') return;
      if (bg.type === 'solid') {
        ctx.fillStyle = bg.color || '#ffffff';
      } else if (bg.type === 'linear') {
        const angle = (bg.angle ?? 135) * Math.PI / 180;
        const ux = Math.sin(angle), uy = -Math.cos(angle);
        const half = (Math.abs(w * ux) + Math.abs(h * uy)) / 2;
        const g = ctx.createLinearGradient(w / 2 - ux * half, h / 2 - uy * half, w / 2 + ux * half, h / 2 + uy * half);
        g.addColorStop(0, bg.color || '#7D2AE8');
        g.addColorStop(1, bg.color2 || '#25C2FA');
        ctx.fillStyle = g;
      } else if (bg.type === 'radial') {
        const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.72);
        g.addColorStop(0, bg.color || '#2E1065');
        g.addColorStop(1, bg.color2 || '#020617');
        ctx.fillStyle = g;
      }
      ctx.fillRect(0, 0, w, h);
    }

    function drawElement(ctx, el, isExport = false) {
      if (!el.visible) return;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
      ctx.globalAlpha = el.opacity ?? 1;

      if (el.shadow) {
        ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 6;
      }

      if (el.type === 'shape') {
        traceShapePath(ctx, el.shape, el.w, el.h, el.cornerRadius ?? 24);
        if (el.shape !== 'ring') {
          if (el.useGradient) {
            const g = ctx.createLinearGradient(-el.w / 2, -el.h / 2, el.w / 2, el.h / 2);
            g.addColorStop(0, el.fill || '#7D2AE8');
            g.addColorStop(1, el.gradColor2 || '#25C2FA');
            ctx.fillStyle = g;
          } else {
            ctx.fillStyle = el.fill || '#7D2AE8';
          }
          ctx.fill();
        }
        const sw = el.shape === 'ring' ? Math.max(4, el.strokeWidth || 12) : (el.strokeWidth || 0);
        if (sw > 0) {
          ctx.strokeStyle = el.shape === 'ring' ? (el.stroke || el.fill || '#7D2AE8') : (el.stroke || '#0F172A');
          ctx.lineWidth = sw;
          ctx.stroke();
        }
      } else if (el.type === 'frame') {
        const hw = el.w / 2, hh = el.h / 2;
        const lw = Math.max(2, el.strokeWidth || 12);
        const cr = Math.min(hw, hh, el.cornerRadius || 0);
        const c1 = el.stroke || '#0F172A';
        const c2 = el.gradColor2 || '#25C2FA';
        const st = el.frameStyle || 'solid';

        if (st === 'neon') {
          ctx.shadowColor = c1;
          ctx.shadowBlur = 24;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }

        if (st === 'polaroid') {
          const pad = Math.max(10, lw * 1.1);
          const bot = Math.max(pad * 2.6, el.h * 0.16);
          ctx.fillStyle = c1;
          ctx.beginPath();
          traceShapePath(ctx, 'rounded', el.w, el.h, cr);
          ctx.rect(-hw + pad, -hh + pad, Math.max(10, el.w - pad * 2), Math.max(10, el.h - pad - bot));
          ctx.fill('evenodd');
          ctx.strokeStyle = c2;
          ctx.lineWidth = 2;
          traceShapePath(ctx, 'rounded', el.w, el.h, cr);
          ctx.stroke();
        } else if (st === 'film') {
          const band = Math.max(16, lw * 1.5);
          ctx.fillStyle = c1;
          ctx.beginPath();
          ctx.rect(-hw, -hh, el.w, el.h);
          ctx.rect(-hw + lw * 0.7, -hh + band, Math.max(10, el.w - lw * 1.4), Math.max(10, el.h - band * 2));
          ctx.fill('evenodd');
          ctx.fillStyle = c2;
          const holeW = Math.max(8, band * 0.48), holeH = Math.max(6, band * 0.42), step = holeW * 1.9;
          for (let hx = -hw + holeW; hx < hw - holeW; hx += step) {
            ctx.fillRect(hx, -hh + (band - holeH) / 2, holeW, holeH);
            ctx.fillRect(hx, hh - (band + holeH) / 2, holeW, holeH);
          }
        } else if (st === 'brackets') {
          const arm = Math.min(el.w, el.h) * 0.22;
          ctx.strokeStyle = c1;
          ctx.lineWidth = lw;
          ctx.lineCap = 'square';
          ctx.beginPath();
          ctx.moveTo(-hw, -hh + arm); ctx.lineTo(-hw, -hh); ctx.lineTo(-hw + arm, -hh);
          ctx.moveTo(hw - arm, -hh); ctx.lineTo(hw, -hh); ctx.lineTo(hw, -hh + arm);
          ctx.moveTo(hw, hh - arm); ctx.lineTo(hw, hh); ctx.lineTo(hw - arm, hh);
          ctx.moveTo(-hw + arm, hh); ctx.lineTo(-hw, hh); ctx.lineTo(-hw, hh - arm);
          ctx.stroke();
        } else if (st === 'circle') {
          ctx.strokeStyle = c1; ctx.lineWidth = lw;
          traceShapePath(ctx, 'circle', el.w - lw, el.h - lw, 0); ctx.stroke();
          ctx.strokeStyle = c2; ctx.lineWidth = Math.max(2, lw * 0.35);
          traceShapePath(ctx, 'circle', Math.max(12, el.w - lw * 2.8), Math.max(12, el.h - lw * 2.8), 0); ctx.stroke();
        } else if (st === 'hexagon') {
          ctx.strokeStyle = c1; ctx.lineWidth = lw;
          traceShapePath(ctx, 'hexagon', el.w - lw, el.h - lw, 0); ctx.stroke();
        } else if (st === 'double' || st === 'gold') {
          ctx.strokeStyle = c1; ctx.lineWidth = lw * 0.7;
          traceShapePath(ctx, cr > 0 ? 'rounded' : 'square', el.w - lw, el.h - lw, cr); ctx.stroke();
          const gap = Math.max(8, lw * 1.4);
          ctx.strokeStyle = c2; ctx.lineWidth = Math.max(2, lw * 0.35);
          traceShapePath(ctx, cr > 0 ? 'rounded' : 'square', Math.max(12, el.w - gap * 2), Math.max(12, el.h - gap * 2), Math.max(0, cr - gap * 0.5)); ctx.stroke();
          if (st === 'gold') {
            ctx.fillStyle = c2;
            [[-hw + lw * 0.5, -hh + lw * 0.5], [hw - lw * 0.5, -hh + lw * 0.5], [hw - lw * 0.5, hh - lw * 0.5], [-hw + lw * 0.5, hh - lw * 0.5]].forEach(([dx, dy]) => {
              ctx.beginPath(); ctx.arc(dx, dy, Math.max(3, lw * 0.32), 0, Math.PI * 2); ctx.fill();
            });
          }
        } else {
          if (st === 'gradient') {
            const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
            g.addColorStop(0, c1); g.addColorStop(1, c2);
            ctx.strokeStyle = g;
          } else {
            ctx.strokeStyle = c1;
          }
          if (st === 'dashed') ctx.setLineDash([lw * 1.6, lw * 1.1]);
          ctx.lineWidth = lw;
          traceShapePath(ctx, cr > 0 ? 'rounded' : 'square', el.w - lw, el.h - lw, cr);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else if (el.type === 'icon') {
        const ic = VECTOR_ICONS.find(v => v.id === el.iconId) || VECTOR_ICONS[0];
        ctx.save();
        ctx.scale(el.w / 24, el.h / 24);
        ctx.translate(-12, -12);
        const p = new Path2D(ic.path);
        if (el.useGradient) {
          const g = ctx.createLinearGradient(0, 0, 24, 24);
          g.addColorStop(0, el.fill || '#3A5BFF');
          g.addColorStop(1, el.gradColor2 || '#25C2FA');
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = el.fill || '#3A5BFF';
        }
        ctx.fill(p);
        if (el.strokeWidth > 0) {
          ctx.strokeStyle = el.stroke || '#0F172A';
          ctx.lineWidth = el.strokeWidth / (el.w / 24);
          ctx.stroke(p);
        }
        ctx.restore();
      } else if (el.type === 'image') {
        const img = loadImageToCache(el.src, () => renderCanvas());
        const isCroppingThis = !isExport && cropState.active && cropState.id === el.id;
        ctx.save();
        if (!isCroppingThis && el.mask && el.mask !== 'none') {
          traceShapePath(ctx, el.mask, el.w, el.h, Math.min(el.w, el.h) * 0.22);
          ctx.clip();
        }
        const f = el.filters || {};
        const nw = img ? (img.naturalWidth || img.width) : 0;
        const nh = img ? (img.naturalHeight || img.height) : 0;
        if (img && img.complete && nw > 0 && nh > 0) {
          if (isCroppingThis) {
            const fullW = cropState.fullR - cropState.fullL;
            const fullH = cropState.fullB - cropState.fullT;
            ctx.translate((cropState.fullL + cropState.fullR) / 2, (cropState.fullT + cropState.fullB) / 2);
            ctx.scale(el.flipX ? -1 : 1, el.flipY ? -1 : 1);
            ctx.drawImage(img, -fullW / 2, -fullH / 2, fullW, fullH);
          } else {
            ctx.scale(el.flipX ? -1 : 1, el.flipY ? -1 : 1);
            const c = el.crop || { x: 0, y: 0, w: 1, h: 1 };
            const sx = c.x * nw, sy = c.y * nh;
            const sw = Math.max(1, c.w * nw), sh = Math.max(1, c.h * nh);
            const hasFilter = (f.brightness ?? 100) !== 100 || (f.contrast ?? 100) !== 100 ||
              (f.saturate ?? 100) !== 100 || (f.hue ?? 0) !== 0 || (f.blur ?? 0) !== 0 ||
              (f.sepia ?? 0) !== 0 || (f.grayscale ?? 0) !== 0;

            if (!hasFilter) {
              const scale = Math.max(el.w / sw, el.h / sh);
              const dw = sw * scale, dh = sh * scale;
              ctx.save();
              ctx.beginPath();
              ctx.rect(-el.w / 2, -el.h / 2, el.w, el.h);
              ctx.clip();
              ctx.drawImage(img, sx, sy, sw, sh, -dw / 2, -dh / 2, dw, dh);
              ctx.restore();
            } else {
              const bw = Math.max(2, Math.round(el.w));
              const bh = Math.max(2, Math.round(el.h));
              photoFilterBuffer.width = bw;
              photoFilterBuffer.height = bh;
              const bctx = photoFilterBuffer.getContext('2d');
              bctx.clearRect(0, 0, bw, bh);

              const scale = Math.max(bw / sw, bh / sh);
              const dw = sw * scale, dh = sh * scale;
              const dx = (bw - dw) / 2, dy = (bh - dh) / 2;

              if (CANVAS_FILTER_SUPPORTED) {
                bctx.filter = `brightness(${f.brightness ?? 100}%) contrast(${f.contrast ?? 100}%) saturate(${f.saturate ?? 100}%) hue-rotate(${f.hue ?? 0}deg) blur(${f.blur ?? 0}px) sepia(${f.sepia ?? 0}%) grayscale(${f.grayscale ?? 0}%)`;
                bctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
                bctx.filter = 'none';
              } else {
                bctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
                applyPixelFilters(bctx, bw, bh, f);
              }
              ctx.drawImage(photoFilterBuffer, -el.w / 2, -el.h / 2, el.w, el.h);
            }
          }
        } else {
          ctx.fillStyle = '#CBD5E1';
          ctx.fillRect(-el.w / 2, -el.h / 2, el.w, el.h);
        }
        ctx.restore();

        if (!isCroppingThis && el.borderWidth > 0) {
          ctx.shadowColor = 'transparent';
          traceShapePath(ctx, (el.mask && el.mask !== 'none') ? el.mask : 'square', el.w, el.h, Math.min(el.w, el.h) * 0.22);
          ctx.strokeStyle = el.borderColor || '#ffffff';
          ctx.lineWidth = el.borderWidth;
          ctx.stroke();
        }
      } else if (el.type === 'text') {
        ctx.font = `${el.fontStyle || 'normal'} ${el.fontWeight || '700'} ${el.fontSize || 48}px "${el.fontFamily || 'Inter'}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = el.fill || '#0F172A';
        ctx.lineJoin = 'round';
        const txt = el.text || '';

        const drawStyledText = (str, x, y) => {
          if (el.textEffect === '3d-gold') {
            ctx.save();
            ctx.shadowColor = 'transparent';
            for (let s = 4; s >= 1; s--) {
              ctx.fillStyle = s > 2 ? '#991B1B' : '#EA580C';
              ctx.fillText(str, x + s * 1.6, y + s * 1.6);
            }
            ctx.restore();
          } else if (el.textEffect === '3d-rgb') {
            ctx.save();
            ctx.shadowColor = 'transparent';
            ctx.fillStyle = '#22D3EE';
            ctx.fillText(str, x - 3, y - 2);
            ctx.fillStyle = '#EF4444';
            ctx.fillText(str, x + 3, y + 2);
            ctx.restore();
          } else if (el.textEffect === 'glow') {
            ctx.shadowColor = el.glowColor || '#22D3EE';
            ctx.shadowBlur = 24;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
          }
          if (el.strokeWidth > 0) { ctx.strokeStyle = el.stroke || '#000'; ctx.lineWidth = el.strokeWidth; ctx.strokeText(str, x, y); }
          ctx.fillStyle = el.fill || '#0F172A';
          ctx.fillText(str, x, y);
        };

        if (el.curved && txt.length > 0) {
          const r = Math.max(40, el.curveRadius || 150);
          const chars = Array.from(txt);
          const widths = chars.map(ch => ctx.measureText(ch).width + (el.letterSpacing || 0));
          const totalW = widths.reduce((a, b) => a + b, 0);
          let angle = -(totalW / r) / 2;

          chars.forEach((ch, idx) => {
            const cw = widths[idx];
            angle += (cw / 2) / r;
            ctx.save();
            ctx.rotate(angle);
            ctx.translate(0, -r);
            drawStyledText(ch, 0, 0);
            ctx.restore();
            angle += (cw / 2) / r;
          });
        } else {
          const lines = txt.split('\n');
          const lineH = (el.fontSize || 48) * 1.18;
          const startY = -((lines.length - 1) * lineH) / 2;
          lines.forEach((line, li) => {
            const y = startY + li * lineH;
            if ((el.letterSpacing || 0) !== 0 && line.length > 1) {
              const chars = Array.from(line);
              const widths = chars.map(ch => ctx.measureText(ch).width);
              const totalW = widths.reduce((a, b) => a + b, 0) + (chars.length - 1) * el.letterSpacing;
              let cx = -totalW / 2;
              chars.forEach((ch, ci) => {
                const x = cx + widths[ci] / 2;
                drawStyledText(ch, x, y);
                cx += widths[ci] + el.letterSpacing;
              });
            } else {
              drawStyledText(line, 0, y);
            }
          });
        }
      }
      ctx.restore();
    }

    function getCropHandles() {
      const { l, t, r, b } = cropState;
      const mx = (l + r) / 2, my = (t + b) / 2;
      return [
        { id: 'nw', x: l, y: t, kind: 'corner' },
        { id: 'n',  x: mx, y: t, kind: 'mid' },
        { id: 'ne', x: r, y: t, kind: 'corner' },
        { id: 'e',  x: r, y: my, kind: 'mid' },
        { id: 'se', x: r, y: b, kind: 'corner' },
        { id: 's',  x: mx, y: b, kind: 'mid' },
        { id: 'sw', x: l, y: b, kind: 'corner' },
        { id: 'w',  x: l, y: my, kind: 'mid' }
      ];
    }

    function drawCropOverlay(ctx, el) {
      if (!el || !el.visible) return;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
      const invZ = 1 / Math.max(0.2, state.zoom);
      const { fullL, fullT, fullR, fullB, l, t, r, b } = cropState;
      const fullW = fullR - fullL, fullH = fullB - fullT;
      const cw = r - l, ch = b - t;

      // Dim outside crop area
      ctx.fillStyle = 'rgba(15, 23, 42, 0.56)';
      if (t > fullT) ctx.fillRect(fullL, fullT, fullW, t - fullT);
      if (fullB > b) ctx.fillRect(fullL, b, fullW, fullB - b);
      if (l > fullL) ctx.fillRect(fullL, t, l - fullL, ch);
      if (fullR > r) ctx.fillRect(r, t, fullR - r, ch);

      // Full image dashed bounds
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 1 * invZ;
      ctx.setLineDash([4 * invZ, 4 * invZ]);
      ctx.strokeRect(fullL, fullT, fullW, fullH);
      ctx.setLineDash([]);

      // Rule-of-thirds grid inside crop box
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1 * invZ;
      ctx.beginPath();
      ctx.moveTo(l + cw / 3, t); ctx.lineTo(l + cw / 3, b);
      ctx.moveTo(l + (cw * 2) / 3, t); ctx.lineTo(l + (cw * 2) / 3, b);
      ctx.moveTo(l, t + ch / 3); ctx.lineTo(r, t + ch / 3);
      ctx.moveTo(l, t + (ch * 2) / 3); ctx.lineTo(r, t + (ch * 2) / 3);
      ctx.stroke();

      // Crop box border
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2 * invZ;
      ctx.strokeRect(l, t, cw, ch);

      // 4 corner handles + 4 edge midpoint handles
      getCropHandles().forEach(h => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#7D2AE8';
        ctx.lineWidth = 2 * invZ;
        if (h.kind === 'corner') {
          const rDot = 7 * invZ;
          ctx.beginPath(); ctx.arc(h.x, h.y, rDot, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else {
          const isHoriz = h.id === 'n' || h.id === 's';
          const pw = (isHoriz ? 18 : 6) * invZ;
          const ph = (isHoriz ? 6 : 18) * invZ;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(h.x - pw / 2, h.y - ph / 2, pw, ph, 3 * invZ);
          else ctx.rect(h.x - pw / 2, h.y - ph / 2, pw, ph);
          ctx.fill(); ctx.stroke();
        }
      });
      ctx.restore();
    }

    function drawSelectionOverlay(ctx, el) {
      if (!el || !el.visible) return;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
      const hw = el.w / 2, hh = el.h / 2;
      const invZ = 1 / Math.max(0.2, state.zoom);

      ctx.strokeStyle = el.locked ? '#F59E0B' : '#7D2AE8';
      ctx.lineWidth = 2 * invZ;
      ctx.setLineDash(el.locked ? [6 * invZ, 4 * invZ] : []);
      ctx.strokeRect(-hw, -hh, el.w, el.h);
      ctx.setLineDash([]);

      if (!el.locked) {
        const hs = 6 * invZ;
        [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].forEach(([cx, cy]) => {
          ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#7D2AE8'; ctx.lineWidth = 2 * invZ;
          ctx.beginPath(); ctx.arc(cx, cy, hs, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        const rotY = -hh - 28 * invZ;
        ctx.beginPath(); ctx.moveTo(0, -hh); ctx.lineTo(0, rotY); ctx.stroke();
        ctx.fillStyle = '#7D2AE8'; ctx.beginPath(); ctx.arc(0, rotY, hs * 1.1, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function renderCanvas(targetCtx = null, opts = {}) {
      const isExport = !!targetCtx;
      const canvas = document.getElementById('editorCanvas');
      if (!canvas) return;
      const ctx = targetCtx || canvas.getContext('2d');

      if (!isExport) {
        canvas.width = state.width;
        canvas.height = state.height;
        canvas.style.width = `${Math.round(state.width * state.zoom)}px`;
        canvas.style.height = `${Math.round(state.height * state.zoom)}px`;
      }

      drawBackground(ctx, state.background, state.width, state.height, !!opts.transparent);

      if (!isExport && state.showGrid) {
        ctx.save();
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.22)';
        ctx.lineWidth = 1 / Math.max(0.2, state.zoom);
        const step = Math.max(32, Math.round(state.width / 12));
        for (let x = step; x < state.width; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, state.height); ctx.stroke(); }
        for (let y = step; y < state.height; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(state.width, y); ctx.stroke(); }
        ctx.restore();
      }

      state.elements.forEach(el => drawElement(ctx, el, isExport));

      if (!isExport) {
        if (interact.snapX || interact.snapY) {
          ctx.save();
          ctx.strokeStyle = '#EC4899';
          ctx.lineWidth = 1.5 / Math.max(0.2, state.zoom);
          ctx.setLineDash([5, 5]);
          if (interact.snapX) { ctx.beginPath(); ctx.moveTo(state.width / 2, 0); ctx.lineTo(state.width / 2, state.height); ctx.stroke(); }
          if (interact.snapY) { ctx.beginPath(); ctx.moveTo(0, state.height / 2); ctx.lineTo(state.width, state.height / 2); ctx.stroke(); }
          ctx.restore();
        }
        const sel = getSelectedElement();
        if (sel) {
          if (cropState.active && cropState.id === sel.id) drawCropOverlay(ctx, sel);
          else drawSelectionOverlay(ctx, sel);
        }
      }
    }

    function renderDesignToDataUrl(design, size = 200) {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      const ctx = c.getContext('2d');
      ctx.scale(size / design.width, size / design.height);
      drawBackground(ctx, design.background, design.width, design.height, false);
      design.elements.forEach(el => drawElement(ctx, el));
      return c.toDataURL('image/png');
    }

    // =========================================================
    // 11. TEXT EDITOR FOCUS & POINTER EVENTS
    // =========================================================
    function openInlineTextEditor(el) {
      if (!el || el.type !== 'text' || el.locked) return;
      if (!showTextCurve) {
        showTextCurve = true;
        renderInspector();
      }
      if (window.innerWidth <= 900) toggleMobileInspector(true);
      const ta = document.getElementById('inspectorTextArea');
      if (!ta) return;
      ta.focus({ preventScroll: true });
      try { ta.setSelectionRange(0, ta.value.length); } catch {}
    }

    function getCanvasPoint(e) {
      const rect = document.getElementById('editorCanvas').getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * state.width,
        y: ((e.clientY - rect.top) / rect.height) * state.height
      };
    }

    function toLocalCoords(el, px, py) {
      const dx = px - el.x, dy = py - el.y, rad = -(el.rotation || 0) * Math.PI / 180;
      return { x: dx * Math.cos(rad) - dy * Math.sin(rad), y: dx * Math.sin(rad) + dy * Math.cos(rad) };
    }

    function hitTestElement(pt) {
      for (let i = state.elements.length - 1; i >= 0; i--) {
        const el = state.elements[i];
        if (!el.visible) continue;
        const local = toLocalCoords(el, pt.x, pt.y);
        if (Math.abs(local.x) <= el.w / 2 && Math.abs(local.y) <= el.h / 2) return el;
      }
      return null;
    }

    function setupCanvasEvents() {
      const canvas = document.getElementById('editorCanvas');

      canvas.addEventListener('dblclick', e => {
        const hit = hitTestElement(getCanvasPoint(e));
        if (hit && hit.type === 'text' && !hit.locked) {
          state.selectedId = hit.id;
          renderCanvas(); renderInspector();
          openInlineTextEditor(hit);
        }
      });

      canvas.addEventListener('pointerdown', e => {
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        const pt = getCanvasPoint(e);
        interact.downX = e.clientX;
        interact.downY = e.clientY;
        const sel = getSelectedElement();
        const hitR = 18 / Math.max(0.2, state.zoom);

        if (sel && sel.visible && !sel.locked) {
          const local = toLocalCoords(sel, pt.x, pt.y);
          if (cropState.active && cropState.id === sel.id) {
            const cropHitR = 20 / Math.max(0.2, state.zoom);
            for (const h of getCropHandles()) {
              if (Math.hypot(local.x - h.x, local.y - h.y) <= cropHitR) {
                interact.mode = 'crop-handle'; interact.handle = h.id;
                interact.startLocal = local;
                interact.origRect = { l: cropState.l, t: cropState.t, r: cropState.r, b: cropState.b };
                return;
              }
            }
            if (local.x >= cropState.l && local.x <= cropState.r && local.y >= cropState.t && local.y <= cropState.b) {
              interact.mode = 'crop-pan';
              interact.startLocal = local;
              interact.origRect = { l: cropState.l, t: cropState.t, r: cropState.r, b: cropState.b };
              return;
            }
            cropState.active = false;
          } else {
            const hw = sel.w / 2, hh = sel.h / 2;
            const rotY = -hh - 28 / Math.max(0.2, state.zoom);
            if (Math.hypot(local.x, local.y - rotY) <= hitR) {
              interact.mode = 'rotate'; interact.origEl = JSON.parse(JSON.stringify(sel)); return;
            }
            for (const c of [{ id: 'nw', x: -hw, y: -hh }, { id: 'ne', x: hw, y: -hh }, { id: 'se', x: hw, y: hh }, { id: 'sw', x: -hw, y: hh }]) {
              if (Math.hypot(local.x - c.x, local.y - c.y) <= hitR) {
                interact.mode = 'resize'; interact.handle = c.id; interact.startX = pt.x; interact.startY = pt.y;
                interact.origEl = JSON.parse(JSON.stringify(sel)); return;
              }
            }
          }
        }

        const hit = hitTestElement(pt);
        state.selectedId = hit ? hit.id : null;
        if (!hit || hit.type !== 'frame') framesInspectorActive = false;
        textTemplatesInspectorActive = false;
        if (hit && !hit.locked) {
          interact.mode = 'move'; interact.startX = pt.x; interact.startY = pt.y;
          interact.origEl = JSON.parse(JSON.stringify(hit));
        } else {
          interact.mode = null;
        }
        renderCanvas(); renderInspector();
      });

      canvas.addEventListener('pointermove', e => {
        if (!interact.mode) return;
        const el = getSelectedElement();
        if (!el || el.locked) return;
        const pt = getCanvasPoint(e);

        if (interact.mode === 'crop-pan' && cropState.active) {
          const local = toLocalCoords(el, pt.x, pt.y);
          const o = interact.origRect;
          const cw = o.r - o.l, ch = o.b - o.t;
          let nl = Math.max(cropState.fullL, Math.min(cropState.fullR - cw, o.l + (local.x - interact.startLocal.x)));
          let nt = Math.max(cropState.fullT, Math.min(cropState.fullB - ch, o.t + (local.y - interact.startLocal.y)));
          cropState.l = nl; cropState.t = nt; cropState.r = nl + cw; cropState.b = nt + ch;
          updateCropSizeLabel();
          renderCanvas();
          return;
        }
        if (interact.mode === 'crop-handle' && cropState.active) {
          const local = toLocalCoords(el, pt.x, pt.y);
          const o = interact.origRect;
          const h = interact.handle;
          const { fullL, fullT, fullR, fullB, ratio } = cropState;
          const minSz = Math.min(28, (fullR - fullL) * 0.2, (fullB - fullT) * 0.2);
          let nl = o.l, nt = o.t, nr = o.r, nb = o.b;

          if (h.includes('w')) nl = Math.max(fullL, Math.min(nr - minSz, local.x));
          if (h.includes('e')) nr = Math.min(fullR, Math.max(nl + minSz, local.x));
          if (h.includes('n')) nt = Math.max(fullT, Math.min(nb - minSz, local.y));
          if (h.includes('s')) nb = Math.min(fullB, Math.max(nt + minSz, local.y));

          if (ratio) {
            let cw = nr - nl, ch = nb - nt;
            if (h === 'n' || h === 's') {
              cw = ch * ratio;
              const cx = (nl + nr) / 2;
              nl = cx - cw / 2; nr = cx + cw / 2;
              if (nl < fullL) { nl = fullL; nr = nl + cw; }
              if (nr > fullR) { nr = fullR; nl = nr - cw; }
              if (nl < fullL) { nl = fullL; nr = fullR; cw = nr - nl; ch = cw / ratio; if (h === 'n') nt = nb - ch; else nb = nt + ch; }
            } else if (h === 'e' || h === 'w') {
              ch = cw / ratio;
              const cy = (nt + nb) / 2;
              nt = cy - ch / 2; nb = cy + ch / 2;
              if (nt < fullT) { nt = fullT; nb = nt + ch; }
              if (nb > fullB) { nb = fullB; nt = nb - ch; }
              if (nt < fullT) { nt = fullT; nb = fullB; ch = nb - nt; cw = ch * ratio; if (h === 'w') nl = nr - cw; else nr = nl + cw; }
            } else {
              if (cw / ch > ratio) cw = ch * ratio; else ch = cw / ratio;
              if (h.includes('w')) nl = nr - cw; else nr = nl + cw;
              if (h.includes('n')) nt = nb - ch; else nb = nt + ch;
              if (nl < fullL) { const d = fullL - nl; nl = fullL; cw = nr - nl; ch = cw / ratio; if (h.includes('n')) nt = nb - ch; else nb = nt + ch; }
              if (nr > fullR) { nr = fullR; cw = nr - nl; ch = cw / ratio; if (h.includes('n')) nt = nb - ch; else nb = nt + ch; }
              if (nt < fullT) { nt = fullT; ch = nb - nt; cw = ch * ratio; if (h.includes('w')) nl = nr - cw; else nr = nl + cw; }
              if (nb > fullB) { nb = fullB; ch = nb - nt; cw = ch * ratio; if (h.includes('w')) nl = nr - cw; else nr = nl + cw; }
            }
          }
          cropState.l = nl; cropState.t = nt; cropState.r = nr; cropState.b = nb;
          updateCropSizeLabel();
          renderCanvas();
          return;
        }

        if (interact.mode === 'move') {
          let nx = interact.origEl.x + (pt.x - interact.startX);
          let ny = interact.origEl.y + (pt.y - interact.startY);
          const snapThresh = 8 / Math.max(0.2, state.zoom);
          interact.snapX = Math.abs(nx - state.width / 2) <= snapThresh;
          interact.snapY = Math.abs(ny - state.height / 2) <= snapThresh;
          if (interact.snapX) nx = state.width / 2;
          if (interact.snapY) ny = state.height / 2;
          el.x = nx; el.y = ny;
        } else if (interact.mode === 'resize') {
          const local = toLocalCoords(interact.origEl, pt.x, pt.y);
          if (el.type === 'text') {
            const orig = interact.origEl;
            const origDiag = Math.max(12, Math.hypot(orig.w / 2, orig.h / 2));
            const curDiag = Math.max(12, Math.hypot(local.x, local.y));
            const origFs = orig.fontSize || 48;
            const nextFs = Math.max(12, Math.min(360, Math.round(origFs * (curDiag / origDiag))));
            const scale = nextFs / origFs;
            el.fontSize = nextFs;
            el.w = Math.max(24, Math.round(orig.w * scale));
            el.h = Math.max(20, Math.round(orig.h * scale));
            if (orig.curved && orig.curveRadius) {
              el.curveRadius = Math.max(40, Math.round(orig.curveRadius * scale));
            }
            const lbl = document.getElementById('val_fontSize');
            const sld = document.getElementById('slider_fontSize');
            if (lbl) lbl.textContent = `${nextFs}px`;
            if (sld) {
              if (+sld.max < nextFs) sld.max = nextFs;
              sld.value = nextFs;
            }
          } else {
            el.w = Math.max(20, Math.abs(local.x) * 2);
            el.h = Math.max(20, Math.abs(local.y) * 2);
          }
        } else if (interact.mode === 'rotate') {
          el.rotation = Math.round(Math.atan2(pt.y - el.y, pt.x - el.x) * (180 / Math.PI) + 90);
        }
        renderCanvas();
      });

      const endPointer = e => {
        const wasMode = interact.mode;
        if (interact.mode) {
          interact.mode = null; interact.snapX = false; interact.snapY = false;
          if (wasMode !== 'crop-pan' && wasMode !== 'crop-handle') {
            commitHistory(); renderCanvas(); renderInspector();
          }
        }
        if (e && e.type === 'pointerup') {
          const dragDist = Math.hypot(e.clientX - interact.downX, e.clientY - interact.downY);
          const sel = getSelectedElement();
          if (dragDist <= 10 && sel && sel.type === 'text' && !sel.locked && (wasMode === 'move' || !wasMode)) {
            const now = Date.now();
            const tapDist = Math.hypot(e.clientX - interact.lastTapX, e.clientY - interact.lastTapY);
            if (interact.lastTapId === sel.id && (now - interact.lastTapTime) <= 380 && tapDist <= 32) {
              interact.lastTapTime = 0; interact.lastTapId = null;
              openInlineTextEditor(sel);
              return;
            }
            interact.lastTapTime = now; interact.lastTapId = sel.id;
            interact.lastTapX = e.clientX; interact.lastTapY = e.clientY;
          }
        }
      };

      canvas.addEventListener('pointerup', endPointer);
      canvas.addEventListener('pointercancel', endPointer);
    }

    function setupKeyboardShortcuts() {
      window.addEventListener('keydown', e => {
        if (document.getElementById('editorView').classList.contains('hidden')) return;
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
        else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
        else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateSelected(); }
        else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteSelected(); }
        else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
          const el = getSelectedElement();
          if (!el || el.locked) return;
          e.preventDefault();
          const step = e.shiftKey ? 10 : 2;
          if (e.key === 'ArrowUp') el.y -= step;
          if (e.key === 'ArrowDown') el.y += step;
          if (e.key === 'ArrowLeft') el.x -= step;
          if (e.key === 'ArrowRight') el.x += step;
          renderCanvas();
        }
      });
    }

    // =========================================================
    // 12. LEFT DRAWER & RIGHT INSPECTOR
    // =========================================================
    function selectLeftTab(tab) {
      if (tab !== 'text') {
        showTextCurve = false;
        framesInspectorActive = false;
        textTemplatesInspectorActive = false;
      }
      state.activeLeftTab = tab;
      if (window.innerWidth <= 900) {
        document.getElementById('rightInspector')?.classList.remove('open');
      }
      document.getElementById('leftDrawer').classList.remove('hidden');
      document.querySelectorAll('.rail-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      renderLeftDrawer();
      renderInspector();
    }

    function closeLeftDrawer() { document.getElementById('leftDrawer').classList.add('hidden'); }

    function renderLeftDrawer() {
      const titleEl = document.getElementById('leftDrawerTitle');
      const content = document.getElementById('leftDrawerContent');
      const tab = state.activeLeftTab;

      if (tab === 'elements') {
        titleEl.textContent = 'Shapes & Icons';
        content.innerHTML = `
          <div>
            <p class="insp-label">Shapes</p>
            <div class="insp-grid-3">
              ${SHAPES.map(s => `<button type="button" onclick="addShapeElement('${s.id}')" class="insp-btn">${s.label}</button>`).join('')}
            </div>
          </div>
          <div>
            <p class="insp-label">Vector Icons</p>
            <div class="el-grid-4">
              ${VECTOR_ICONS.map(ic => `
                <button type="button" onclick="addIconElement('${ic.id}')" title="${ic.name}" class="el-tile">
                  <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="${ic.path}"/></svg>
                </button>`).join('')}
            </div>
          </div>`;
      } else if (tab === 'text') {
        titleEl.textContent = 'Typography';
        content.innerHTML = `
          <button type="button" onclick="addTextElement('heading')" class="insp-btn" style="padding:14px;text-align:left;font-size:16px;">Add Heading</button>
          <button type="button" onclick="addTextElement('subheading')" class="insp-btn" style="padding:12px;text-align:left;font-size:13px;">Add Subheading</button>
          <button type="button" onclick="addTextElement('curved')" class="insp-btn active" style="padding:12px;text-align:left;font-size:13px;">Add Curved Badge Text</button>
          <button type="button" onclick="openFramesInspector()" class="insp-btn ${framesInspectorActive ? 'active' : ''}" style="padding:12px;text-align:left;font-size:13px;">🖼️ Frame</button>
          <button type="button" onclick="openTextTemplatesInspector()" class="insp-btn ${textTemplatesInspectorActive ? 'active' : ''}" style="padding:12px;text-align:left;font-size:13px;">✨ Text Template</button>`;
      } else if (tab === 'uploads') {
        titleEl.textContent = 'Photos';
        content.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" onclick="document.getElementById('globalFileInput').click()" class="btn-primary" style="width:100%;">📤 Upload Photo</button>
            <button type="button" onclick="startImageCrop()" class="btn-secondary" style="width:100%;">✂️ Crop</button>
          </div>`;
      } else if (tab === 'background') {
        titleEl.textContent = 'Background';
        const bgType = state.background.type;
        const c1 = state.background.color || '#7D2AE8';
        const c2 = state.background.color2 || '#25C2FA';
        const ang = state.background.angle ?? 135;
        const gradMode = bgType === 'radial' ? 'radial' : 'linear';
        content.innerHTML = `
          <button type="button" onclick="setBackground({ type: 'transparent' })" class="insp-btn ${bgType === 'transparent' ? 'active' : ''}" style="display:flex;align-items:center;gap:8px;padding:10px;">
            <span class="checkerboard" style="width:20px;height:20px;border-radius:5px;border:1px solid var(--border);"></span> Transparent
          </button>
          <div>
            <p class="insp-label">Solid Color</p>
            <div class="row-between" style="margin-bottom:8px;">
              <input type="color" class="color-input" value="${c1}" oninput="setBackground({ type: 'solid', color: this.value }, false, false); const el=document.getElementById('bgSolidHex'); if(el) el.textContent=this.value;" onchange="commitHistory(); renderLeftDrawer();" />
              <span id="bgSolidHex" style="font-family:monospace;font-size:12px;color:var(--text-muted);">${c1}</span>
            </div>
            <div class="swatch-grid">
              ${['#FFFFFF','#F8FAFC','#0F172A','#7D2AE8','#25C2FA','#EC4899','#10B981','#F59E0B','#EF4444','#3A5BFF','#FEF3C7','#E0E7FF'].map(c => `
                <button type="button" onclick="setBackground({ type: 'solid', color: '${c}' })" class="swatch-btn" style="background:${c};"></button>`).join('')}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <p class="insp-label" style="margin:0;">Custom Gradient</p>
            <div id="bgGradPreview" style="height:34px;border-radius:10px;border:1px solid var(--border);background:${gradMode === 'radial' ? `radial-gradient(circle,${c1},${c2})` : `linear-gradient(${ang}deg,${c1},${c2})`};"></div>
            <div class="insp-grid-2">
              <button type="button" onclick="setBackground({ type: 'linear', color: '${c1}', color2: '${c2}', angle: ${ang} })" class="insp-btn ${bgType === 'linear' ? 'active' : ''}">Linear</button>
              <button type="button" onclick="setBackground({ type: 'radial', color: '${c1}', color2: '${c2}' })" class="insp-btn ${bgType === 'radial' ? 'active' : ''}">Radial</button>
            </div>
            <div class="row-between">
              <span>Color 1</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span id="bgGradHex1" style="font-family:monospace;font-size:11px;color:var(--text-muted);">${c1}</span>
                <input type="color" class="color-input" value="${c1}" oninput="setBackground({ type: '${gradMode}', color: this.value, color2: state.background.color2 || '${c2}' }, false, false); updateBgGradientPreview();" onchange="commitHistory()" />
              </div>
            </div>
            <div class="row-between">
              <span>Color 2</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span id="bgGradHex2" style="font-family:monospace;font-size:11px;color:var(--text-muted);">${c2}</span>
                <input type="color" class="color-input" value="${c2}" oninput="setBackground({ type: '${gradMode}', color: state.background.color || '${c1}', color2: this.value }, false, false); updateBgGradientPreview();" onchange="commitHistory()" />
              </div>
            </div>
            ${gradMode === 'linear' ? `
              <div class="slider-row">
                <div class="slider-head"><span>Angle</span><span id="bgGradAngleVal">${ang}°</span></div>
                <input type="range" min="0" max="360" value="${ang}" oninput="setBackground({ type: 'linear', angle: +this.value }, false, false); updateBgGradientPreview();" onchange="commitHistory()" />
              </div>` : ''}
            <button type="button" onclick="swapBackgroundGradient()" class="btn-secondary" style="width:100%;">⇄ Swap Gradient Colors</button>
          </div>
          <div>
            <p class="insp-label">Gradient Presets</p>
            <div class="insp-grid-2">
              ${BG_GRADIENTS.map(g => `
                <button type="button" onclick="setBackground({ type: '${g.type}', color: '${g.c1}', color2: '${g.c2}', angle: 135 })" style="height:40px;border-radius:10px;border:1px solid var(--border);background:linear-gradient(135deg,${g.c1},${g.c2});" title="${g.name}"></button>`).join('')}
            </div>
          </div>`;
      } else if (tab === 'layers') {
        titleEl.textContent = 'Layers';
        if (!state.elements.length) {
          content.innerHTML = `<p style="font-size:12px;color:var(--text-muted);text-align:center;padding:24px 0;">No layers yet.</p>`;
          return;
        }
        const allLocked = state.elements.every(el => el.locked);
        const anyLocked = state.elements.some(el => el.locked);
        content.innerHTML = `
          <div class="insp-grid-2">
            <button type="button" onclick="setAllLayersLock(true)" class="insp-btn ${allLocked ? 'active' : ''}" ${allLocked ? 'disabled' : ''}>🔒 Lock All</button>
            <button type="button" onclick="setAllLayersLock(false)" class="insp-btn" ${!anyLocked ? 'disabled' : ''}>🔓 Unlock All</button>
          </div>
          ${[...state.elements].reverse().map(el => `
            <div class="layer-item ${state.selectedId === el.id ? 'active' : ''} ${el.locked ? 'locked' : ''}" onclick="state.selectedId='${el.id}'; renderCanvas(); renderInspector(); renderLeftDrawer();">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${el.type === 'text' ? el.text : el.type === 'icon' ? 'Icon: ' + el.iconId : el.type === 'image' ? 'Photo' : el.type === 'frame' ? 'Frame: ' + (el.frameLabel || el.frameStyle) : 'Shape: ' + el.shape}</span>
              <div style="display:flex;gap:2px;">
                <button type="button" onclick="event.stopPropagation(); moveLayer('${el.id}', 1)" title="Move Up" class="icon-btn" style="width:24px;height:24px;">↑</button>
                <button type="button" onclick="event.stopPropagation(); moveLayer('${el.id}', -1)" title="Move Down" class="icon-btn" style="width:24px;height:24px;">↓</button>
                <button type="button" onclick="event.stopPropagation(); toggleLock('${el.id}')" title="${el.locked ? 'Unlock Layer' : 'Lock Layer'}" class="icon-btn ${el.locked ? 'active' : ''}" style="width:24px;height:24px;">${el.locked ? '🔒' : '🔓'}</button>
                <button type="button" onclick="event.stopPropagation(); toggleVisibility('${el.id}')" title="${el.visible ? 'Hide Layer' : 'Show Layer'}" class="icon-btn" style="width:24px;height:24px;">${el.visible ? '👁' : '🚫'}</button>
              </div>
            </div>`).join('')}`;
      }
    }

    function applyTypographyTemplate(idx) {
      const tpl = TYPOGRAPHY_TEMPLATES[idx];
      if (!tpl) return;
      cropState.active = false;
      Object.assign(state.background, tpl.bg);
      const base = Math.min(state.width, state.height);
      state.elements = tpl.elements.map(spec => {
        const lineCount = (spec.text.match(/\n/g) || []).length + 1;
        const fs = Math.round(base * (spec.fontSize || 0.11));
        return {
          id: genId(), type: 'text', text: spec.text,
          x: state.width / 2, y: state.height / 2 + Math.round(base * (spec.yOff || 0)),
          w: Math.round(state.width * 0.82), h: Math.round(fs * 1.25 * lineCount + 16),
          rotation: 0, fontFamily: spec.fontFamily || 'Montserrat',
          fontSize: fs, fontWeight: spec.fontWeight || '800', fontStyle: 'normal',
          letterSpacing: spec.letterSpacing || 0, curved: false, curveRadius: Math.round(base * 0.32),
          fill: spec.fill || '#FFFFFF', stroke: spec.stroke || '#000000', strokeWidth: spec.strokeWidth || 0,
          textEffect: spec.textEffect || null, glowColor: spec.glowColor || null,
          opacity: 1, shadow: false, visible: true, locked: false
        };
      });
      state.selectedId = state.elements.length ? state.elements[0].id : null;
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      showTextCurve = state.elements.length > 0;
      commitHistory();
      renderCanvas();
      renderLeftDrawer();
      renderInspector();
      if (window.innerWidth <= 900) closeLeftDrawer();
      if (document.fonts && document.fonts.load) {
        tpl.elements.forEach(s => document.fonts.load(`${s.fontWeight || '700'} 48px "${s.fontFamily || 'Inter'}"`).then(() => renderCanvas()).catch(() => {}));
      }
      showToast(`Applied "${tpl.name}"`);
    }

    function setBackground(patch, save = true, refreshDrawer = true) {
      Object.assign(state.background, patch);
      if (save) commitHistory();
      renderCanvas();
      if (refreshDrawer && state.activeLeftTab === 'background') renderLeftDrawer();
    }

    function updateBgGradientPreview() {
      const c1 = state.background.color || '#7D2AE8';
      const c2 = state.background.color2 || '#25C2FA';
      const ang = state.background.angle ?? 135;
      const pv = document.getElementById('bgGradPreview');
      const h1 = document.getElementById('bgGradHex1');
      const h2 = document.getElementById('bgGradHex2');
      const av = document.getElementById('bgGradAngleVal');
      if (pv) pv.style.background = state.background.type === 'radial' ? `radial-gradient(circle,${c1},${c2})` : `linear-gradient(${ang}deg,${c1},${c2})`;
      if (h1) h1.textContent = c1;
      if (h2) h2.textContent = c2;
      if (av) av.textContent = `${ang}°`;
    }

    function swapBackgroundGradient() {
      const c1 = state.background.color || '#7D2AE8';
      const c2 = state.background.color2 || '#25C2FA';
      const nextType = state.background.type === 'radial' ? 'radial' : 'linear';
      setBackground({ type: nextType, color: c2, color2: c1 });
    }
    function toggleVisibility(id) { const el = state.elements.find(e => e.id === id); if (el) { el.visible = !el.visible; commitHistory(); renderCanvas(); renderLeftDrawer(); } }
    function toggleLock(id) {
      const el = state.elements.find(e => e.id === id);
      if (!el) return;
      el.locked = !el.locked;
      commitHistory(); renderCanvas(); renderInspector();
      if (state.activeLeftTab === 'layers') renderLeftDrawer();
    }
    function setAllLayersLock(locked) {
      let changed = false;
      state.elements.forEach(el => {
        if (Boolean(el.locked) !== locked) {
          el.locked = locked;
          changed = true;
        }
      });
      if (!changed) return;
      commitHistory(); renderCanvas(); renderInspector();
      if (state.activeLeftTab === 'layers') renderLeftDrawer();
      showToast(locked ? 'All layers locked' : 'All layers unlocked');
    }

    function toggleMobileInspector(force) {
      const panel = document.getElementById('rightInspector');
      const isOpen = panel.classList.contains('open');
      const next = force !== undefined ? force : !isOpen;
      if (next && !getSelectedElement()) {
        const topImg = [...state.elements].reverse().find(e => e.type === 'image' && e.visible);
        if (topImg) { state.selectedId = topImg.id; renderCanvas(); }
      }
      if (next && window.innerWidth <= 900) closeLeftDrawer();
      panel.classList.toggle('open', next);
      if (next) renderInspector();
    }

    function makeSlider(label, val, min, max, unit, key) {
      return `
        <div class="slider-row">
          <div class="slider-head"><span>${label}</span><span id="val_${key}">${val}${unit}</span></div>
          <input id="slider_${key}" type="range" min="${min}" max="${max}" value="${val}" oninput="updatePhotoFilter('${key}', +this.value, '${unit}')" onchange="commitHistory()" />
        </div>`;
    }

    function renderInspector() {
      const panel = document.getElementById('rightInspector');
      const titleEl = document.getElementById('inspectorTitle');
      const content = document.getElementById('inspectorContent');
      const quickBar = document.getElementById('selectionQuickBar');
      const qText = document.getElementById('quickEditTextBtn');
      const qPhoto = document.getElementById('quickEditPhotoBtn');
      const qLock = document.getElementById('quickLockBtn');
      const el = getSelectedElement();

      if (quickBar) {
        quickBar.classList.toggle('hidden', !el);
        if (el) {
          qText.classList.toggle('hidden', el.type !== 'text' || el.locked);
          qPhoto.classList.toggle('hidden', el.type !== 'image');
          qLock.textContent = el.locked ? '🔒 Unlock' : '🔓 Lock';
        }
      }

      if (!el || (el.type !== 'text' && el.type !== 'shape' && el.type !== 'icon') || (canvasColorElId && el.id !== canvasColorElId)) {
        if (!el || el.type !== 'text') showTextCurve = false;
        closeCanvasColorWindow(false);
      } else if (el.type !== 'text') {
        showTextCurve = false;
      }
      const hideTextCurve = Boolean(!framesInspectorActive && !textTemplatesInspectorActive && el && el.type === 'text' && !showTextCurve);
      if (panel) panel.classList.toggle('hidden', hideTextCurve);
      if (hideTextCurve) { closeCanvasColorWindow(false); return; }

      if (textTemplatesInspectorActive) {
        titleEl.textContent = 'Text Templates';
        content.innerHTML = `
          <div>
            <div class="row-between" style="margin-bottom:8px;">
              <span class="insp-label" style="margin:0;">Templates</span>
              <span style="font-size:11px;font-weight:700;color:var(--text-muted);">${TYPOGRAPHY_TEMPLATES.length}</span>
            </div>
            <div class="typo-tpl-grid">
              ${TYPOGRAPHY_TEMPLATES.map((t, i) => `
                <button type="button" onclick="applyTypographyTemplate(${i})" class="typo-tpl-card" style="${t.cardStyle}" title="${t.name}">
                  ${t.cardHtml}
                </button>`).join('')}
            </div>
          </div>`;
        return;
      }

      if (framesInspectorActive || (el && el.type === 'frame')) {
        titleEl.textContent = 'Frames';
        const isFrameSelected = el && el.type === 'frame';
        content.innerHTML = `
          <div>
            <p class="insp-label">Frame Templates (${FRAME_TEMPLATES.length})</p>
            <div class="insp-grid-3">
              ${FRAME_TEMPLATES.map((f, i) => `
                <button type="button" onclick="selectOrAddFrame(${i})" class="frame-tpl-btn ${isFrameSelected && el.frameStyle === f.id ? 'active' : ''}">
                  <span class="frame-preview-box" style="${f.preview}"></span>
                  <span>${f.label}</span>
                </button>`).join('')}
            </div>
          </div>
          ${isFrameSelected ? `
            <div style="display:flex;flex-direction:column;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
              <div class="row-between"><span>Frame Color</span><input type="color" class="color-input" value="${el.stroke || '#0F172A'}" oninput="updateSelected({ stroke: this.value }, false)" onchange="commitHistory()" /></div>
              <div class="row-between"><span>Accent / Glow Color</span><input type="color" class="color-input" value="${el.gradColor2 || '#25C2FA'}" oninput="updateSelected({ gradColor2: this.value }, false)" onchange="commitHistory()" /></div>
              <div class="slider-row"><div class="slider-head"><span>Thickness</span><span>${el.strokeWidth || 12}px</span></div><input type="range" min="2" max="48" value="${el.strokeWidth || 12}" oninput="updateSelected({ strokeWidth: +this.value }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'px';" onchange="commitHistory()" /></div>
              <div class="slider-row"><div class="slider-head"><span>Corner Radius</span><span>${el.cornerRadius || 0}px</span></div><input type="range" min="0" max="100" value="${el.cornerRadius || 0}" oninput="updateSelected({ cornerRadius: +this.value }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'px';" onchange="commitHistory()" /></div>
              <div class="slider-row"><div class="slider-head"><span>Opacity</span><span>${Math.round((el.opacity ?? 1) * 100)}%</span></div><input type="range" min="10" max="100" value="${Math.round((el.opacity ?? 1) * 100)}" oninput="updateSelected({ opacity: +this.value / 100 }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'%';" onchange="commitHistory()" /></div>
              <label class="row-between" style="cursor:pointer;"><span>Drop Shadow</span><input type="checkbox" ${el.shadow ? 'checked' : ''} onchange="updateSelected({ shadow: this.checked })" /></label>
              <button type="button" onclick="addFrameElement(0)" class="btn-secondary" style="width:100%;">+ Add Another Frame</button>
            </div>` : `
            <p style="margin:0;font-size:12px;color:var(--text-muted);text-align:center;">Click any frame template above to add it onto the canvas.</p>`}`;
        return;
      }

      if (!el) {
        titleEl.textContent = 'Sanva Inspector';
        content.innerHTML = `
          <div style="text-align:center;padding:18px 4px;display:flex;flex-direction:column;gap:10px;">
            <p style="margin:0;font-size:12px;color:var(--text-muted);">Select a layer on the canvas to edit, or add a photo to use the Photo Editor:</p>
            <button type="button" onclick="document.getElementById('globalFileInput').click()" class="btn-primary">📤 Upload Photo</button>
            <button type="button" onclick="addImageElement(samplePhotos[0].dataUrl)" class="btn-secondary">🖼️ Add Sample Photo</button>
          </div>`;
        return;
      }

      if (el.type === 'image') {
        if (cropState.active && cropState.id === el.id) {
          titleEl.textContent = 'Crop';
          const cw = Math.round(cropState.r - cropState.l);
          const ch = Math.round(cropState.b - cropState.t);
          const ratios = [
            { label: 'Free', val: null },
            { label: '1:1', val: 1 },
            { label: '4:3', val: 4 / 3 },
            { label: '16:9', val: 16 / 9 },
            { label: '3:4', val: 3 / 4 }
          ];
          content.innerHTML = `
            <div class="row-between">
              <span style="font-size:12px;color:var(--text-muted);">Drag the 4 corners or 4 edge midpoints on the image.</span>
            </div>
            <div class="row-between">
              <span>Crop Size</span>
              <span id="cropSizeLabel" style="font-family:monospace;font-size:12px;">${cw} × ${ch} px</span>
            </div>
            <div>
              <p class="insp-label">Aspect Ratio</p>
              <div class="insp-grid-3">
                ${ratios.map(r => `
                  <button type="button" onclick="setCropRatio(${r.val === null ? 'null' : r.val})" class="insp-btn ${cropState.ratio === r.val ? 'active' : ''}">${r.label}</button>`).join('')}
              </div>
            </div>
            <button type="button" onclick="applyCrop()" class="btn-primary" style="width:100%;">✓ Apply Crop</button>
            <div class="insp-grid-2">
              <button type="button" onclick="resetImageCrop()" class="btn-secondary">↺ Reset</button>
              <button type="button" onclick="cancelCrop()" class="btn-secondary">✕ Cancel</button>
            </div>`;
          return;
        }
        titleEl.textContent = 'Photo Editor';
        const f = el.filters || { brightness: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 };
        const activeMask = el.mask || 'none';
        const activePreset = el.preset || 'Original';
        content.innerHTML = `
          <div>
            <p class="insp-label">Shape Mask</p>
            <div class="insp-grid-3">
              ${['none', 'circle', 'squircle', 'hexagon', 'star', 'diamond'].map(m => `
                <button type="button" onclick="setPhotoMask('${m}')" class="insp-btn ${activeMask === m ? 'active' : ''}" style="text-transform:capitalize;">${m}</button>`).join('')}
            </div>
          </div>
          <div>
            <p class="insp-label">Filter Presets</p>
            <div class="insp-grid-3">
              ${FILTER_PRESETS.map((p, i) => `
                <button type="button" data-preset-btn="${p.name}" onclick="applyFilterPreset(${i})" class="insp-btn ${activePreset === p.name ? 'active' : ''}">${p.name}</button>`).join('')}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <p class="insp-label" style="margin:0;">Adjustments</p>
            ${makeSlider('Brightness', f.brightness ?? 100, 0, 200, '%', 'brightness')}
            ${makeSlider('Contrast', f.contrast ?? 100, 0, 200, '%', 'contrast')}
            ${makeSlider('Saturation', f.saturate ?? 100, 0, 200, '%', 'saturate')}
            ${makeSlider('Hue Rotate', f.hue ?? 0, -180, 180, '°', 'hue')}
            ${makeSlider('Blur', f.blur ?? 0, 0, 20, 'px', 'blur')}
            ${makeSlider('Sepia', f.sepia ?? 0, 0, 100, '%', 'sepia')}
            ${makeSlider('Grayscale', f.grayscale ?? 0, 0, 100, '%', 'grayscale')}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="insp-grid-2" style="gap:6px;">
              <button type="button" onclick="startImageCrop()" class="insp-btn">✂️ Crop</button>
              <button type="button" onclick="updateSelected({ rotation: ((getSelectedElement().rotation || 0) + 90) % 360 })" class="insp-btn">Rot 90°</button>
            </div>
            <div class="insp-grid-2">
              <button type="button" onclick="updateSelected({ flipX: !getSelectedElement().flipX }); renderInspector();" class="insp-btn ${el.flipX ? 'active' : ''}">Flip H</button>
              <button type="button" onclick="updateSelected({ flipY: !getSelectedElement().flipY }); renderInspector();" class="insp-btn ${el.flipY ? 'active' : ''}">Flip V</button>
            </div>
            <div class="slider-row">
              <div class="row-between">
                <span>Border Ring</span>
                <div style="display:flex;align-items:center;gap:6px;">
                  <input type="color" class="color-input" style="width:24px;height:24px;" value="${el.borderColor || '#ffffff'}" oninput="updateSelected({ borderColor: this.value }, false)" onchange="commitHistory()" />
                  <span id="val_borderWidth">${el.borderWidth || 0}px</span>
                </div>
              </div>
              <input type="range" min="0" max="30" value="${el.borderWidth || 0}" oninput="updateSelected({ borderWidth: +this.value }, false); document.getElementById('val_borderWidth').textContent = this.value + 'px';" onchange="commitHistory()" />
            </div>
            <div class="slider-row">
              <div class="slider-head"><span>Opacity</span><span id="val_opacity">${Math.round((el.opacity ?? 1) * 100)}%</span></div>
              <input type="range" min="0" max="100" value="${Math.round((el.opacity ?? 1) * 100)}" oninput="updateSelected({ opacity: +this.value / 100 }, false); document.getElementById('val_opacity').textContent = this.value + '%';" onchange="commitHistory()" />
            </div>
            <button type="button" onclick="resetPhotoAdjustments()" class="btn-danger" style="width:100%;">↺ Reset Adjustments</button>
          </div>`;
      } else if (el.type === 'shape' || el.type === 'icon') {
        titleEl.textContent = el.type === 'icon' ? 'Icon Style' : 'Shape Style';
        content.innerHTML = `
          <div class="row-between">
            <span>Fill Color</span>
            <button type="button" id="shapeFillBtn" onclick="openCanvasColorWindow('fill')" class="color-trigger-btn ${canvasColorTarget === 'fill' ? 'active' : ''}" style="background:${el.fill || '#7D2AE8'};" title="Pick Fill Color"></button>
          </div>
          <label class="row-between" style="cursor:pointer;"><span>Gradient Fill</span><input type="checkbox" ${el.useGradient ? 'checked' : ''} onchange="updateSelected({ useGradient: this.checked }); if (!this.checked && canvasColorTarget === 'gradColor2') closeCanvasColorWindow(false); renderInspector(); renderCanvasColorWindow();" /></label>
          ${el.useGradient ? `
          <div class="row-between">
            <span>Second Color</span>
            <button type="button" id="shapeGrad2Btn" onclick="openCanvasColorWindow('gradColor2')" class="color-trigger-btn ${canvasColorTarget === 'gradColor2' ? 'active' : ''}" style="background:${el.gradColor2 || '#25C2FA'};" title="Pick Second Color"></button>
          </div>` : ''}
          ${el.type === 'shape' && el.shape === 'rounded' ? `<div class="slider-row"><div class="slider-head"><span>Corner Radius</span><span>${el.cornerRadius ?? 24}px</span></div><input type="range" min="0" max="120" value="${el.cornerRadius ?? 24}" oninput="updateSelected({ cornerRadius: +this.value }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'px';" onchange="commitHistory()" /></div>` : ''}
          <div class="row-between">
            <span>Stroke</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="shapeStrokeBtn" onclick="openCanvasColorWindow('stroke')" class="color-trigger-btn ${canvasColorTarget === 'stroke' ? 'active' : ''}" style="width:26px;height:26px;background:${el.stroke || '#0F172A'};" title="Pick Stroke Color"></button>
              <input id="slider_shapeStrokeWidth" type="range" min="0" max="24" value="${el.strokeWidth || 0}" style="width:88px;" oninput="updateSelected({ strokeWidth: +this.value }, false)" onchange="commitHistory()" />
            </div>
          </div>
          <div class="slider-row"><div class="slider-head"><span>Opacity</span><span>${Math.round((el.opacity ?? 1) * 100)}%</span></div><input type="range" min="10" max="100" value="${Math.round((el.opacity ?? 1) * 100)}" oninput="updateSelected({ opacity: +this.value / 100 }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'%';" onchange="commitHistory()" /></div>
          <label class="row-between" style="cursor:pointer;"><span>Drop Shadow</span><input type="checkbox" ${el.shadow ? 'checked' : ''} onchange="updateSelected({ shadow: this.checked })" /></label>`;
      } else if (el.type === 'text') {
        titleEl.textContent = 'Text & Curve';
        content.innerHTML = `
          <button type="button" onclick="openInlineTextEditor(getSelectedElement())" class="btn-primary" style="width:100%;">✎ Edit Text</button>
          <textarea id="inspectorTextArea" rows="2" class="text-input" style="font-size:16px;" oninput="updateSelected({ text: this.value }, false)" onchange="commitHistory()">${el.text}</textarea>
          <select class="select-input" onchange="updateSelected({ fontFamily: this.value })">
            ${FONTS.map(f => `<option value="${f}" ${el.fontFamily === f ? 'selected' : ''}>${f}</option>`).join('')}
          </select>
          <div class="insp-grid-2">
            <button type="button" onclick="updateSelected({ fontWeight: getSelectedElement().fontWeight === '800' ? '400' : '800' }); renderInspector();" class="insp-btn ${el.fontWeight === '800' ? 'active' : ''}">Bold</button>
            <button type="button" onclick="updateSelected({ fontStyle: getSelectedElement().fontStyle === 'italic' ? 'normal' : 'italic' }); renderInspector();" class="insp-btn ${el.fontStyle === 'italic' ? 'active' : ''}" style="font-style:italic;">Italic</button>
          </div>
          <div class="slider-row"><div class="slider-head"><span>Font Size</span><span id="val_fontSize">${el.fontSize}px</span></div><input id="slider_fontSize" type="range" min="12" max="${Math.max(220, el.fontSize)}" value="${el.fontSize}" oninput="updateSelected({ fontSize: +this.value }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'px';" onchange="commitHistory()" /></div>
          <div class="slider-row"><div class="slider-head"><span>Letter Spacing</span><span>${el.letterSpacing || 0}px</span></div><input type="range" min="-4" max="20" value="${el.letterSpacing || 0}" oninput="updateSelected({ letterSpacing: +this.value }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'px';" onchange="commitHistory()" /></div>
          <label class="row-between" style="cursor:pointer;"><span>Curved Text</span><input type="checkbox" ${el.curved ? 'checked' : ''} onchange="updateSelected({ curved: this.checked }); renderInspector();" /></label>
          ${el.curved ? `<div class="slider-row"><div class="slider-head"><span>Curve Radius</span><span>${el.curveRadius || 150}px</span></div><input type="range" min="60" max="${Math.max(320, el.curveRadius || 150)}" value="${el.curveRadius || 150}" oninput="updateSelected({ curveRadius: +this.value }, false); this.previousElementSibling.lastElementChild.textContent = this.value+'px';" onchange="commitHistory()" /></div>` : ''}
          <div class="row-between">
            <span>Color</span>
            <button type="button" id="textFillBtn" onclick="openCanvasColorWindow('fill')" class="color-trigger-btn ${canvasColorTarget === 'fill' ? 'active' : ''}" style="background:${el.fill || '#0F172A'};" title="Pick Text Color"></button>
          </div>
          <div class="row-between">
            <span>Outline</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="textStrokeBtn" onclick="openCanvasColorWindow('stroke')" class="color-trigger-btn ${canvasColorTarget === 'stroke' ? 'active' : ''}" style="width:26px;height:26px;background:${el.stroke || '#000000'};" title="Pick Outline Color"></button>
              <input id="slider_textStrokeWidth" type="range" min="0" max="16" value="${el.strokeWidth || 0}" style="width:88px;" oninput="updateSelected({ strokeWidth: +this.value }, false)" onchange="commitHistory()" />
            </div>
          </div>
          <label class="row-between" style="cursor:pointer;"><span>Drop Shadow</span><input type="checkbox" ${el.shadow ? 'checked' : ''} onchange="updateSelected({ shadow: this.checked })" /></label>`;
      }
    }

    function setPhotoMask(mask) {
      const el = getSelectedElement();
      if (!el || el.type !== 'image') return;
      el.mask = mask;
      commitHistory(); renderCanvas(); renderInspector();
    }

    function updatePhotoFilter(key, val, unit) {
      const el = getSelectedElement();
      if (!el || el.type !== 'image') return;
      el.filters = el.filters || { brightness: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 };
      el.filters[key] = val;
      el.preset = 'custom';
      const labelEl = document.getElementById(`val_${key}`);
      if (labelEl) labelEl.textContent = val + unit;
      document.querySelectorAll('[data-preset-btn]').forEach(b => b.classList.remove('active'));
      renderCanvas();
    }

    function applyFilterPreset(idx) {
      const el = getSelectedElement();
      if (!el || el.type !== 'image') return;
      const preset = FILTER_PRESETS[idx];
      if (!preset) return;
      el.preset = preset.name;
      el.filters = { ...preset.f };
      commitHistory(); renderCanvas(); renderInspector();
    }

    function resetPhotoAdjustments() {
      const el = getSelectedElement();
      if (!el || el.type !== 'image') return;
      el.mask = 'none';
      el.preset = 'Original';
      el.filters = { ...FILTER_PRESETS[0].f };
      el.flipX = false;
      el.flipY = false;
      el.borderWidth = 0;
      el.opacity = 1;
      el.crop = { x: 0, y: 0, w: 1, h: 1 };
      commitHistory(); renderCanvas(); renderInspector();
      showToast('Photo adjustments reset');
    }

    function openCanvasColorWindow(target = 'fill') {
      const el = getSelectedElement();
      if (!el || (el.type !== 'text' && el.type !== 'shape' && el.type !== 'icon')) return;
      canvasColorElId = el.id;
      canvasColorTarget = target === 'stroke' ? 'stroke' : (target === 'gradColor2' && el.type !== 'text' ? 'gradColor2' : 'fill');
      const win = document.getElementById('canvasColorWindow');
      if (!win) return;
      win.classList.remove('hidden');
      renderCanvasColorWindow();
      renderInspector();
    }

    function closeCanvasColorWindow(refreshInspector = true) {
      canvasColorTarget = null;
      canvasColorElId = null;
      const win = document.getElementById('canvasColorWindow');
      if (win) win.classList.add('hidden');
      if (refreshInspector) renderInspector();
    }

    function renderCanvasColorWindow() {
      const el = getSelectedElement();
      if (!el || (el.type !== 'text' && el.type !== 'shape' && el.type !== 'icon') || !canvasColorTarget) return;
      const title = document.getElementById('ccwTitle');
      const tabsEl = document.getElementById('ccwTabs');
      const wrap = document.getElementById('ccwSwatches');
      const hexIn = document.getElementById('ccwHexInput');
      const pickIn = document.getElementById('ccwPickerInput');

      const cur = (
        canvasColorTarget === 'stroke' ? (el.stroke || '#0F172A') :
        canvasColorTarget === 'gradColor2' ? (el.gradColor2 || '#25C2FA') :
        (el.fill || '#0F172A')
      ).toUpperCase();

      if (title) {
        title.textContent = canvasColorTarget === 'stroke'
          ? (el.type === 'text' ? 'Outline Color' : 'Stroke Color')
          : canvasColorTarget === 'gradColor2'
            ? 'Second Color'
            : (el.type === 'text' ? 'Text Color' : 'Fill Color');
      }
      if (tabsEl) {
        const tabs = el.type === 'text'
          ? [{ id: 'fill', label: 'Color' }, { id: 'stroke', label: 'Outline' }]
          : (el.useGradient
              ? [{ id: 'fill', label: 'Fill' }, { id: 'gradColor2', label: '2nd' }, { id: 'stroke', label: 'Stroke' }]
              : [{ id: 'fill', label: 'Fill' }, { id: 'stroke', label: 'Stroke' }]);
        tabsEl.className = tabs.length === 3 ? 'insp-grid-3' : 'insp-grid-2';
        tabsEl.innerHTML = tabs.map(t => `
          <button type="button" onclick="openCanvasColorWindow('${t.id}')" class="insp-btn ${canvasColorTarget === t.id ? 'active' : ''}">${t.label}</button>`).join('');
      }
      if (hexIn) hexIn.value = cur;
      if (pickIn && /^#[0-9A-F]{6}$/i.test(cur)) pickIn.value = cur;
      if (wrap) {
        wrap.innerHTML = TEXT_COLOR_SWATCHES.map(c => `
          <button type="button" onclick="applyCanvasWindowColor('${c}', true)" class="ccw-swatch ${cur === c.toUpperCase() ? 'active' : ''}" style="background:${c};" title="${c}"></button>`).join('');
      }
    }

    function applyCanvasWindowColor(val, commit = true) {
      const el = getSelectedElement();
      if (!el || (el.type !== 'text' && el.type !== 'shape' && el.type !== 'icon') || !canvasColorTarget) return;
      const clean = (val || '').trim();
      if (!/^#[0-9a-f]{6}$/i.test(clean)) return;

      if (canvasColorTarget === 'stroke') {
        el.stroke = clean;
        if (!(el.strokeWidth > 0)) {
          el.strokeWidth = 4;
          const sw = document.getElementById(el.type === 'text' ? 'slider_textStrokeWidth' : 'slider_shapeStrokeWidth');
          if (sw) sw.value = 4;
        }
        const btn = document.getElementById(el.type === 'text' ? 'textStrokeBtn' : 'shapeStrokeBtn');
        if (btn) btn.style.background = clean;
      } else if (canvasColorTarget === 'gradColor2') {
        el.gradColor2 = clean;
        const btn = document.getElementById('shapeGrad2Btn');
        if (btn) btn.style.background = clean;
      } else {
        el.fill = clean;
        const btn = document.getElementById(el.type === 'text' ? 'textFillBtn' : 'shapeFillBtn');
        if (btn) btn.style.background = clean;
      }

      const hexIn = document.getElementById('ccwHexInput');
      const pickIn = document.getElementById('ccwPickerInput');
      if (hexIn && hexIn.value.toUpperCase() !== clean.toUpperCase()) hexIn.value = clean.toUpperCase();
      if (pickIn) pickIn.value = clean;
      document.querySelectorAll('#ccwSwatches .ccw-swatch').forEach(b => b.classList.toggle('active', b.title.toUpperCase() === clean.toUpperCase()));

      renderCanvas();
      if (commit) commitHistory();
    }

    function updateCropSizeLabel() {
      const lbl = document.getElementById('cropSizeLabel');
      if (lbl) lbl.textContent = `${Math.round(cropState.r - cropState.l)} × ${Math.round(cropState.b - cropState.t)} px`;
    }

    function startImageCrop() {
      let el = getSelectedElement();
      if (!el || el.type !== 'image') {
        el = [...state.elements].reverse().find(e => e.type === 'image' && e.visible);
      }
      if (!el) { showToast('Add or select a photo on the canvas first'); return; }
      if (el.locked) { showToast('Layer is locked'); return; }
      framesInspectorActive = false;
      textTemplatesInspectorActive = false;
      state.selectedId = el.id;

      const c = el.crop || { x: 0, y: 0, w: 1, h: 1 };
      const fullW = el.w / Math.max(0.05, c.w);
      const fullH = el.h / Math.max(0.05, c.h);
      const offX = (el.flipX ? (1 - c.x - c.w) : c.x) * fullW;
      const offY = (el.flipY ? (1 - c.y - c.h) : c.y) * fullH;

      cropState.active = true;
      cropState.id = el.id;
      cropState.ratio = null;
      cropState.fullL = -(offX + el.w / 2);
      cropState.fullT = -(offY + el.h / 2);
      cropState.fullR = cropState.fullL + fullW;
      cropState.fullB = cropState.fullT + fullH;
      cropState.l = -el.w / 2;
      cropState.t = -el.h / 2;
      cropState.r = el.w / 2;
      cropState.b = el.h / 2;

      if (window.innerWidth <= 900) {
        closeLeftDrawer();
        toggleMobileInspector(true);
      }
      renderCanvas();
      renderInspector();
    }

    function setCropRatio(ratio) {
      cropState.ratio = ratio;
      if (ratio && cropState.active) {
        const { fullL, fullT, fullR, fullB } = cropState;
        const cx = (cropState.l + cropState.r) / 2;
        const cy = (cropState.t + cropState.b) / 2;
        let cw = cropState.r - cropState.l;
        let ch = cw / ratio;
        const maxW = fullR - fullL, maxH = fullB - fullT;
        if (ch > maxH) { ch = maxH; cw = ch * ratio; }
        if (cw > maxW) { cw = maxW; ch = cw / ratio; }
        let nl = Math.max(fullL, Math.min(fullR - cw, cx - cw / 2));
        let nt = Math.max(fullT, Math.min(fullB - ch, cy - ch / 2));
        cropState.l = nl; cropState.t = nt; cropState.r = nl + cw; cropState.b = nt + ch;
        renderCanvas();
      }
      renderInspector();
    }

    function resetImageCrop() {
      if (!cropState.active) return;
      cropState.ratio = null;
      cropState.l = cropState.fullL;
      cropState.t = cropState.fullT;
      cropState.r = cropState.fullR;
      cropState.b = cropState.fullB;
      renderCanvas();
      renderInspector();
    }

    function cancelCrop() {
      cropState.active = false;
      cropState.id = null;
      renderCanvas();
      renderInspector();
    }

    function applyCrop() {
      const el = state.elements.find(e => e.id === cropState.id);
      if (!el || !cropState.active) return;
      const { fullL, fullT, fullR, fullB, l, t, r, b } = cropState;
      const fullW = fullR - fullL, fullH = fullB - fullT;
      const nw = Math.max(12, r - l), nh = Math.max(12, b - t);
      const cx = (l + r) / 2, cy = (t + b) / 2;
      const rad = ((el.rotation || 0) * Math.PI) / 180;
      el.x += cx * Math.cos(rad) - cy * Math.sin(rad);
      el.y += cx * Math.sin(rad) + cy * Math.cos(rad);
      el.w = nw;
      el.h = nh;

      const vx = Math.max(0, Math.min(1, (l - fullL) / fullW));
      const vy = Math.max(0, Math.min(1, (t - fullT) / fullH));
      const vw = Math.max(0.02, Math.min(1 - vx, nw / fullW));
      const vh = Math.max(0.02, Math.min(1 - vy, nh / fullH));
      el.crop = {
        x: el.flipX ? Math.max(0, 1 - vx - vw) : vx,
        y: el.flipY ? Math.max(0, 1 - vy - vh) : vy,
        w: vw,
        h: vh
      };

      cropState.active = false;
      cropState.id = null;
      commitHistory();
      renderCanvas();
      renderInspector();
      showToast('Photo cropped');
    }

    // =========================================================
    // 13. ZOOM, GRID, MODALS & CLEAN OFFSCREEN EXPORT
    // =========================================================
    function fitCanvasToWorkspace() {
      const ws = document.getElementById('workspaceContainer');
      const availW = Math.max(220, ws.clientWidth - 40);
      const availH = Math.max(220, ws.clientHeight - 96);
      state.zoom = Math.max(0.2, Math.round(Math.min(availW / state.width, availH / state.height, 1) * 20) / 20);
      const zl = document.getElementById('zoomLabel');
      if (zl) zl.textContent = Math.round(state.zoom * 100) + '%';
    }

    function adjustZoom(delta) {
      state.zoom = Math.min(2, Math.max(0.2, Math.round((state.zoom + delta) * 10) / 10));
      const zl = document.getElementById('zoomLabel');
      if (zl) zl.textContent = Math.round(state.zoom * 100) + '%';
      renderCanvas();
    }

    function toggleGrid() {
      state.showGrid = !state.showGrid;
      document.getElementById('gridToggleBtn')?.classList.toggle('active', state.showGrid);
      const moreBtn = document.getElementById('moreGridBtn');
      if (moreBtn) moreBtn.textContent = state.showGrid ? 'On' : 'Off';
      renderCanvas();
    }

    function openCustomSizeModal() {
      document.getElementById('customW').value = state.width;
      document.getElementById('customH').value = state.height;
      document.getElementById('customSizeModal').classList.remove('hidden');
    }
    function closeCustomSizeModal() { document.getElementById('customSizeModal').classList.add('hidden'); }

    function applyCustomSize() {
      const w = Math.min(2048, Math.max(32, parseInt(document.getElementById('customW').value, 10) || 512));
      const h = Math.min(2048, Math.max(32, parseInt(document.getElementById('customH').value, 10) || 512));
      closeCustomSizeModal();
      if (document.getElementById('editorView').classList.contains('hidden')) {
        startBlankProject(w, h, `Sanva ${w}x${h}`);
      } else {
        state.width = w; state.height = h; fitCanvasToWorkspace(); commitHistory(); renderCanvas();
        showToast(`Canvas resized to ${w}×${h}px`);
      }
    }

    function openConfirmModal(title, message, onConfirm) {
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmMessage').textContent = message;
      pendingConfirmCb = onConfirm;
      document.getElementById('confirmModal').classList.remove('hidden');
    }
    function closeConfirmModal() {
      pendingConfirmCb = null;
      document.getElementById('confirmModal').classList.add('hidden');
    }

    function buildOffscreenCanvas(targetSize = null, transparent = false) {
      const outW = targetSize || state.width;
      const outH = targetSize || state.height;
      const c = document.createElement('canvas');
      c.width = outW; c.height = outH;
      const ctx = c.getContext('2d');
      ctx.scale(outW / state.width, outH / state.height);
      renderCanvas(ctx, { transparent });
      return c;
    }

    function renderThumbnailDataUrl() {
      return buildOffscreenCanvas(200, false).toDataURL('image/jpeg', 0.65);
    }

    function openExportModal() {
      cropState.active = false;
      document.getElementById('exportTransparentChk').checked = state.background.type === 'transparent';
      document.getElementById('exportModal').classList.remove('hidden');
      refreshExportPreview();
    }
    function closeExportModal() { document.getElementById('exportModal').classList.add('hidden'); }

    function refreshExportPreview() {
      const transparent = document.getElementById('exportTransparentChk').checked;
      const previewUrl = buildOffscreenCanvas(null, transparent).toDataURL('image/png');
      document.getElementById('exportPreviewImg').src = previewUrl;

      document.getElementById('iconPackGrid').innerHTML = [32, 64, 192, 512].map(s => `
        <button type="button" onclick="downloadIconSize(${s})" class="insp-btn" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;">
          <div class="checkerboard" style="width:40px;height:40px;border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
            <img src="${previewUrl}" alt="${s}x${s}" style="max-width:100%;max-height:100%;object-fit:contain;" />
          </div>
          <span>${s}×${s}</span>
        </button>`).join('');
    }

    function triggerBlobDownload(canvas, mime, quality, filename) {
      const fallback = () => {
        const a = document.createElement('a');
        a.href = canvas.toDataURL(mime, quality);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      };
      if (canvas.toBlob) {
        canvas.toBlob(blob => {
          if (!blob) { fallback(); return; }
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }, mime, quality);
      } else {
        fallback();
      }
    }

    function downloadDesign(format) {
      const transparent = format === 'png' && document.getElementById('exportTransparentChk').checked;
      const quality = (parseInt(document.getElementById('jpgQualitySlider').value, 10) || 92) / 100;
      const c = buildOffscreenCanvas(null, transparent);
      const base = (state.title || 'sanva-design').replace(/\s+/g, '-').toLowerCase();
      const ext = format === 'jpeg' ? 'jpg' : 'png';
      triggerBlobDownload(c, `image/${format}`, quality, `${base}.${ext}`);
      showToast(`Exported ${base}.${ext}!`);
    }

    function downloadIconSize(size) {
      const transparent = document.getElementById('exportTransparentChk').checked;
      const c = buildOffscreenCanvas(size, transparent);
      triggerBlobDownload(c, 'image/png', 1, `sanva-icon-${size}x${size}.png`);
      showToast(`Downloaded ${size}×${size} PNG icon!`);
    }

    function showToast(msg) {
      const container = document.getElementById('toastContainer');
      if (!container) return;
      container.innerHTML = `<div class="toast-pill">${msg}</div>`;
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => { container.innerHTML = ''; }, 2400);
    }

    // =========================================================
    // 14. BOOTSTRAP
    // =========================================================
    window.addEventListener('load', () => {
      initTheme();
      generateSamplePhotos();
      renderTemplateCards(STARTER_TEMPLATES, 'homeTemplatesGrid');
      renderQuickTools();
      renderRecentDesigns();
      setupCanvasEvents();
      setupDragAndDrop();
      setupKeyboardShortcuts();
      switchMainTab('home');

      document.getElementById('confirmOkBtn').addEventListener('click', () => {
        if (pendingConfirmCb) pendingConfirmCb();
        closeConfirmModal();
      });
    });

    window.addEventListener('resize', () => {
      if (!document.getElementById('editorView').classList.contains('hidden')) {
        fitCanvasToWorkspace();
        renderCanvas();
      }
    });