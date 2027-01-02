/**
     * =========================================================================
     * बधाई कार्ड मेकर - अल्टीमेट प्रो एडिटर
     * Dynamic Canvas Size + Transparent PNG Mode + 10 Frames + 10 Corners + 12 Centers + 16 Fonts
     * =========================================================================
     */
    const mainCanvas = document.getElementById('mainCanvas');
    const ctx = mainCanvas.getContext('2d');
    const canvasFrameBox = document.getElementById('canvasFrameBox');

    // --- 0. BILINGUAL I18N DICTIONARY (HINDI & ENGLISH) ---
    const I18N = {
        hi: {
            appTitle: 'बधाई कार्ड मेकर - अल्टीमेट प्रो',
            appSubtitle: 'कस्टम साइज • Transparent BG • 10 फ्रेम • 10 कॉर्नर • 12 मध्य डिज़ाइन • 16 फ़ॉन्ट',
            btnNewCard: 'नया कार्ड', btnShare: 'शेयर', btnDownload: 'HD PNG',
            btnFwd: '⬆️ ऊपर', btnBack: '⬇️ नीचे', btnCopy: '📋 कॉपी',
            canvasHint: '💡 किसी भी टेक्स्ट, मध्य डिज़ाइन, फोटो या लोगो पर क्लिक कर खींचें (Drag) व पीले कोने से छोटा-बड़ा करें।',
            tabTheme: 'थीम/BG', tabFrames: 'फ्रेम', tabCorners: 'कॉर्नर', tabCenter: 'मध्य', tabFonts: 'फ़ॉन्ट', tabPhoto: 'फोटो', tabFooter: 'फुटर',
            headingThemes: 'रेडीमेड कार्ड थीम (1-क्लिक सेटअप)', btnQuickNew: '＋ नया साइज / BG',
            headingBgMode: 'बैकग्राउंड मोड (Transparent / कलर / ग्रेडिएंट)',
            bgTransparent: '🏁 बिना BG', bgSolid: '🎨 सॉलिड', bgGradient: '🌈 ग्रेडिएंट',
            lblColor1: 'रंग 1', lblColor2: 'रंग 2', optRadial: 'रेडियल', optLinear: 'लीनियर', lblAngle: 'कोण',
            lblSparkles: '✨ चमकते सितारे', btnUploadBg: '🖼️ कस्टम बैकग्राउंड फोटो अपलोड करें', btnRemove: 'हटाएं',
            headingFrames: 'कार्ड फ्रेम टेम्पलेट्स (10 डिज़ाइन)', lblThickness: 'मोटाई', lblInset: 'अंदरूनी गैप', lblOpacity: 'पारदर्शिता',
            headingCorners: 'कॉर्नर डिज़ाइन टेम्पलेट्स (10 डिज़ाइन)', lblCornerPlace: 'कॉर्नर स्थान (Placement)',
            cplaceAll: 'सभी 4 कोने', cplaceTop: 'ऊपर के 2', cplaceBot: 'नीचे के 2', lblCornerSize: 'कॉर्नर आकार',
            headingCenter: 'मध्य डिज़ाइन (12 टेम्पलेट्स)', btnAddCenter: '➕ नई लेयर जोड़ें', lblSize: 'आकार', lblGlow: 'ग्लो',
            btnUploadSticker: '➕ कस्टम PNG स्टिकर अपलोड करें',
            headingFonts: 'टेक्स्ट लेयर्स व 16 फ़ॉन्ट्स', btnAddText: '➕ नया टेक्स्ट', phTxtContent: 'अपना संदेश लिखें...',
            presetDiwali: '🪔 दीपावली', presetBirthday: '🎂 जन्मदिन', presetHoli: '🎨 होली', presetWelcome: '🙏 स्वागत',
            lblShadow: 'शैडो / ग्लो', lblColor: 'रंग', lblOutline: 'आउटलाइन', lblGoldGrad: '✨ गोल्ड ग्रेडिएंट',
            headingFontList: 'फ़ॉन्ट टेम्पलेट्स (16 स्टाइलिश फ़ॉन्ट)', fontSample: 'शुभकामनाएं',
            photoStep1: '1. फोटो खींचें या अपलोड करें', btnCamera: 'कैमरा से फोटो खींचें', btnGallery: 'गैलरी से चुनें',
            photoStep2: '2. चारों तरफ का BG हटाएं', aiProcessing: 'AI बैकग्राउंड हटा रहा है...',
            btnAutoAI: '✨ ऑटो AI BG हटाएं', btnBgStudio: '✂️ BG रिमूवर स्टूडियो',
            photoStep3: '3. चारों तरफ धुंधलापन (360° Edge Blur)', lblEdgeBlur: '🌫️ चारों तरफ धुंधलापन (Edge Blur)',
            lblEdgeTrim: '✂️ किनारे की स्मूदनेस (Edge Trim)', lblBottomFade: '⬇️ नीचे से फेड (Bottom Fade)',
            lblOuterGlow: '✨ बाहरी सॉफ्ट ग्लो (Aura)', lblRotate: 'घुमाएं', lblBrightness: 'चमक', lblContrast: 'कॉन्ट्रास्ट',
            btnFlip: '↔️ पलटें', btnResetPos: '📍 कोने में सेट',
            lblShowFooter: 'नीचे की फुटर पट्टी दिखाएं', lblStrip: 'पट्टी', lblBorder: 'बॉर्डर', lblText: 'टेक्स्ट', lblFooterH: 'फुटर ऊंचाई',
            lblLogo: '🪷 संगठन / पार्टी लोगो', btnUploadLogo: 'लोगो अपलोड करें', btnDefault: 'डिफ़ॉल्ट',
            lblMemberSocial: 'सदस्य नाम व सोशल मीडिया हैंडल', phMemberName: 'सदस्य का नाम (जैसे: श्री राजेश शर्मा)',
            phWebsite: 'वेबसाइट या मोबाइल नंबर', phSideCredit: 'साइड वर्टिकल क्रेडिट',
            modalNewTitle: 'नया कार्ड बनाएं (Create New Card)', modalNewSub: 'कार्ड का साइज चुनें और बिना BG (Transparent) या कलर/ग्रेडिएंट BG सेट करें',
            modalStepSize: '1. कार्ड का साइज चुनें (Card Size)', lblWidth: 'चौड़ाई (Width px)', lblHeight: 'ऊंचाई (Height px)',
            modalStepBg: '2. बैकग्राउंड चुनें (Background Option)', radioBgNo: 'BG (बिना बैकग्राउंड)', radioBgNoSub: 'Transparent PNG कार्ड',
            radioSolid: '🎨 सॉलिड कलर', radioSolidSub: 'एकल बैकग्राउंड रंग', radioGrad: '🌈 ग्रेडिएंट कलर', radioGradSub: 'दो रंगों का आकर्षक मेल',
            transNotice: '✅ बिना बैकग्राउंड (Transparent PNG) चुना गया है। डाउनलोड करने पर असली पारदर्शी PNG बनेगी।',
            lblPickSolid: 'सॉलिड रंग चुनें:', lblGradAngle: 'ग्रेडिएंट कोण', lblLivePreview: 'लाइव प्रीव्यू (Live Preview)',
            lblBlankStart: 'साफ़ (Blank) नया कार्ड शुरू करें', btnCreateCard: '✨ नया कार्ड बनाएं',
            camTitle: '📷 लाइव कैमरा - फोटो खींचें', btnClose: '✕ बंद करें', btnSwitchCam: '🔄 कैमरा बदलें', btnCapture: '📸 फोटो खींचें',
            btnRetake: '↺ फिर से खींचें', btnUsePhoto: '✓ उपयोग करें व BG हटाएं',
            studioTitle: '✂️ फोटो बैकग्राउंड रिमूवर स्टूडियो', studioSub: 'AI, मैजिक कलर वैंड या इरेज़र ब्रश से चारों तरफ का BG हटाएं',
            btnStudioAI: '✨ ऑटो AI BG', toolMagic: '🪄 मैजिक', toolErase: '🧽 इरेज़र', toolRestore: '🖌️ रीस्टोर',
            lblTolerance: 'टॉलरेंस:', lblBrushSize: 'साइज़:', btnUndoTxt: '↶ अंडू', btnResetTxt: '↺ रीसेट', btnApplyCard: '✓ कार्ड में लगाएं',
            noneSelected: 'कोई आइटम चयनित नहीं', selectedPrefix: 'चयनित: ', langSwitched: 'भाषा बदलकर हिंदी कर दी गई है!',
            lblActiveCenter: 'चयनित मध्य डिज़ाइन',
            titleNewCard: 'नया कार्ड बनाएं', titleUndo: 'अंडू (Ctrl+Z)', titleRedo: 'रीडू (Ctrl+Y)',
            titleSizeBadge: 'साइज या बैकग्राउंड बदलें', titleFwd: 'ऊपर लाएं', titleBack: 'नीचे भेजें',
            titleCopy: 'डुप्लिकेट', titleDelete: 'हटाएं', titleDeselect: 'अचयनित करें',
            titleFrameColor: 'फ्रेम रंग', titleCornerColor: 'कॉर्नर रंग',
            headingVisiting: 'विजिटिंग कार्ड टेम्पलेट्स (3.5×2)', lblVisitingBadge: '1050 × 600',
            headingVcCustomize: 'विजिटिंग कार्ड कस्टमाइज़ करें', lblAccent: 'एक्सेंट रंग',
            vcLayoutLeft: 'लेफ्ट', vcLayoutCenter: 'सेंटर', vcLayoutSplit: 'स्प्लिट',
            phVcCompany: 'कंपनी / व्यवसाय का नाम', phVcTagline: 'टैगलाइन / सेवाएं',
            phVcName: 'आपका नाम', phVcRole: 'पद / डेज़िग्नेशन',
            phVcPhone: 'मोबाइल नंबर', phVcEmail: 'ईमेल आईडी',
            phVcWebsite: 'वेबसाइट', phVcAddress: 'दुकान / ऑफिस का पता',
            lblVcShowLogo: 'लोगो दिखाएं',
            btnUploadFrame: '🖼️ ब्राउज़ / नया फ्रेम अपलोड करें',
            btnUploadCorner: '💠 ब्राउज़ / नया कॉर्नर अपलोड करें',
            btnFullscreen: 'फुल स्क्रीन', btnExitFullscreen: 'बाहर निकलें', titleFullscreen: 'फुल स्क्रीन',
            firstUseWelcome: '👋 स्वागत है! एडिट करने के लिए किसी भी टेक्स्ट पर टैप करें, ऑप्शन बाएं/दाएं स्क्रॉल करें और फुल स्क्रीन के लिए कार्ड पर 2 बार क्लिक करें।'
        },
        en: {
            appTitle: 'Greeting Card Maker - Ultimate Pro',
            appSubtitle: 'Custom Size • Transparent BG • 10 Frames • 10 Corners • 12 Center Art • 16 Fonts',
            btnNewCard: 'New Card', btnShare: 'Share', btnDownload: 'HD PNG',
            btnFwd: '⬆️ Up', btnBack: '⬇️ Down', btnCopy: '📋 Copy',
            canvasHint: '💡 Click any text, center art, photo or logo to Drag, and pull the yellow corner dot to Resize.',
            tabTheme: 'Themes', tabFrames: 'Frames', tabCorners: 'Corners', tabCenter: 'Center', tabFonts: 'Fonts', tabPhoto: 'Photo', tabFooter: 'Footer',
            headingThemes: 'Ready-Made Card Themes (1-Click)', btnQuickNew: '＋ Size / BG',
            headingBgMode: 'Background Mode (Transparent / Solid / Gradient)',
            bgTransparent: '🏁 No BG', bgSolid: '🎨 Solid', bgGradient: '🌈 Gradient',
            lblColor1: 'Color 1', lblColor2: 'Color 2', optRadial: 'Radial', optLinear: 'Linear', lblAngle: 'Angle',
            lblSparkles: '✨ Glowing Sparkles', btnUploadBg: '🖼️ Upload Custom Background Photo', btnRemove: 'Remove',
            headingFrames: 'Card Frame Templates (10 Designs)', lblThickness: 'Width', lblInset: 'Padding', lblOpacity: 'Opacity',
            headingCorners: 'Corner Design Templates (10 Designs)', lblCornerPlace: 'Corner Placement',
            cplaceAll: 'All 4 Corners', cplaceTop: 'Top 2', cplaceBot: 'Bottom 2', lblCornerSize: 'Corner Size',
            headingCenter: 'Center Artwork (12 Templates)', btnAddCenter: '➕ Add Layer', lblSize: 'Size', lblGlow: 'Glow',
            btnUploadSticker: '➕ Upload Custom PNG Sticker',
            headingFonts: 'Text Layers & 16 Stylish Fonts', btnAddText: '➕ Add Text', phTxtContent: 'Type your greeting message...',
            presetDiwali: '🪔 Diwali', presetBirthday: '🎂 Birthday', presetHoli: '🎨 Holi', presetWelcome: '🙏 Welcome',
            lblShadow: 'Shadow / Glow', lblColor: 'Color', lblOutline: 'Outline', lblGoldGrad: '✨ Gold Gradient',
            headingFontList: 'Font Templates (16 Live-Preview Fonts)', fontSample: 'Greetings',
            photoStep1: '1. Capture or Upload Photo', btnCamera: 'Take Live Photo', btnGallery: 'Choose Gallery',
            photoStep2: '2. Remove Outer Background', aiProcessing: 'AI is removing background...',
            btnAutoAI: '✨ Auto AI Remove BG', btnBgStudio: '✂️ BG Remover Studio',
            photoStep3: '3. 360° Outline Blur (Edge Feather)', lblEdgeBlur: '🌫️ 360° Edge Blur (Feather)',
            lblEdgeTrim: '✂️ Edge Smoothness (Trim)', lblBottomFade: '⬇️ Bottom Soft Fade',
            lblOuterGlow: '✨ Outer Soft Aura Glow', lblRotate: 'Rotate', lblBrightness: 'Bright', lblContrast: 'Contrast',
            btnFlip: '↔️ Flip', btnResetPos: '📍 Reset Corner',
            lblShowFooter: 'Show Bottom Footer Strip', lblStrip: 'Strip', lblBorder: 'Border', lblText: 'Text', lblFooterH: 'Footer Height',
            lblLogo: '🪷 Organization / Brand Logo', btnUploadLogo: 'Upload Logo', btnDefault: 'Default',
            lblMemberSocial: 'Member Name & Social Handles', phMemberName: 'Member Name (e.g. Rajesh Sharma)',
            phWebsite: 'Website or Phone Number', phSideCredit: 'Side Vertical Credit',
            modalNewTitle: 'Create New Card', modalNewSub: 'Choose card size and select Transparent BG or Solid/Gradient background',
            modalStepSize: '1. Choose Card Size', lblWidth: 'Width (px)', lblHeight: 'Height (px)',
            modalStepBg: '2. Choose Background Option', radioBgNo: 'No BG (Transparent)', radioBgNoSub: 'No Background PNG',
            radioSolid: '🎨 Solid Color', radioSolidSub: 'Single solid color', radioGrad: '🌈 Gradient Color', radioGradSub: 'Rich two-tone blend',
            transNotice: '✅ Transparent BG selected. Your card will have no background and export as a true transparent PNG.',
            lblPickSolid: 'Pick Solid Color:', lblGradAngle: 'Gradient Angle', lblLivePreview: 'Live Preview',
            lblBlankStart: 'Start with a clean Blank card', btnCreateCard: '✨ Create Card',
            camTitle: '📷 Live Camera - Capture Photo', btnClose: '✕ Close', btnSwitchCam: '🔄 Switch Cam', btnCapture: '📸 Capture',
            btnRetake: '↺ Retake', btnUsePhoto: '✓ Use & Remove BG',
            studioTitle: '✂️ Photo Background Remover Studio', studioSub: 'Use Auto AI, Magic Color Wand, or Eraser Brush to remove background',
            btnStudioAI: '✨ Auto AI BG', toolMagic: '🪄 Magic', toolErase: '🧽 Eraser', toolRestore: '🖌️ Restore',
            lblTolerance: 'Tolerance:', lblBrushSize: 'Size:', btnUndoTxt: '↶ Undo', btnResetTxt: '↺ Reset', btnApplyCard: '✓ Apply to Card',
            noneSelected: 'No item selected', selectedPrefix: 'Selected: ', langSwitched: 'Language switched to English!',
            lblActiveCenter: 'Selected Center Artwork',
            titleNewCard: 'Create New Card', titleUndo: 'Undo (Ctrl+Z)', titleRedo: 'Redo (Ctrl+Y)',
            titleSizeBadge: 'Change size or background', titleFwd: 'Bring Forward', titleBack: 'Send Backward',
            titleCopy: 'Duplicate', titleDelete: 'Delete', titleDeselect: 'Deselect',
            titleFrameColor: 'Frame Color', titleCornerColor: 'Corner Color',
            headingVisiting: 'Visiting Card Templates (3.5×2)', lblVisitingBadge: '1050 × 600',
            headingVcCustomize: 'Customize Visiting Card', lblAccent: 'Accent',
            vcLayoutLeft: 'Left', vcLayoutCenter: 'Center', vcLayoutSplit: 'Split',
            phVcCompany: 'Company / Business Name', phVcTagline: 'Tagline / Services',
            phVcName: 'Full Name', phVcRole: 'Designation / Job Title',
            phVcPhone: 'Phone Number', phVcEmail: 'Email Address',
            phVcWebsite: 'Website', phVcAddress: 'Office / Shop Address',
            lblVcShowLogo: 'Show Logo',
            btnUploadFrame: '🖼️ Browse / Upload Frame (PNG)',
            btnUploadCorner: '💠 Browse / Upload Corner (PNG)',
            btnFullscreen: 'Full Screen', btnExitFullscreen: 'Exit Full', titleFullscreen: 'Full Screen',
            firstUseWelcome: '👋 Welcome! Tap any text to edit, drag options left/right, and double-click the card for Full Screen.'
        }
    };

    // --- 1. CATALOGS ---
    const SIZE_PRESETS = [
        { id: 'sq', name: 'इंस्टाग्राम / WA', nameEn: 'Instagram / WA', ratio: '1:1', w: 1080, h: 1080, iconW: 24, iconH: 24 },
        { id: 'port', name: 'पोर्ट्रेट पोस्ट', nameEn: 'Portrait Post', ratio: '4:5', w: 1080, h: 1350, iconW: 20, iconH: 25 },
        { id: 'story', name: 'स्टोरी / स्टेटस', nameEn: 'Story / Status', ratio: '9:16', w: 1080, h: 1920, iconW: 15, iconH: 26 },
        { id: 'banner', name: 'बैनर / YouTube', nameEn: 'Banner / YouTube', ratio: '16:9', w: 1920, h: 1080, iconW: 28, iconH: 16 },
        { id: 'fb', name: 'फेसबुक पोस्ट', nameEn: 'Facebook Post', ratio: '1.9:1', w: 1200, h: 630, iconW: 28, iconH: 15 },
        { id: 'visiting', name: 'विजिटिंग कार्ड', nameEn: 'Visiting Card', ratio: '3.5:2', w: 1050, h: 600, iconW: 28, iconH: 16 },
        { id: 'custom', name: 'कस्टम साइज', nameEn: 'Custom Size', ratio: 'Custom', w: 1080, h: 1080, iconW: 22, iconH: 22 }
    ];

    const SOLID_SWATCHES = [
        '#1e052b', '#09090b', '#7c2d12', '#881337', '#1e3a8a', '#064e3b',
        '#4c1d95', '#78350f', '#0f172a', '#be185d', '#f59e0b', '#ffffff'
    ];

    const GRADIENT_PRESETS = [
        { name: 'रॉयल पर्पल', nameEn: 'Royal Purple', c1: '#3b0764', c2: '#0c0218' },
        { name: 'गोल्डन ब्लैक', nameEn: 'Golden Black', c1: '#451a03', c2: '#09090b' },
        { name: 'केसरिया शाम', nameEn: 'Saffron Dusk', c1: '#ea580c', c2: '#7c2d12' },
        { name: 'नीला आकाश', nameEn: 'Sky Blue', c1: '#1d4ed8', c2: '#020617' },
        { name: 'गुलाबी उत्सव', nameEn: 'Pink Festivity', c1: '#be185d', c2: '#3b0764' },
        { name: 'हरा-सुनहरा', nameEn: 'Emerald Gold', c1: '#065f46', c2: '#022c22' },
        { name: 'शाही मैरून', nameEn: 'Royal Maroon', c1: '#9f1239', c2: '#1f050b' },
        { name: 'इंद्रधनुष रात', nameEn: 'Indigo Night', c1: '#4338ca', c2: '#0f172a' },
        { name: 'सूर्योदय', nameEn: 'Sunrise', c1: '#f59e0b', c2: '#b91c1c' },
        { name: 'क्लासिक क्रीम', nameEn: 'Classic Cream', c1: '#fef3c7', c2: '#d6d3d1' }
    ];

    const THEMES = [
        {
            id: 'diwali', name: 'दीपावली रॉयल', nameEn: 'Royal Diwali', sub: 'पर्पल, गोल्डन आर्च व दीये', subEn: 'Purple, Gold Arch & Diyas', icon: '🪔', bg: 'from-purple-950 via-fuchsia-950 to-slate-950', c1: '#3b0764', c2: '#0c0218', frame: 'double_gold', corner: 'mandala', centers: ['diwali_arch', 'three_diyas'],
            textsEn: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'Wishing You All a Very', x: 540, y: 190, size: 40, font: 'Cinzel', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 12, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'Happy Diwali', x: 540, y: 290, size: 102, font: 'Playfair Display', color: '#facc15', goldGrad: true, strokeColor: '#7c2d12', strokeWidth: 3, shadow: 22, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'Festival of Lights & Prosperity', x: 540, y: 378, size: 34, font: 'Montserrat', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'संदेश', labelEn: 'Quote', text: 'May the glow of diyas brighten your home\nwith peace, joy, and endless success.', x: 540, y: 482, size: 30, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'birthday', name: 'जन्मदिन बधाई', nameEn: 'Happy Birthday', sub: 'रॉयल ब्लू, केक व सितारे', subEn: 'Royal Blue, Cake & Stars', icon: '🎂', bg: 'from-blue-950 via-indigo-950 to-slate-950', c1: '#1e3a8a', c2: '#020617', frame: 'art_deco', corner: 'stars', centers: ['birthday_cake'],
            texts: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'आपको जन्मदिन की', x: 540, y: 155, size: 42, font: 'Noto Sans Devanagari', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'हार्दिक बधाई', x: 540, y: 250, size: 104, font: 'Rozha One', color: '#facc15', goldGrad: true, strokeColor: '#1e1b4b', strokeWidth: 3, shadow: 20, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'सदा स्वस्थ, प्रसन्न और यशस्वी रहें', x: 540, y: 342, size: 36, font: 'Yatra One', color: '#bae6fd', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'अनमोल वचन', labelEn: 'Quote', text: '“खुशियों से भरा हो आपका हर दिन,\nसफलता चूमे आपके कदम हर पल।”', x: 540, y: 448, size: 33, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ],
            textsEn: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'Wishing You a Very', x: 540, y: 155, size: 40, font: 'Cinzel', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'Happy Birthday', x: 540, y: 250, size: 96, font: 'Playfair Display', color: '#facc15', goldGrad: true, strokeColor: '#1e1b4b', strokeWidth: 3, shadow: 20, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'Health, Joy & Endless Smiles', x: 540, y: 342, size: 34, font: 'Montserrat', color: '#bae6fd', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'अनमोल वचन', labelEn: 'Quote', text: '“Count your life by smiles, not tears.\nMay every dream you wish for come true!”', x: 540, y: 448, size: 31, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'holi', name: 'होली शुभकामनाएं', nameEn: 'Happy Holi', sub: 'रंगीन गुलाल व उत्सव', subEn: 'Colorful Gulal & Festivity', icon: '🎨', bg: 'from-pink-950 via-purple-900 to-indigo-950', c1: '#831843', c2: '#1e052b', frame: 'rangoli', corner: 'marigold', centers: ['holi_gulal'],
            texts: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'रंगों के पावन पर्व', x: 540, y: 155, size: 42, font: 'Noto Sans Devanagari', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'शुभ होली', x: 540, y: 250, size: 112, font: 'Rozha One', color: '#facc15', goldGrad: true, strokeColor: '#500724', strokeWidth: 3, shadow: 20, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'की हार्दिक शुभकामनाएं', x: 540, y: 342, size: 38, font: 'Yatra One', color: '#fbcfe8', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'अनमोल वचन', labelEn: 'Quote', text: '“प्रेम, सद्भाव और खुशियों के रंगों से\nसदा महकता रहे आपका जीवन हर दिन।”', x: 540, y: 448, size: 33, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ],
            textsEn: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'Wishing You a Colorful', x: 540, y: 155, size: 40, font: 'Cinzel', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'Happy Holi', x: 540, y: 250, size: 108, font: 'Playfair Display', color: '#facc15', goldGrad: true, strokeColor: '#500724', strokeWidth: 3, shadow: 20, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'Festival of Colors, Love & Joy', x: 540, y: 342, size: 34, font: 'Montserrat', color: '#fbcfe8', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'अनमोल वचन', labelEn: 'Quote', text: '“May the vibrant colors of Holi fill your\nlife with peace, harmony, and bright smiles.”', x: 540, y: 448, size: 31, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'member', name: 'सदस्य सम्मान', nameEn: 'Member Honor', sub: 'भगवा, मैरून व ट्रॉफी', subEn: 'Saffron, Maroon & Trophy', icon: '🙏', bg: 'from-orange-950 via-red-950 to-slate-950', c1: '#7c2d12', c2: '#1a0705', frame: 'mughal_arch', corner: 'paisley', centers: ['award_trophy'],
            texts: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'समर्पित सेवा एवं योगदान हेतु', x: 540, y: 155, size: 38, font: 'Noto Sans Devanagari', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'हार्दिक सम्मान', x: 540, y: 250, size: 100, font: 'Rozha One', color: '#facc15', goldGrad: true, strokeColor: '#450a0a', strokeWidth: 3, shadow: 20, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'एवं कोटि-कोटि अभिनंदन', x: 540, y: 342, size: 38, font: 'Yatra One', color: '#fed7aa', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'अनमोल वचन', labelEn: 'Quote', text: '“सच्ची निष्ठा और निस्वार्थ सेवा ही\nसफल नेतृत्व और सम्मान की असली पहचान है।”', x: 540, y: 448, size: 32, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ],
            textsEn: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'In Appreciation of Dedication', x: 540, y: 155, size: 38, font: 'Cinzel', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'Heartfelt Honor', x: 540, y: 250, size: 92, font: 'Playfair Display', color: '#facc15', goldGrad: true, strokeColor: '#450a0a', strokeWidth: 3, shadow: 20, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'Gratitude & Warmest Salute', x: 540, y: 342, size: 34, font: 'Montserrat', color: '#fed7aa', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'अनमोल वचन', labelEn: 'Quote', text: '“True leadership and selfless service inspire\neveryone around us to achieve greatness.”', x: 540, y: 448, size: 30, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'birthday_thanks', name: 'हार्दिक आभार', nameEn: 'Birthday Gratitude',
            sub: 'सुनहरा केक, गुब्बारे व धन्यवाद', subEn: 'Gold Cake, Balloons & Thanks',
            icon: '🎁', bg: 'from-amber-700 via-red-800 to-amber-950',
            w: 1080, h: 1350, c1: '#fef3c7', c2: '#d97706', gradType: 'radial',
            frame: 'none', corner: 'none', centers: [], decor: 'birthday_thanks',
            sparkles: false, footerVisible: false, logoVisible: false,
            texts: [
                { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'आप सभी का', x: 540, y: 88, size: 46, font: 'Mukta', color: '#7f1d1d', goldGrad: false, strokeColor: '#fffbeb', strokeWidth: 2, shadow: 4, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'हार्दिक\nआभार', x: 540, y: 245, size: 120, font: 'Rozha One', color: '#facc15', goldGrad: true, strokeColor: '#991b1b', strokeWidth: 5, shadow: 14, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'रिबन संदेश', labelEn: 'Ribbon Banner', text: 'जन्मदिन की शुभकामनाएं और ढेर सारा प्यार देने के लिए\nदिल से धन्यवाद!', x: 540, y: 505, size: 32, font: 'Yatra One', color: '#fef08a', goldGrad: false, strokeColor: '#450a0a', strokeWidth: 1, shadow: 6, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'मुख्य संदेश', labelEn: 'Message', text: 'मेरे जन्मदिन पर ढेर सारी शुभकामनाएं, बधाइयां और\nप्यार देने के लिए आप सभी का तहे दिल से धन्यवाद!\n\nआप लोगों के स्नेह और आशीर्वाद ने मेरे\nजन्मदिन को खास बना दिया!\nआपका आभार व्यक्त करने के लिए मेरे पास शब्द नहीं हैं!', x: 540, y: 785, size: 28, font: 'Mukta', color: '#450a0a', goldGrad: false, strokeColor: '#ffffff', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'floral_rose_frame', name: 'गुलाब आमंत्रण', nameEn: 'Pink Rose Frame',
            sub: 'पिंक रोज़ कॉर्नर व बॉर्डर', subEn: 'Pink Rose Corners & Border',
            icon: '🌹', bg: 'from-rose-900 via-pink-900 to-slate-900',
            w: 1080, h: 1350, c1: '#ffffff', c2: '#e2e8f0', gradType: 'radial',
            frame: 'none', corner: 'none', centers: [], decor: 'floral_rose_frame',
            sparkles: false, footerVisible: false, logoVisible: false,
            texts: [
                { id: 'text-0', label: 'शीर्षक', labelEn: 'Header', text: 'Warm Invitation', x: 540, y: 360, size: 54, font: 'Great Vibes', color: '#881337', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: false, italic: false, align: 'center' },
                { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'You Are\nCordially Invited', x: 540, y: 545, size: 76, font: 'Playfair Display', color: '#9f1239', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'विवरण', labelEn: 'Details', text: 'Join us for a special celebration\nDate  •  Time  •  Venue', x: 540, y: 785, size: 34, font: 'Mukta', color: '#334155', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'wedding_save_date', name: 'सेव द डेट वेडिंग', nameEn: 'Save The Date',
            sub: 'आइवरी, गोल्ड रोज़ व स्क्रिप्ट', subEn: 'Ivory, Gold Roses & Script',
            icon: '💍', bg: 'from-stone-800 via-amber-900 to-stone-950',
            w: 1080, h: 1350, c1: '#faf7f2', c2: '#e7ded0', gradType: 'radial',
            frame: 'none', corner: 'none', centers: [], decor: 'wedding_save_date',
            sparkles: false, footerVisible: false, logoVisible: false,
            texts: [
                { id: 'text-0', label: 'हेडर', labelEn: 'Header', text: 'Invite You to Celebrate\nSAVE THE DATE', x: 540, y: 255, size: 34, font: 'Cinzel', color: '#785a28', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'वर-वधू', labelEn: 'Couple Names', text: 'John &\nEmilia', x: 540, y: 505, size: 112, font: 'Great Vibes', color: '#9a7128', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: false, italic: false, align: 'center' },
                { id: 'text-2', label: 'समारोह', labelEn: 'Ceremony', text: 'Wedding Ceremony', x: 540, y: 755, size: 54, font: 'Great Vibes', color: '#785a28', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: false, italic: false, align: 'center' },
                { id: 'text-3', label: 'तारीख व स्थान', labelEn: 'Date & Venue', text: '10.00   |   21 Sept   |   2030\n\nROYAL WEDDING HALL\nGRAND HOTEL MALAGA', x: 540, y: 955, size: 28, font: 'Cinzel', color: '#5c4318', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'wedding_royal_maroon', name: 'शाही विवाह कार्ड', nameEn: 'Royal Hindu Wedding',
            sub: 'मैरून, गोल्डन तोरण व गणेश', subEn: 'Maroon, Gold Toran & Ganesh',
            icon: '💒', bg: 'from-red-900 via-rose-950 to-slate-950',
            w: 1080, h: 1350, c1: '#b91c1c', c2: '#450a0a', gradType: 'radial',
            frame: 'none', corner: 'none', centers: [], decor: 'wedding_royal_maroon',
            sparkles: false, footerVisible: false, logoVisible: false,
            texts: [
                { id: 'text-0', label: 'श्लोक', labelEn: 'Shloka', text: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥', x: 540, y: 315, size: 24, font: 'Noto Sans Devanagari', color: '#fde68a', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 4, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'शीर्षक', labelEn: 'Title', text: 'Wedding Ceremony', x: 540, y: 415, size: 62, font: 'Great Vibes', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 6, bold: false, italic: false, align: 'center' },
                { id: 'text-2', label: 'आमंत्रण', labelEn: 'Invitation', text: 'Mrs. Arti and Mr. Mohit Sharma request the pleasure of\nyour company at the marriage of their daughter', x: 540, y: 505, size: 23, font: 'Mukta', color: '#fef3c7', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 2, bold: false, italic: false, align: 'center' },
                { id: 'text-3', label: 'वर-वधू नाम', labelEn: 'Bride & Groom', text: 'Neeta\n&\nAtul', x: 540, y: 695, size: 78, font: 'Great Vibes', color: '#facc15', goldGrad: true, strokeColor: '#450a0a', strokeWidth: 2, shadow: 8, bold: false, italic: false, align: 'center' },
                { id: 'text-4', label: 'तारीख व स्थान', labelEn: 'Date & Venue', text: '10.09.2025\nVENUE: Mallareddy Garden, Hyderabad', x: 540, y: 970, size: 28, font: 'Cinzel', color: '#fef08a', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 4, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'mundan_curtain', name: 'मुंडन संस्कार आर्च', nameEn: 'Mundan Curtain Arch',
            sub: 'शाही पर्दा, गणेश व कलश', subEn: 'Royal Curtain, Ganesh & Kalash',
            icon: '🪔', bg: 'from-amber-900 via-stone-800 to-amber-950',
            w: 1080, h: 1350, c1: '#fdf6e9', c2: '#ead9bf', gradType: 'radial',
            frame: 'none', corner: 'none', centers: [], decor: 'mundan_curtain',
            sparkles: false, footerVisible: false, logoVisible: false,
            texts: [
                { id: 'text-0', label: 'मंत्र', labelEn: 'Mantra', text: '॥ श्री गणेशाय नमः ॥', x: 540, y: 295, size: 24, font: 'Noto Sans Devanagari', color: '#7c2d12', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'समारोह', labelEn: 'Ceremony', text: '॥ मुंडन संस्कार ॥', x: 540, y: 375, size: 68, font: 'Rozha One', color: '#7f1d1d', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'बालक नाम', labelEn: 'Child Name', text: 'चि. अधिराज', x: 540, y: 472, size: 58, font: 'Yatra One', color: '#d97706', goldGrad: false, strokeColor: '#451a03', strokeWidth: 2, shadow: 2, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'कार्यक्रम व स्थल', labelEn: 'Program & Venue', text: 'सुपुत्र: रीना मिश्रा एवं आत्म प्रकाश मिश्र\nके मुंडन संस्कार समारोह में आपको सादर आमंत्रित करते हैं।\n\n❖ कार्यक्रम ❖\nमुंडन संस्कार: 12 जुलाई 2024, प्रातः 8 बजे\nप्रीतिभोज: सायं 7 बजे से\n\nकार्यक्रम स्थल: ग्राम - बगहाँ, जिला - देवरिया\nनिमंत्रक: गुरु प्रकाश मिश्र - मो. 1234567890', x: 540, y: 830, size: 27, font: 'Mukta', color: '#3b1c0a', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' }
            ]
        },
        {
            id: 'mundan_aamantran', name: 'मुण्डन आमंत्रण पत्र', nameEn: 'Mundan Aamantran',
            sub: 'लाल-सुनहरा बॉर्डर व पिल बॉक्स', subEn: 'Red-Gold Border & Date Pill',
            icon: '📜', bg: 'from-red-900 via-amber-800 to-amber-950',
            w: 1080, h: 1350, c1: '#fbf0d4', c2: '#e5cf9c', gradType: 'radial',
            frame: 'none', corner: 'none', centers: [], decor: 'mundan_aamantran',
            sparkles: false, footerVisible: false, logoVisible: false,
            texts: [
                { id: 'text-0', label: 'शीर्षक बैनर', labelEn: 'Top Banner', text: 'मुण्डन आमंत्रण', x: 540, y: 95, size: 48, font: 'Rozha One', color: '#fef08a', goldGrad: false, strokeColor: '#450a0a', strokeWidth: 2, shadow: 4, bold: true, italic: false, align: 'center' },
                { id: 'text-1', label: 'मंत्र', labelEn: 'Mantra', text: '॥ श्री गणेशाय नमः ॥', x: 540, y: 175, size: 22, font: 'Noto Sans Devanagari', color: '#7f1d1d', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-2', label: 'अतिथि', labelEn: 'Guest Line', text: 'मान्यवर ____________________________________', x: 540, y: 365, size: 26, font: 'Mukta', color: '#451a03', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-3', label: 'मुख्य आमंत्रण', labelEn: 'Invitation', text: 'परमपिता परमेश्वर की असीम अनुकम्पा से\nअनामिका\nसुपुत्री श्रीमती आयुषी तिवारी एवं श्री अमित तिवारी का\nमुण्डन संस्कार', x: 540, y: 550, size: 32, font: 'Yatra One', color: '#7f1d1d', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-4', label: 'दिनांक', labelEn: 'Date Pill', text: 'दिनांक 20 मार्च 2026, शुक्रवार', x: 540, y: 780, size: 30, font: 'Mukta', color: '#fef08a', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 2, bold: true, italic: false, align: 'center' },
                { id: 'text-5', label: 'कार्यक्रम स्थल', labelEn: 'Venue', text: 'कार्यक्रम स्थल\nमधुर मिलन पैलेस, राजीवनगर', x: 540, y: 925, size: 30, font: 'Rozha One', color: '#7f1d1d', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' },
                { id: 'text-6', label: 'विनीत', labelEn: 'Host Footer', text: ':विनीत:\nआयुषी तिवारी - अमित तिवारी', x: 540, y: 1125, size: 26, font: 'Mukta', color: '#451a03', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false, align: 'center' }
            ]
        }
    ];

    const VISITING_TEMPLATES = [
        {
            id: 'vc_corporate', name: 'कॉर्पोरेट नेवी', nameEn: 'Corporate Navy', sub: 'नेवी ब्लू व गोल्ड प्रोफेशनल', subEn: 'Navy Blue & Gold Pro',
            icon: '💼', bg: 'from-slate-900 via-blue-950 to-slate-950',
            c1: '#1e293b', c2: '#090d16', gradType: 'linear', gradAngle: 135,
            accent: '#f59e0b', frame: 'double_gold', corner: 'art_deco', layout: 'left',
            companyColor: '#f8fafc', taglineColor: '#cbd5e1', nameColor: '#fbbf24', roleColor: '#e2e8f0', contactColor: '#cbd5e1',
            companyFont: 'Montserrat', nameFont: 'Playfair Display', bodyFont: 'Poppins', shadow: 4
        },
        {
            id: 'vc_minimal', name: 'मिनिमल एमरल्ड', nameEn: 'Minimal Emerald', sub: 'साफ़ सफेद व हरा आधुनिक', subEn: 'Clean White & Emerald',
            icon: '🪪', bg: 'from-emerald-950 via-teal-950 to-slate-900',
            c1: '#ffffff', c2: '#e2e8f0', gradType: 'linear', gradAngle: 135,
            accent: '#059669', frame: 'art_deco', corner: 'none', layout: 'split',
            companyColor: '#ffffff', taglineColor: '#d1fae5', nameColor: '#0f172a', roleColor: '#059669', contactColor: '#334155',
            companyFont: 'Poppins', nameFont: 'Montserrat', bodyFont: 'Mukta', shadow: 0
        },
        {
            id: 'vc_creative', name: 'मॉडर्न चारकोल', nameEn: 'Modern Charcoal', sub: 'डार्क चारकोल व कोरल ग्लो', subEn: 'Dark Charcoal & Coral',
            icon: '✨', bg: 'from-zinc-900 via-rose-950 to-slate-950',
            c1: '#27272a', c2: '#09090b', gradType: 'radial', gradAngle: 135,
            accent: '#f43f5e', frame: 'neon_glow', corner: 'none', layout: 'center',
            companyColor: '#ffffff', taglineColor: '#fda4af', nameColor: '#fb7185', roleColor: '#f4f4f5', contactColor: '#d4d4d8',
            companyFont: 'Cinzel', nameFont: 'Montserrat', bodyFont: 'Poppins', shadow: 8
        },
        {
            id: 'vc_royal', name: 'शाही बिज़नेस', nameEn: 'Royal Business', sub: 'मैरून व गोल्डन हेरिटेज', subEn: 'Maroon & Gold Heritage',
            icon: '🏛️', bg: 'from-red-950 via-amber-950 to-slate-950',
            c1: '#5c0a0a', c2: '#1a0404', gradType: 'radial', gradAngle: 135,
            accent: '#fbbf24', frame: 'vintage_scroll', corner: 'mandala', layout: 'left',
            companyColor: '#fef08a', taglineColor: '#fde68a', nameColor: '#ffffff', roleColor: '#fbbf24', contactColor: '#f8fafc',
            companyFont: 'Cinzel', nameFont: 'Rozha One', bodyFont: 'Mukta', shadow: 6
        }
    ];

    const FRAMES = [
        { id: 'none', name: 'कोई नहीं', nameEn: 'None', svg: '<line x1="8" y1="8" x2="32" y2="32" stroke="#64748b" stroke-width="2"/>' },
        { id: 'double_gold', name: 'डबल गोल्ड', nameEn: 'Double Gold', svg: '<rect x="5" y="5" width="30" height="30" fill="none" stroke="#fbbf24" stroke-width="2"/><rect x="9" y="9" width="22" height="22" fill="none" stroke="#fbbf24" stroke-width="1"/>' },
        { id: 'mughal_arch', name: 'शाही मेहराब', nameEn: 'Royal Arch', svg: '<path d="M6 35 V16 Q6 6 20 5 Q34 6 34 16 V35 Z" fill="none" stroke="#fbbf24" stroke-width="2"/>' },
        { id: 'marigold', name: 'गेंदा तोरण', nameEn: 'Marigold Toran', svg: '<rect x="5" y="5" width="30" height="30" fill="none" stroke="#fb923c" stroke-width="2" stroke-dasharray="3 3"/><circle cx="10" cy="8" r="2.5" fill="#facc15"/><circle cx="20" cy="8" r="2.5" fill="#fb923c"/><circle cx="30" cy="8" r="2.5" fill="#facc15"/>' },
        { id: 'art_deco', name: 'आर्ट डेको', nameEn: 'Art Deco', svg: '<path d="M10 5 H30 L35 10 V30 L30 35 H10 L5 30 V10 Z" fill="none" stroke="#fbbf24" stroke-width="2"/>' },
        { id: 'dotted_mandala', name: 'डॉटेड मंडला', nameEn: 'Dotted Mandala', svg: '<rect x="6" y="6" width="28" height="28" rx="4" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="2 4"/>' },
        { id: 'neon_glow', name: 'नियॉन ग्लो', nameEn: 'Neon Glow', svg: '<rect x="6" y="6" width="28" height="28" rx="6" fill="none" stroke="#38bdf8" stroke-width="2.5"/>' },
        { id: 'vintage_scroll', name: 'शाही स्क्रॉल', nameEn: 'Royal Scroll', svg: '<rect x="6" y="6" width="28" height="28" fill="none" stroke="#fbbf24" stroke-width="1.5"/><circle cx="6" cy="6" r="3" fill="#fbbf24"/><circle cx="34" cy="6" r="3" fill="#fbbf24"/><circle cx="6" cy="34" r="3" fill="#fbbf24"/><circle cx="34" cy="34" r="3" fill="#fbbf24"/>' },
        { id: 'rangoli', name: 'रंगोली बॉर्डर', nameEn: 'Rangoli Border', svg: '<rect x="6" y="6" width="28" height="28" fill="none" stroke="#f472b6" stroke-width="2"/><polygon points="20,3 23,6 20,9 17,6" fill="#facc15"/><polygon points="20,31 23,34 20,37 17,34" fill="#facc15"/>' },
        { id: 'ribbon_banner', name: 'रिबन बैनर', nameEn: 'Ribbon Banner', svg: '<rect x="4" y="6" width="32" height="5" fill="#fbbf24"/><rect x="4" y="29" width="32" height="5" fill="#fbbf24"/><line x1="7" y1="11" x2="7" y2="29" stroke="#fbbf24"/><line x1="33" y1="11" x2="33" y2="29" stroke="#fbbf24"/>' }
    ];

    const CORNERS = [
        { id: 'none', name: 'कोई नहीं', nameEn: 'None', svg: '<line x1="8" y1="8" x2="32" y2="32" stroke="#64748b" stroke-width="2"/>' },
        { id: 'mandala', name: 'शाही मंडला', nameEn: 'Royal Mandala', svg: '<path d="M5 5 A22 22 0 0 1 27 27" fill="none" stroke="#fbbf24" stroke-width="2"/><path d="M5 5 A14 14 0 0 1 19 19" fill="none" stroke="#fbbf24" stroke-width="2"/>' },
        { id: 'lotus', name: 'कमल पुष्प', nameEn: 'Lotus Flower', svg: '<path d="M8 28 Q10 10 28 8 Q20 20 8 28 Z" fill="#f472b6"/><circle cx="14" cy="14" r="3" fill="#facc15"/>' },
        { id: 'paisley', name: 'गोल्डन कैरी', nameEn: 'Gold Paisley', svg: '<path d="M8 8 C24 8 26 24 14 26 C8 26 8 16 14 16" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' },
        { id: 'marigold', name: 'गेंदा झूमर', nameEn: 'Marigold', svg: '<circle cx="10" cy="10" r="4" fill="#fb923c"/><circle cx="20" cy="10" r="3.5" fill="#facc15"/><circle cx="10" cy="20" r="3.5" fill="#facc15"/>' },
        { id: 'art_deco', name: 'आर्ट डेको', nameEn: 'Art Deco', svg: '<path d="M6 28 V6 H28 M11 22 V11 H22" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' },
        { id: 'swastik', name: 'शुभ स्वास्तिक', nameEn: 'Shubh Swastik', svg: '<text x="18" y="24" font-size="18" fill="#fbbf24" text-anchor="middle">卐</text>' },
        { id: 'stars', name: 'चमकते तारे', nameEn: 'Twinkling Stars', svg: '<text x="12" y="18" font-size="14" fill="#facc15">✦</text><text x="22" y="28" font-size="10" fill="#38bdf8">✦</text>' },
        { id: 'diya', name: 'कोना दीया', nameEn: 'Corner Diya', svg: '<path d="M8 24 Q18 32 28 24 Z" fill="#ea580c"/><path d="M18 10 Q22 18 18 22 Q14 18 18 10 Z" fill="#facc15"/>' },
        { id: 'floral_vine', name: 'बेल-बूटा', nameEn: 'Floral Vine', svg: '<path d="M6 30 Q8 8 30 6" fill="none" stroke="#4ade80" stroke-width="2"/><circle cx="14" cy="14" r="3" fill="#fbbf24"/><circle cx="22" cy="9" r="2.5" fill="#f472b6"/>' }
    ];

    const CENTERPIECES = [
        { id: 'none', name: 'कोई नहीं', nameEn: 'None', icon: '🚫' },
        { id: 'diwali_arch', name: 'गोल्डन आर्च', nameEn: 'Golden Arch', icon: '🏛️' },
        { id: 'three_diyas', name: '3 जलते दीये', nameEn: '3 Lit Diyas', icon: '🪔' },
        { id: 'royal_lotus', name: 'शाही कमल', nameEn: 'Royal Lotus', icon: '🪷' },
        { id: 'mandala_disc', name: 'मंडला चक्र', nameEn: 'Mandala Chakra', icon: '☸️' },
        { id: 'swastik_kalash', name: 'स्वास्तिक कलश', nameEn: 'Swastik Kalash', icon: '🏺' },
        { id: 'sunburst_aura', name: 'सूर्य आभा', nameEn: 'Sun Aura', icon: '☀️' },
        { id: 'floral_wreath', name: 'फूलों की माला', nameEn: 'Flower Garland', icon: '💐' },
        { id: 'birthday_cake', name: 'केक व गुब्बारे', nameEn: 'Cake & Balloons', icon: '🎂' },
        { id: 'holi_gulal', name: 'होली गुलाल', nameEn: 'Holi Gulal', icon: '🎨' },
        { id: 'award_trophy', name: 'सम्मान ट्रॉफी', nameEn: 'Respect Trophy', icon: '🏆' },
        { id: 'peacock_emblem', name: 'मोरपंख आभा', nameEn: 'Peacock Aura', icon: '🦚' }
    ];

    const HINDI_FONTS = [
        { family: 'Rozha One', label: 'Rozha One (रॉयल / Royal)', labelEn: 'Rozha One (Royal)' },
        { family: 'Yatra One', label: 'Yatra One (उत्सव / Festive)', labelEn: 'Yatra One (Festive)' },
        { family: 'Amita', label: 'Amita (सुलेख / Calligraphy)', labelEn: 'Amita (Calligraphy)' },
        { family: 'Kalam', label: 'Kalam (हैंडराइटिंग / Hand)', labelEn: 'Kalam (Handwriting)' },
        { family: 'Tillana', label: 'Tillana (स्टाइलिश / Stylish)', labelEn: 'Tillana (Stylish)' },
        { family: 'Laila', label: 'Laila (सॉफ्ट / Soft)', labelEn: 'Laila (Soft)' },
        { family: 'Khand', label: 'Khand (मॉडर्न / Modern)', labelEn: 'Khand (Modern)' },
        { family: 'Gotu', label: 'Gotu (क्लासिक / Classic)', labelEn: 'Gotu (Classic)' },
        { family: 'Modak', label: 'Modak (फैंसी / Bold)', labelEn: 'Modak (Bold)' },
        { family: 'Bakbak One', label: 'Bakbak One (पोस्टर / Poster)', labelEn: 'Bakbak One (Poster)' },
        { family: 'Mukta', label: 'Mukta (संतुलित / Clean)', labelEn: 'Mukta (Clean)' },
        { family: 'Noto Sans Devanagari', label: 'Noto Sans (डिफ़ॉल्ट / Clean)', labelEn: 'Noto Sans (Default)' },
        { family: 'Playfair Display', label: 'Playfair Display (Serif)', labelEn: 'Playfair Display (Serif)' },
        { family: 'Montserrat', label: 'Montserrat (Modern)', labelEn: 'Montserrat (Modern)' },
        { family: 'Cinzel', label: 'Cinzel (Royal English)', labelEn: 'Cinzel (Royal)' },
        { family: 'Great Vibes', label: 'Great Vibes (Script)', labelEn: 'Great Vibes (Script)' }
    ];

    const DEFAULT_GREETING_TEXTS = [
        { id: 'text-0', label: 'ऊपरी शीर्षक', labelEn: 'Top Title', text: 'आप सभी को', x: 540, y: 195, size: 44, font: 'Noto Sans Devanagari', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 12, bold: true, italic: false, align: 'center' },
        { id: 'text-1', label: 'मुख्य शीर्षक', labelEn: 'Main Title', text: 'दीपावली', x: 540, y: 295, size: 118, font: 'Rozha One', color: '#facc15', goldGrad: true, strokeColor: '#7c2d12', strokeWidth: 3, shadow: 22, bold: true, italic: false, align: 'center' },
        { id: 'text-2', label: 'उप-शीर्षक', labelEn: 'Subtitle', text: 'की हार्दिक शुभकामनाएं', x: 540, y: 382, size: 42, font: 'Yatra One', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' },
        { id: 'text-3', label: 'संदेश', labelEn: 'Message', text: 'इस मंगल अवसर पर आप सभी की\nमनोकामना पूरी हों', x: 540, y: 488, size: 36, font: 'Mukta', color: '#f8fafc', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' }
    ];

    // --- 2. APPLICATION STATE ---
    const state = {
        lang: 'en',
        activeTab: 'tab-theme',
        width: 1080,
        height: 1080,
        theme: 'diwali',
        themeDecor: null,
        selectedId: null,
        activeTextId: 'text-1',
        activeCenterId: 'center-0',

        visiting: {
            active: false,
            templateId: 'vc_corporate',
            layout: 'left',
            accentColor: '#f59e0b',
            company: 'APEX SOLUTIONS',
            tagline: 'Creative Design & Digital Services',
            name: 'Rajesh Sharma',
            role: 'Founder & Managing Director',
            phone: '+91 98765 43210',
            email: 'rajesh@apexsolutions.in',
            website: 'www.apexsolutions.in',
            address: '124 MG Road, Connaught Place, New Delhi'
        },

        bgMode: 'gradient', // 'transparent' | 'solid' | 'gradient'
        bgColor1: '#3b0764',
        bgColor2: '#0c0218',
        bgGradientType: 'radial',
        bgGradientAngle: 135,
        customBgImg: null,
        sparkles: { visible: true, count: 80 },

        frame: { type: 'double_gold', color: '#f59e0b', thickness: 6, inset: 32, opacity: 0.95 },
        corner: { type: 'mandala', placement: 'all', color: '#fbbf24', size: 135, opacity: 0.95 },

        centers: [
            { id: 'center-0', type: 'diwali_arch', label: 'गोल्डन आर्च', labelEn: 'Golden Arch', x: 540, y: 455, scale: 1.0, color: '#f59e0b', opacity: 1.0, glow: 15 },
            { id: 'center-1', type: 'three_diyas', label: '3 जलते दीये', labelEn: '3 Lit Diyas', x: 540, y: 695, scale: 1.0, color: '#ea580c', opacity: 1.0, glow: 18 }
        ],

        stickers: [],

        texts: DEFAULT_GREETING_TEXTS.map(t => ({ ...t })),

        footer: {
            visible: true, bgColor: '#ffffff', stripeColor: '#f97316', textColor: '#0f172a', height: 84,
            memberName: '', social1: '/AapkaNaamOnline', social2: '/AapkaOfficial', website: 'www.aapkawebsite.in', sideCredit: '@BadhaiCardStudio'
        },
        logo: { visible: true, x: 78, y: 1005, size: 94, img: null },

        photo: {
            hasPhoto: false, origCanvas: null, cutoutCanvas: null, processedCanvas: null,
            x: 855, y: 825, scale: 1.0, rotate: 0, flip: false,
            feather: 10, choke: 2, bottomFade: 15, glowEnabled: true, glowColor: '#fde047', glowSize: 14,
            brightness: 100, contrast: 105
        }
    };

    let hitBoxes = [];
    let historyStack = [];
    let redoStack = [];
    let customFrames = [];
    let customCorners = [];

    function saveHistory() {
        const snap = JSON.stringify({
            width: state.width, height: state.height, theme: state.theme, themeDecor: state.themeDecor, bgMode: state.bgMode,
            bgColor1: state.bgColor1, bgColor2: state.bgColor2, bgGradientType: state.bgGradientType, bgGradientAngle: state.bgGradientAngle,
            frame: state.frame, corner: state.corner, centers: state.centers, texts: state.texts, footer: state.footer,
            visiting: state.visiting, logo: { visible: state.logo.visible, x: state.logo.x, y: state.logo.y, size: state.logo.size }
        });
        if (historyStack[historyStack.length - 1] !== snap) {
            historyStack.push(snap);
            if (historyStack.length > 25) historyStack.shift();
            redoStack = [];
        }
    }

    function applySnapshot(snapStr) {
        const s = JSON.parse(snapStr);
        const logoImg = state.logo.img;
        Object.assign(state, s);
        if (s.logo) state.logo = { ...s.logo, img: logoImg };
        if (!state.texts.some(t => t.id === state.activeTextId)) {
            state.activeTextId = state.texts[0]?.id || null;
        }
        if (!state.centers.some(c => c.id === state.activeCenterId)) {
            state.activeCenterId = state.centers[0]?.id || null;
        }
        document.getElementById('toggleFooter').checked = !!state.footer.visible;
        document.getElementById('toggleLogo').checked = !!state.logo.visible;
        applyCanvasDimensions();
        buildVisualGrids();
        syncBgSidebarUI();
        syncVisitingUI();
        renderTextLayerPills();
        syncTextEditorUI();
        syncCenterUI();
        renderCard();
        renderMobileTabStrip();
        updateSelectedUI();
    }

    function showToast(msg, type = 'info', duration = 2800) {
        const box = document.getElementById('toastContainer');
        const el = document.createElement('div');
        const cls = {
            info: 'bg-slate-800 border-amber-500/40 text-amber-200',
            success: 'bg-emerald-950 border-emerald-500/50 text-emerald-200',
            error: 'bg-red-950 border-red-500/50 text-red-200'
        };
        el.className = `pointer-events-auto px-3.5 py-2.5 rounded-xl border shadow-xl text-[18px] sm:text-xs font-semibold transition-all duration-300 ${cls[type] || cls.info}`;
        el.textContent = msg;
        box.appendChild(el);
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, duration);
    }

    function cloneCanvas(src) {
        const c = document.createElement('canvas');
        c.width = src.width; c.height = src.height;
        c.getContext('2d').drawImage(src, 0, 0);
        return c;
    }

    // Dynamically resize canvas and keep responsive aspect ratio inside viewport
    function applyCanvasDimensions() {
        mainCanvas.width = state.width;
        mainCanvas.height = state.height;
        const aspect = state.width / state.height;
        canvasFrameBox.style.aspectRatio = `${state.width} / ${state.height}`;
        canvasFrameBox.style.width = `min(100%, 620px, calc((var(--stage-h, 68vh) - 20px) * ${aspect}))`;
        canvasFrameBox.style.maxWidth = '100%';
        canvasFrameBox.style.height = 'auto';
        updateMetaBadge();
    }

    function updateMetaBadge() {
        const modeLabel = state.customBgImg ? 'Custom Image' : state.bgMode === 'transparent' ? 'Transparent BG' : state.bgMode === 'solid' ? 'Solid BG' : 'Gradient BG';
        document.getElementById('canvasMetaBadge').textContent = `${state.width} × ${state.height} | ${modeLabel}`;
    }

    // =========================================================================
    // 3. PROCEDURAL DRAWING (FULLY RESPONSIVE TO state.width & state.height)
    // =========================================================================
    function drawBackground() {
        const W = state.width, H = state.height;

        if (state.customBgImg) {
            const img = state.customBgImg;
            const s = Math.max(W / img.width, H / img.height);
            const dw = img.width * s, dh = img.height * s;
            ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.fillRect(0, 0, W, H);
            return;
        }

        // TRUE TRANSPARENT BACKGROUND
        if (state.bgMode === 'transparent') {
            return; // Leave canvas pixels completely transparent!
        }

        if (state.bgMode === 'solid') {
            ctx.fillStyle = state.bgColor1;
            ctx.fillRect(0, 0, W, H);
        } else {
            let g;
            if (state.bgGradientType === 'radial') {
                g = ctx.createRadialGradient(W * 0.5, H * 0.4, Math.min(W, H) * 0.05, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
            } else {
                const rad = ((state.bgGradientAngle - 90) * Math.PI) / 180;
                const cx = W / 2, cy = H / 2, len = Math.hypot(W, H) / 2;
                g = ctx.createLinearGradient(cx - Math.cos(rad) * len, cy - Math.sin(rad) * len, cx + Math.cos(rad) * len, cy + Math.sin(rad) * len);
            }
            g.addColorStop(0, state.bgColor1);
            g.addColorStop(1, state.bgColor2);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, W, H);
        }

        if (state.sparkles.visible) {
            let seed = 101;
            const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
            ctx.save();
            for (let i = 0; i < state.sparkles.count; i++) {
                ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
                ctx.globalAlpha = 0.2 + rand() * 0.75;
                ctx.beginPath();
                ctx.arc(rand() * W, rand() * (H * 0.88), 1 + rand() * 3.2, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    function drawCardFrame() {
        const f = state.frame;
        if (f.type === 'none') return;
        const W = state.width, H = state.height;
        const pad = f.inset;
        const botH = state.footer.visible ? state.footer.height : 0;
        const fw = W - pad * 2;
        const fh = H - botH - pad * 2;
        const x = pad, y = pad;

        ctx.save();
        ctx.globalAlpha = f.opacity;

        if (f.type.startsWith('custom-frame-')) {
            const cf = customFrames.find(item => item.id === f.type);
            if (cf && cf.img) ctx.drawImage(cf.img, x, y, fw, fh);
            ctx.restore();
            return;
        }

        ctx.strokeStyle = f.color;
        ctx.fillStyle = f.color;
        ctx.lineWidth = f.thickness;

        if (f.type === 'double_gold') {
            ctx.strokeRect(x, y, fw, fh);
            ctx.lineWidth = Math.max(2, f.thickness * 0.45);
            ctx.strokeRect(x + 14, y + 14, fw - 28, fh - 28);
        } else if (f.type === 'mughal_arch') {
            ctx.beginPath();
            ctx.moveTo(x, y + fh);
            ctx.lineTo(x, y + Math.min(210, fh * 0.25));
            ctx.quadraticCurveTo(x, y + 60, x + fw * 0.3, y + 40);
            ctx.quadraticCurveTo(W / 2, y - 10, W / 2, y - 10);
            ctx.quadraticCurveTo(W / 2, y - 10, x + fw * 0.7, y + 40);
            ctx.quadraticCurveTo(x + fw, y + 60, x + fw, y + Math.min(210, fh * 0.25));
            ctx.lineTo(x + fw, y + fh);
            ctx.closePath();
            ctx.stroke();
        } else if (f.type === 'marigold') {
            ctx.strokeRect(x, y, fw, fh);
            for (let i = x + 20; i <= x + fw - 20; i += 44) {
                ctx.fillStyle = (Math.floor(i / 44) % 2 === 0) ? '#f97316' : '#facc15';
                ctx.beginPath(); ctx.arc(i, y, 13, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(i, y + fh, 13, 0, Math.PI * 2); ctx.fill();
            }
            for (let j = y + 36; j <= y + fh - 36; j += 44) {
                ctx.fillStyle = (Math.floor(j / 44) % 2 === 0) ? '#facc15' : '#f97316';
                ctx.beginPath(); ctx.arc(x, j, 11, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(x + fw, j, 11, 0, Math.PI * 2); ctx.fill();
            }
        } else if (f.type === 'art_deco') {
            const c = 45;
            ctx.beginPath();
            ctx.moveTo(x + c, y); ctx.lineTo(x + fw - c, y); ctx.lineTo(x + fw, y + c);
            ctx.lineTo(x + fw, y + fh - c); ctx.lineTo(x + fw - c, y + fh); ctx.lineTo(x + c, y + fh);
            ctx.lineTo(x, y + fh - c); ctx.lineTo(x, y + c); ctx.closePath();
            ctx.stroke();
            ctx.lineWidth = Math.max(2, f.thickness * 0.4);
            ctx.strokeRect(x + 16, y + 16, fw - 32, fh - 32);
        } else if (f.type === 'dotted_mandala') {
            ctx.setLineDash([4, 18]); ctx.lineCap = 'round'; ctx.lineWidth = f.thickness * 1.6;
            ctx.strokeRect(x, y, fw, fh);
            ctx.setLineDash([]); ctx.lineWidth = 2.5;
            ctx.strokeRect(x + 18, y + 18, fw - 36, fh - 36);
        } else if (f.type === 'neon_glow') {
            ctx.shadowColor = f.color; ctx.shadowBlur = 28;
            ctx.beginPath(); ctx.roundRect(x, y, fw, fh, 36); ctx.stroke();
        } else if (f.type === 'vintage_scroll') {
            ctx.strokeRect(x, y, fw, fh);
            [[x, y], [x + fw, y], [x, y + fh], [x + fw, y + fh]].forEach(([cx, cy]) => {
                ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.lineWidth = 2.5; ctx.stroke();
            });
        } else if (f.type === 'rangoli') {
            ctx.strokeRect(x, y, fw, fh);
            for (let i = x + 30; i < x + fw; i += 60) {
                ctx.beginPath(); ctx.moveTo(i, y - 12); ctx.lineTo(i + 12, y); ctx.lineTo(i, y + 12); ctx.lineTo(i - 12, y); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(i, y + fh - 12); ctx.lineTo(i + 12, y + fh); ctx.lineTo(i, y + fh + 12); ctx.lineTo(i - 12, y + fh); ctx.closePath(); ctx.fill();
            }
        } else if (f.type === 'ribbon_banner') {
            ctx.fillRect(x, y, fw, 20); ctx.fillRect(x, y + fh - 20, fw, 20);
            ctx.lineWidth = 3; ctx.strokeRect(x + 12, y + 26, fw - 24, fh - 52);
        }
        ctx.restore();
    }

    function drawSingleCorner(type, size, color) {
        if (type.startsWith('custom-corner-')) {
            const cc = customCorners.find(item => item.id === type);
            if (cc && cc.img) ctx.drawImage(cc.img, 0, 0, size, size);
            return;
        }
        ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 4;
        if (type === 'mandala') {
            for (let r = size * 0.35; r <= size; r += size * 0.22) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI / 2); ctx.stroke(); }
            for (let a = 0; a <= Math.PI / 2; a += Math.PI / 10) { ctx.beginPath(); ctx.arc(Math.cos(a) * size, Math.sin(a) * size, 7, 0, Math.PI * 2); ctx.fill(); }
        } else if (type === 'lotus') {
            for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 8 + 0.1); ctx.beginPath(); ctx.ellipse(size * 0.45, 0, size * 0.4, size * 0.14, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
            ctx.beginPath(); ctx.arc(16, 16, 12, 0, Math.PI * 2); ctx.fill();
        } else if (type === 'paisley') {
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(size * 1.1, 0, size * 0.9, size * 0.9, size * 0.3, size * 0.8); ctx.bezierCurveTo(0, size * 0.7, 0, size * 0.2, size * 0.35, size * 0.35); ctx.stroke();
            ctx.beginPath(); ctx.arc(size * 0.42, size * 0.42, 9, 0, Math.PI * 2); ctx.fill();
        } else if (type === 'marigold') {
            const pts = [[20, 20, 20], [65, 18, 17], [105, 18, 14], [18, 65, 17], [18, 105, 14]];
            pts.forEach(([px, py, pr], idx) => { ctx.fillStyle = idx % 2 === 0 ? '#f97316' : '#facc15'; ctx.beginPath(); ctx.arc(px * (size / 135), py * (size / 135), pr * (size / 135), 0, Math.PI * 2); ctx.fill(); });
        } else if (type === 'art_deco') {
            ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, size); ctx.lineTo(0, 0); ctx.lineTo(size, 0); ctx.stroke();
            ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, size * 0.75); ctx.lineTo(18, 18); ctx.lineTo(size * 0.75, 18); ctx.stroke();
        } else if (type === 'swastik') {
            ctx.font = `700 ${size * 0.55}px "Noto Sans Devanagari", sans-serif`; ctx.fillText('卐', size * 0.15, size * 0.62);
        } else if (type === 'stars') {
            ctx.font = `${size * 0.42}px sans-serif`; ctx.fillText('✦', size * 0.1, size * 0.45);
            ctx.font = `${size * 0.25}px sans-serif`; ctx.fillText('✦', size * 0.55, size * 0.3); ctx.fillText('✦', size * 0.25, size * 0.78);
        } else if (type === 'diya') {
            ctx.save(); ctx.translate(size * 0.48, size * 0.58); ctx.scale(size / 260, size / 260); drawSingleDiyaVector(0, 0, 1); ctx.restore();
        } else if (type === 'floral_vine') {
            ctx.beginPath(); ctx.moveTo(0, size); ctx.quadraticCurveTo(10, 10, size, 0); ctx.stroke();
            ctx.beginPath(); ctx.arc(size * 0.35, size * 0.35, 11, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(size * 0.68, size * 0.12, 8, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(size * 0.12, size * 0.68, 8, 0, Math.PI * 2); ctx.fill();
        }
    }

    function drawCardCorners() {
        const c = state.corner;
        if (c.type === 'none') return;
        const W = state.width, H = state.height;
        const pad = state.frame.type !== 'none' ? state.frame.inset + 8 : 26;
        const botY = H - (state.footer.visible ? state.footer.height : 0) - pad;
        const corners = [];
        if (c.placement === 'all' || c.placement === 'top') corners.push([pad, pad, 1, 1], [W - pad, pad, -1, 1]);
        if (c.placement === 'all' || c.placement === 'bottom') corners.push([pad, botY, 1, -1], [W - pad, botY, -1, -1]);
        corners.forEach(([cx, cy, sx, sy]) => {
            ctx.save(); ctx.globalAlpha = c.opacity; ctx.translate(cx, cy); ctx.scale(sx, sy);
            drawSingleCorner(c.type, c.size, c.color); ctx.restore();
        });
    }

    function drawSingleDiyaVector(cx, cy, s) {
        ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
        const glow = ctx.createRadialGradient(0, -60, 8, 0, -60, 130);
        glow.addColorStop(0, 'rgba(255,235,120,0.78)'); glow.addColorStop(0.5, 'rgba(255,140,0,0.3)'); glow.addColorStop(1, 'rgba(255,100,0,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, -60, 130, 0, Math.PI * 2); ctx.fill();

        const bowl = ctx.createLinearGradient(-110, 0, 110, 75);
        bowl.addColorStop(0, '#9a3412'); bowl.addColorStop(0.4, '#ea580c'); bowl.addColorStop(1, '#431407');
        ctx.fillStyle = bowl; ctx.beginPath(); ctx.moveTo(-112, 0); ctx.quadraticCurveTo(-92, 86, 0, 90); ctx.quadraticCurveTo(92, 86, 112, 0); ctx.closePath(); ctx.fill();

        ctx.fillStyle = '#3b0764'; ctx.beginPath(); ctx.ellipse(0, 0, 112, 32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.ellipse(0, 4, 95, 22, 0, 0, Math.PI * 2); ctx.fill();

        const flame = ctx.createLinearGradient(0, -125, 0, 10);
        flame.addColorStop(0, '#ff6a00'); flame.addColorStop(0.5, '#fb923c'); flame.addColorStop(1, '#fef08a');
        ctx.fillStyle = flame; ctx.beginPath(); ctx.moveTo(0, -125); ctx.bezierCurveTo(32, -65, 26, -5, 0, 8); ctx.bezierCurveTo(-26, -5, -32, -65, 0, -125); ctx.fill();

        ctx.fillStyle = '#fffbeb'; ctx.beginPath(); ctx.moveTo(0, -80); ctx.bezierCurveTo(14, -38, 13, -5, 0, 4); ctx.bezierCurveTo(-13, -5, -14, -38, 0, -80); ctx.fill();
        ctx.restore();
    }

    function drawCenterpieces() {
        state.centers.forEach(item => {
            if (item.type === 'none') return;
            ctx.save(); ctx.globalAlpha = item.opacity; ctx.translate(item.x, item.y); ctx.scale(item.scale, item.scale);
            if (item.glow > 0) { ctx.shadowColor = item.color; ctx.shadowBlur = item.glow * 1.5; }
            let bw = 420, bh = 360;

            if (item.type === 'diwali_arch') {
                const r = 340;
                for (let i = 0; i < 34; i++) {
                    const ang = (Math.PI * 0.84) + (i / 33) * (Math.PI * 1.32);
                    ctx.fillStyle = item.color; ctx.beginPath(); ctx.arc(Math.cos(ang) * (r + 30), Math.sin(ang) * (r + 30), 12, 0, Math.PI * 2); ctx.fill();
                }
                ctx.strokeStyle = item.color; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * 0.82, Math.PI * 2.18); ctx.stroke();
                ctx.strokeStyle = 'rgba(255,251,235,0.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, r - 14, Math.PI * 0.84, Math.PI * 2.16); ctx.stroke();
                bw = 740; bh = 620;
            } else if (item.type === 'three_diyas') {
                drawSingleDiyaVector(-195, -45, 0.85); drawSingleDiyaVector(195, -45, 0.85); drawSingleDiyaVector(0, 15, 1.15);
                bw = 600; bh = 260;
            } else if (item.type === 'royal_lotus') {
                ctx.strokeStyle = item.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI * 2); ctx.stroke();
                ctx.font = '150px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🪷', 0, 10);
                bw = 300; bh = 300;
            } else if (item.type === 'mandala_disc') {
                ctx.strokeStyle = item.color; ctx.lineWidth = 3;
                for (let r = 60; r <= 240; r += 45) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); }
                for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) { ctx.beginPath(); ctx.moveTo(Math.cos(a) * 60, Math.sin(a) * 60); ctx.lineTo(Math.cos(a) * 240, Math.sin(a) * 240); ctx.stroke(); }
                bw = 500; bh = 500;
            } else if (item.type === 'swastik_kalash') {
                ctx.strokeStyle = item.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-180, 0); ctx.lineTo(-55, 0); ctx.moveTo(55, 0); ctx.lineTo(180, 0); ctx.stroke();
                ctx.fillStyle = item.color; ctx.font = '700 84px "Noto Sans Devanagari"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('卐', 0, 6);
                bw = 380; bh = 120;
            } else if (item.type === 'sunburst_aura') {
                ctx.strokeStyle = item.color; ctx.lineWidth = 4;
                for (let a = 0; a < Math.PI * 2; a += Math.PI / 16) { ctx.beginPath(); ctx.moveTo(Math.cos(a) * 80, Math.sin(a) * 80); ctx.lineTo(Math.cos(a) * 260, Math.sin(a) * 260); ctx.stroke(); }
                bw = 520; bh = 520;
            } else if (item.type === 'floral_wreath') {
                for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) { ctx.fillStyle = (Math.round(a * 10) % 2 === 0) ? '#f97316' : '#facc15'; ctx.beginPath(); ctx.arc(Math.cos(a) * 250, Math.sin(a) * 250, 18, 0, Math.PI * 2); ctx.fill(); }
                bw = 540; bh = 540;
            } else if (item.type === 'birthday_cake') {
                ctx.font = '155px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🎂', 0, 15);
                ctx.font = '85px sans-serif'; ctx.fillText('🎈', -150, -50); ctx.fillText('🎈', 150, -50);
                bw = 420; bh = 240;
            } else if (item.type === 'holi_gulal') {
                [['#ec4899', -120, -20], ['#facc15', 120, -20], ['#22d3ee', 0, 40], ['#a3e635', -70, 70]].forEach(([col, gx, gy]) => {
                    const rg = ctx.createRadialGradient(gx, gy, 10, gx, gy, 110); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)');
                    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, gy, 110, 0, Math.PI * 2); ctx.fill();
                });
                bw = 440; bh = 260;
            } else if (item.type === 'award_trophy') {
                ctx.font = '160px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🏆', 0, 10); bw = 240; bh = 240;
            } else if (item.type === 'peacock_emblem') {
                ctx.font = '150px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🦚', 0, 10); bw = 240; bh = 240;
            }
            ctx.restore();
            const cLabel = state.lang === 'en' && item.labelEn ? item.labelEn : item.label;
            hitBoxes.push({ id: item.id, label: cLabel, x: item.x - (bw * item.scale) / 2, y: item.y - (bh * item.scale) / 2, w: bw * item.scale, h: bh * item.scale });
        });
    }

    function drawStickers() {
        state.stickers.forEach((st, i) => {
            const w = 180 * st.scale, h = (st.img.height / st.img.width) * w;
            ctx.drawImage(st.img, st.x - w / 2, st.y - h / 2, w, h);
            hitBoxes.push({ id: st.id, label: state.lang === 'en' ? `Sticker ${i + 1}` : `स्टिकर ${i + 1}`, x: st.x - w / 2, y: st.y - h / 2, w, h });
        });
    }

    function applyTextCase(str, mode) {
        if (mode === 'upper') return str.toUpperCase();
        if (mode === 'lower') return str.toLowerCase();
        if (mode === 'title') return str.replace(/\b\w/g, ch => ch.toUpperCase());
        return str;
    }

    function drawTexts() {
        state.texts.forEach(t => {
            ctx.save();
            const align = t.align || 'center';
            ctx.textAlign = align; ctx.textBaseline = 'middle';
            ctx.font = `${t.italic ? 'italic' : 'normal'} ${t.bold ? '800' : '400'} ${t.size}px "${t.font}", "Noto Sans Devanagari", sans-serif`;
            if (t.letterSpacing && 'letterSpacing' in ctx) ctx.letterSpacing = `${t.letterSpacing}px`;
            ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = t.shadow;

            const displayStr = applyTextCase(t.text, t.textCase);
            const lines = displayStr.split('\n'), lineH = t.size * 1.26, totalH = lines.length * lineH;
            let maxW = 70;
            lines.forEach((line, i) => {
                const ly = t.y - totalH / 2 + lineH * (i + 0.5);
                const mw = ctx.measureText(line).width; if (mw > maxW) maxW = mw;
                if (t.strokeWidth > 0) { ctx.strokeStyle = t.strokeColor; ctx.lineWidth = t.strokeWidth * 2; ctx.lineJoin = 'round'; ctx.strokeText(line, t.x, ly); }
                if (t.goldGrad) {
                    const gg = ctx.createLinearGradient(t.x, ly - t.size / 2, t.x, ly + t.size / 2);
                    gg.addColorStop(0, '#fef08a'); gg.addColorStop(0.5, '#f59e0b'); gg.addColorStop(1, '#fde047');
                    ctx.fillStyle = gg;
                } else ctx.fillStyle = t.color;
                ctx.fillText(line, t.x, ly);

                if ((t.underline || t.strike) && mw > 0) {
                    const lineStart = align === 'left' ? t.x : align === 'right' ? t.x - mw : t.x - mw / 2;
                    ctx.save();
                    ctx.strokeStyle = t.goldGrad ? '#fbbf24' : t.color;
                    ctx.lineWidth = Math.max(2, t.size * 0.06);
                    if (t.underline) {
                        const uy = ly + t.size * 0.42;
                        ctx.beginPath(); ctx.moveTo(lineStart, uy); ctx.lineTo(lineStart + mw, uy); ctx.stroke();
                    }
                    if (t.strike) {
                        const sy = ly + t.size * 0.04;
                        ctx.beginPath(); ctx.moveTo(lineStart, sy); ctx.lineTo(lineStart + mw, sy); ctx.stroke();
                    }
                    ctx.restore();
                }
            });
            ctx.restore();
            const bx = align === 'left' ? t.x - 14 : align === 'right' ? t.x - maxW - 14 : t.x - maxW / 2 - 14;
            const tLabel = state.lang === 'en' && t.labelEn ? t.labelEn : t.label;
            hitBoxes.push({ id: t.id, label: tLabel, x: bx, y: t.y - totalH / 2 - 8, w: maxW + 28, h: totalH + 16 });
        });
    }

    function drawFooterAndLogo() {
        const W = state.width, H = state.height, f = state.footer;
        if (f.visible) {
            const barY = H - f.height;
            ctx.save();
            ctx.fillStyle = f.bgColor; ctx.fillRect(0, barY, W, f.height);
            ctx.fillStyle = f.stripeColor; ctx.fillRect(0, barY, W, 7);

            const startX = state.logo.visible ? Math.max(142, state.logo.x + state.logo.size / 2 + 22) : 32;
            ctx.fillStyle = f.textColor; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            if (f.memberName) {
                ctx.font = '800 24px "Noto Sans Devanagari", sans-serif'; ctx.fillText(f.memberName, startX, barY + f.height * 0.34);
                ctx.font = '600 18px "Mukta", sans-serif'; ctx.fillText([f.social1, f.social2, f.website].filter(Boolean).join('  •  '), startX, barY + f.height * 0.72);
            } else {
                ctx.font = '700 21px "Mukta", sans-serif'; ctx.fillText([f.social1, f.social2, f.website].filter(Boolean).join('   •   '), startX, barY + f.height / 2 + 3);
            }
            if (f.sideCredit) {
                ctx.save(); ctx.translate(W - 16, barY - 22); ctx.rotate(-Math.PI / 2);
                ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.font = '600 16px sans-serif'; ctx.fillText(f.sideCredit, 0, 0); ctx.restore();
            }
            ctx.restore();
        }
        const l = state.logo;
        if (l.visible) {
            const s = l.size, lx = l.x - s / 2, ly = l.y - s / 2;
            ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 10;
            ctx.fillStyle = state.visiting.active ? state.visiting.accentColor : '#f97316';
            ctx.beginPath(); ctx.roundRect(lx, ly, s, s, 16); ctx.fill(); ctx.restore();
            if (l.img) {
                ctx.save(); ctx.beginPath(); ctx.roundRect(lx + 4, ly + 4, s - 8, s - 8, 12); ctx.clip();
                ctx.drawImage(l.img, lx + 4, ly + 4, s - 8, s - 8); ctx.restore();
            } else {
                ctx.save(); ctx.font = `${s * 0.56}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🪷', l.x, l.y + 2); ctx.restore();
            }
            hitBoxes.push({ id: 'logo', label: state.lang === 'en' ? 'Logo' : 'लोगो', x: lx, y: ly, w: s, h: s });
        }
    }

    function drawUserPortrait() {
        const p = state.photo;
        if (!p.hasPhoto || !p.processedCanvas) return;
        const img = p.processedCanvas;
        const drawH = 470 * p.scale, drawW = drawH * (img.width / img.height);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rotate * Math.PI) / 180);
        if (p.flip) ctx.scale(-1, 1);
        ctx.filter = `brightness(${p.brightness}%) contrast(${p.contrast}%)`;
        if (p.glowEnabled && p.glowSize > 0) { ctx.shadowColor = p.glowColor; ctx.shadowBlur = p.glowSize * 1.6; }
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
        hitBoxes.push({ id: 'photo', label: state.lang === 'en' ? 'User Photo' : 'यूजर फोटो', x: p.x - drawW / 2, y: p.y - drawH / 2, w: drawW, h: drawH });
    }

    function drawVisitingDecorations() {
        if (!state.visiting.active) return;
        const W = state.width, H = state.height;
        const accent = state.visiting.accentColor || '#f59e0b';
        const lay = state.visiting.layout || 'left';
        ctx.save();
        if (lay === 'split') {
            const panelW = Math.round(W * 0.37);
            const tpl = VISITING_TEMPLATES.find(v => v.id === state.visiting.templateId);
            ctx.fillStyle = tpl && tpl.id === 'vc_minimal' ? accent : 'rgba(15, 23, 42, 0.72)';
            ctx.fillRect(0, 0, panelW, H);
            ctx.fillStyle = accent;
            ctx.fillRect(panelW - 4, 0, 6, H);
        } else if (lay === 'left') {
            ctx.fillStyle = accent;
            ctx.fillRect(46, 68, 8, H - 136);
            ctx.globalAlpha = 0.75;
            ctx.fillRect(82, Math.round(H * 0.6), Math.round(W * 0.42), 3);
        } else if (lay === 'center') {
            ctx.fillStyle = accent;
            ctx.fillRect(Math.round(W / 2 - 130), Math.round(H * 0.42), 260, 3);
            ctx.fillRect(0, H - 12, W, 12);
        }
        ctx.restore();
    }

    function drawThemeDecorations() {
        const d = state.themeDecor;
        if (!d || state.visiting.active) return;
        const W = state.width, H = state.height;
        ctx.save();

        if (d === 'birthday_thanks') {
            // Colorful confetti dots
            const cols = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899'];
            for (let i = 0; i < 42; i++) {
                ctx.fillStyle = cols[i % cols.length];
                ctx.globalAlpha = 0.72;
                const x = (i * 197) % W;
                const y = (i * 263) % H;
                if (x < 170 || x > W - 170 || y < 140 || y > H - 250) {
                    ctx.beginPath(); ctx.arc(x, y, 5 + (i % 6), 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.globalAlpha = 1;
            // Top balloons
            ctx.font = '135px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('🎈', 95, 130); ctx.fillText('🎈', W - 95, 120);
            ctx.font = '105px sans-serif'; ctx.fillText('🎈', W - 55, 225);
            // Red curved ribbon banner behind text-2
            const rw = W * 0.88, rx = (W - rw) / 2, ry = 435, rh = 140;
            const rg = ctx.createLinearGradient(rx, ry, rx + rw, ry);
            rg.addColorStop(0, '#991b1b'); rg.addColorStop(0.5, '#dc2626'); rg.addColorStop(1, '#991b1b');
            ctx.fillStyle = rg;
            ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 16;
            ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 22); ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3;
            ctx.strokeRect(rx + 8, ry + 8, rw - 16, rh - 16);
            // Bottom flowers, cake & gifts
            ctx.font = '145px sans-serif'; ctx.fillText('💐', 135, H - 300);
            ctx.font = '210px sans-serif'; ctx.fillText('🎂', 270, H - 140);
            ctx.font = '165px sans-serif'; ctx.fillText('🎁', W - 210, H - 145);
            ctx.font = '125px sans-serif'; ctx.fillText('🎁', W - 380, H - 115);
        } else if (d === 'floral_rose_frame') {
            // Burgundy + silver outer swirl border
            ctx.strokeStyle = '#881337'; ctx.lineWidth = 7;
            ctx.strokeRect(72, 65, W - 144, H - 130);
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
            ctx.strokeRect(86, 79, W - 172, H - 158);
            // Pink rose clusters at top-right & bottom-left
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.font = '150px sans-serif'; ctx.fillText('🌹', W - 135, 135);
            ctx.font = '125px sans-serif'; ctx.fillText('🌺', W - 255, 105); ctx.fillText('🌷', W - 105, 265);
            ctx.font = '150px sans-serif'; ctx.fillText('🌹', 135, H - 135);
            ctx.font = '125px sans-serif'; ctx.fillText('🌺', 255, H - 105); ctx.fillText('🌷', 105, H - 265);
        } else if (d === 'wedding_save_date') {
            ctx.strokeStyle = '#b48a48'; ctx.lineWidth = 2.5;
            ctx.strokeRect(48, 48, W - 96, H - 96);
            ctx.lineWidth = 1.2;
            ctx.strokeRect(62, 62, W - 124, H - 124);
            // Gold sketch floral accents & ornamental divider
            ctx.fillStyle = '#b48a48'; ctx.font = '96px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.globalAlpha = 0.72;
            ctx.fillText('❀', 145, 135); ctx.fillText('✿', 240, 105);
            ctx.fillText('❀', W - 145, H - 135); ctx.fillText('✿', 145, H - 135);
            ctx.globalAlpha = 1;
            ctx.beginPath(); ctx.moveTo(W / 2 - 180, 675); ctx.lineTo(W / 2 - 25, 675); ctx.moveTo(W / 2 + 25, 675); ctx.lineTo(W / 2 + 180, 675); ctx.stroke();
            ctx.font = '28px sans-serif'; ctx.fillText('❖', W / 2, 675);
        } else if (d === 'wedding_royal_maroon') {
            // Golden floral toran & hanging bead garlands
            ctx.strokeStyle = '#fbbf24'; ctx.fillStyle = '#fbbf24'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(150, 0); ctx.quadraticCurveTo(W / 2, 165, W - 150, 0); ctx.stroke();
            for (let t = 0.1; t <= 0.9; t += 0.08) {
                const bx = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * (W / 2) + t * t * (W - 150);
                const by = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 165 + t * t * 0;
                ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2); ctx.fill();
            }
            [65, 125, 185, W - 65, W - 125, W - 185].forEach((gx, idx) => {
                const gh = 260 + (idx % 3) * 70;
                ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, gh); ctx.stroke();
                for (let y = 30; y <= gh; y += 36) { ctx.beginPath(); ctx.arc(gx, y, 6, 0, Math.PI * 2); ctx.fill(); }
            });
            // Ganesh emblem & bottom golden arch
            ctx.font = '86px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('🕉️', W / 2, 200);
            ctx.beginPath(); ctx.arc(W / 2, H + 40, 260, Math.PI, 0); ctx.fill();
            ctx.fillStyle = '#fde68a'; ctx.font = '64px sans-serif'; ctx.fillText('🪷', W / 2, H - 70);
        } else if (d === 'mundan_curtain') {
            // Ornate red & gold draped curtain arch
            ctx.fillStyle = '#7f1d1d';
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 470);
            ctx.quadraticCurveTo(W - 95, 210, W / 2, 130);
            ctx.quadraticCurveTo(95, 210, 0, 470); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 10;
            ctx.beginPath(); ctx.moveTo(45, 480); ctx.quadraticCurveTo(105, 205, W / 2, 130); ctx.quadraticCurveTo(W - 105, 205, W - 45, 480); ctx.stroke();
            // Side golden pillars & bottom kalash
            ctx.fillStyle = '#b45309'; ctx.fillRect(32, 460, 26, H - 500); ctx.fillRect(W - 58, 460, 26, H - 500);
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.font = '96px sans-serif'; ctx.fillText('🛕', W / 2, 175);
            ctx.font = '120px sans-serif'; ctx.fillText('🏺', 105, H - 110); ctx.fillText('🏺', W - 105, H - 110);
            ctx.font = '74px sans-serif'; ctx.fillText('🌿', 105, H - 190); ctx.fillText('🌿', W - 105, H - 190);
        } else if (d === 'mundan_aamantran') {
            // Red & gold ornamental border + top header banner + date pill + venue box
            ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 12; ctx.strokeRect(36, 36, W - 72, H - 72);
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.strokeRect(52, 52, W - 104, H - 104);
            // Top red banner
            ctx.fillStyle = '#991b1b'; ctx.beginPath(); ctx.roundRect(W / 2 - 280, 48, 560, 92, 40); ctx.fill();
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.stroke();
            // Corner swastik & kalash
            ctx.fillStyle = '#991b1b'; ctx.font = '700 44px "Noto Sans Devanagari"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('卐', 105, 115); ctx.fillText('卐', W - 105, 115);
            ctx.font = '82px sans-serif'; ctx.fillText('🛕', W / 2, 255);
            // Date pill
            ctx.fillStyle = '#991b1b'; ctx.beginPath(); ctx.roundRect(W / 2 - 270, 742, 540, 74, 36); ctx.fill();
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.stroke();
            // Venue bordered box
            ctx.fillStyle = 'rgba(251, 191, 36, 0.22)'; ctx.beginPath(); ctx.roundRect(145, 845, W - 290, 155, 22); ctx.fill();
            ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 3; ctx.stroke();
        }
        ctx.restore();
    }

    function renderCard(forExport = false) {
        hitBoxes = [];
        ctx.clearRect(0, 0, state.width, state.height);
        drawBackground();
        drawThemeDecorations();
        drawVisitingDecorations();
        drawCardFrame();
        drawCardCorners();
        drawCenterpieces();
        drawStickers();
        drawTexts();
        drawFooterAndLogo();
        drawUserPortrait();

        if (!forExport && state.selectedId) {
            const box = hitBoxes.find(b => b.id === state.selectedId);
            if (box) {
                ctx.save();
                ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.setLineDash([10, 6]);
                ctx.strokeRect(box.x, box.y, box.w, box.h); ctx.setLineDash([]);
                ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(box.x + box.w, box.y + box.h, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.restore();
            }
        }
    }

    // =========================================================================
    // 4. "+" NEW CARD MODAL LOGIC
    // =========================================================================
    const newCardModal = document.getElementById('newCardModal');
    let modalSize = { id: 'sq', w: 1080, h: 1080 };

    function updateModalPreview() {
        const bgMode = document.querySelector('input[name="newBgMode"]:checked').value;
        const w = modalSize.id === 'custom' ? Math.max(200, Math.min(2500, parseInt(document.getElementById('newCustomW').value, 10) || 1080)) : modalSize.w;
        const h = modalSize.id === 'custom' ? Math.max(200, Math.min(2500, parseInt(document.getElementById('newCustomH').value, 10) || 1080)) : modalSize.h;

        // Toggle visibility of BG controls
        document.getElementById('newBgTransparentInfo').classList.toggle('hidden', bgMode !== 'transparent');
        document.getElementById('newBgSolidControls').classList.toggle('hidden', bgMode !== 'solid');
        document.getElementById('newBgGradientControls').classList.toggle('hidden', bgMode !== 'gradient');

        // Size the miniature preview box proportionally
        const prev = document.getElementById('newCardPreviewBox');
        const maxBox = 175;
        if (w >= h) {
            prev.style.width = `${maxBox}px`;
            prev.style.height = `${Math.max(60, Math.round(maxBox * (h / w)))}px`;
        } else {
            prev.style.height = `${maxBox}px`;
            prev.style.width = `${Math.max(60, Math.round(maxBox * (w / h)))}px`;
        }

        // Apply live BG preview
        if (bgMode === 'transparent') {
            prev.style.background = '';
            prev.classList.add('checkerboard');
        } else if (bgMode === 'solid') {
            prev.classList.remove('checkerboard');
            prev.style.background = document.getElementById('newSolidColor').value;
        } else {
            prev.classList.remove('checkerboard');
            const c1 = document.getElementById('newGradColor1').value;
            const c2 = document.getElementById('newGradColor2').value;
            const type = document.getElementById('newGradType').value;
            const ang = document.getElementById('newGradAngle').value;
            prev.style.background = type === 'radial' ? `radial-gradient(circle, ${c1}, ${c2})` : `linear-gradient(${ang}deg, ${c1}, ${c2})`;
        }

        document.getElementById('newPreviewText').textContent = `${w} × ${h}`;
    }

    function buildNewCardModalControls() {
        // Size Preset Buttons
        const sGrid = document.getElementById('sizePresetGrid');
        sGrid.innerHTML = '';
        SIZE_PRESETS.forEach(sp => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `size-preset-btn p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 flex flex-col items-center gap-1 transition cursor-pointer ${sp.id === modalSize.id ? 'tpl-btn-active' : ''}`;
            btn.innerHTML = `<div class="h-7 flex items-center justify-center"><div class="border-2 border-amber-400/80 rounded-sm bg-amber-400/10" style="width:${sp.iconW}px;height:${sp.iconH}px"></div></div><div class="text-[11px] font-bold text-slate-100 leading-tight">${state.lang === 'en' ? sp.nameEn : sp.name}</div><div class="text-[10px] text-slate-400">${sp.ratio === 'Custom' ? (state.lang === 'en' ? 'Custom px' : 'कस्टम px') : `${sp.w}×${sp.h}`}</div>`;
            btn.onclick = () => {
                document.querySelectorAll('.size-preset-btn').forEach(b => b.classList.remove('tpl-btn-active'));
                btn.classList.add('tpl-btn-active');
                modalSize = { ...sp };
                document.getElementById('customSizeBox').classList.toggle('hidden', sp.id !== 'custom');
                updateModalPreview();
            };
            sGrid.appendChild(btn);
        });

        // 12 Solid Color Swatches
        const swBox = document.getElementById('solidSwatches');
        swBox.innerHTML = '';
        SOLID_SWATCHES.forEach(col => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'w-full aspect-square rounded-lg border border-slate-600 hover:scale-110 transition cursor-pointer';
            b.style.backgroundColor = col;
            b.onclick = () => { document.getElementById('newSolidColor').value = col; updateModalPreview(); };
            swBox.appendChild(b);
        });

        // 10 Gradient Presets
        const gpBox = document.getElementById('gradientPresets');
        gpBox.innerHTML = '';
        GRADIENT_PRESETS.forEach(gp => {
            const b = document.createElement('button');
            b.type = 'button';
            b.title = state.lang === 'en' ? (gp.nameEn || gp.name) : gp.name;
            b.className = 'h-7 rounded-lg border border-slate-600 hover:scale-105 transition cursor-pointer';
            b.style.background = `linear-gradient(135deg, ${gp.c1}, ${gp.c2})`;
            b.onclick = () => {
                document.getElementById('newGradColor1').value = gp.c1;
                document.getElementById('newGradColor2').value = gp.c2;
                updateModalPreview();
            };
            gpBox.appendChild(b);
        });

        // Listeners
        document.querySelectorAll('input[name="newBgMode"]').forEach(r => { r.onchange = updateModalPreview; });
        ['newCustomW', 'newCustomH', 'newSolidColor', 'newGradColor1', 'newGradColor2', 'newGradType'].forEach(id => {
            document.getElementById(id).oninput = updateModalPreview;
        });
        document.getElementById('newGradAngle').oninput = e => {
            document.getElementById('valNewAngle').textContent = `${e.target.value}°`;
            updateModalPreview();
        };
    }

    function openNewCardModal() {
        newCardModal.classList.remove('hidden');
        updateModalPreview();
    }

    document.getElementById('btnOpenNewCard').onclick = openNewCardModal;
    document.getElementById('btnSizeBadge').onclick = openNewCardModal;
    document.getElementById('btnQuickNewFromTab').onclick = openNewCardModal;
    document.getElementById('btnCloseNewCard').onclick = () => newCardModal.classList.add('hidden');

    document.getElementById('btnConfirmNewCard').onclick = () => {
        const bgMode = document.querySelector('input[name="newBgMode"]:checked').value;
        const w = modalSize.id === 'custom' ? Math.max(200, Math.min(2500, parseInt(document.getElementById('newCustomW').value, 10) || 1080)) : modalSize.w;
        const h = modalSize.id === 'custom' ? Math.max(200, Math.min(2500, parseInt(document.getElementById('newCustomH').value, 10) || 1080)) : modalSize.h;
        const blank = document.getElementById('chkBlankCanvas').checked;

        state.width = w;
        state.height = h;
        state.bgMode = bgMode;
        state.customBgImg = null;
        document.getElementById('btnClearCustomBg').classList.add('hidden');

        if (bgMode === 'solid') {
            state.bgColor1 = document.getElementById('newSolidColor').value;
        } else if (bgMode === 'gradient') {
            state.bgColor1 = document.getElementById('newGradColor1').value;
            state.bgColor2 = document.getElementById('newGradColor2').value;
            state.bgGradientType = document.getElementById('newGradType').value;
            state.bgGradientAngle = parseInt(document.getElementById('newGradAngle').value, 10);
        }

        if (blank) {
            state.visiting.active = false;
            state.themeDecor = null;
            state.frame.type = 'none';
            state.corner.type = 'none';
            state.centers = [];
            state.stickers = [];
            state.photo.hasPhoto = false;
            document.getElementById('btnRemovePhoto').classList.add('hidden');
            state.footer.visible = false;
            document.getElementById('toggleFooter').checked = false;
            state.logo.visible = false;
            document.getElementById('toggleLogo').checked = false;
            state.texts = [
                { id: `text-${Date.now()}`, label: 'मुख्य संदेश', labelEn: 'Main Message', text: state.lang === 'en' ? 'Wishing You All the Very Best' : 'आप सभी को हार्दिक शुभकामनाएं', x: Math.round(w / 2), y: Math.round(h / 2), size: Math.max(36, Math.round(Math.min(w, h) * 0.065)), font: 'Rozha One', color: '#facc15', goldGrad: true, strokeColor: '#000000', strokeWidth: 2, shadow: 14, bold: true, italic: false, align: 'center' }
            ];
            state.activeTextId = state.texts[0].id;
            state.selectedId = state.texts[0].id;
        } else {
            // Re-center logo & photo proportionally
            state.logo.x = 78; state.logo.y = h - 75;
            state.photo.x = Math.round(w * 0.78); state.photo.y = Math.round(h * 0.76);
        }

        applyCanvasDimensions();
        buildVisualGrids();
        syncBgSidebarUI();
        syncVisitingUI();
        renderTextLayerPills();
        syncTextEditorUI();
        saveHistory();
        renderCard();
        renderMobileTabStrip();
        updateSelectedUI();
        newCardModal.classList.add('hidden');
        const modeText = state.lang === 'en'
            ? (bgMode === 'transparent' ? 'No BG' : bgMode === 'solid' ? 'Solid Color' : 'Gradient')
            : (bgMode === 'transparent' ? 'बिना BG' : bgMode === 'solid' ? 'सॉलिड कलर' : 'ग्रेडिएंट');
        showToast(state.lang === 'en' ? `New card (${w}×${h} | ${modeText}) is ready!` : `नया कार्ड (${w}×${h} | ${modeText}) तैयार है!`, 'success');
    };

    function syncBgSidebarUI() {
        document.querySelectorAll('.bgmode-btn').forEach(b => {
            const active = b.dataset.bgmode === state.bgMode;
            b.classList.toggle('border-amber-500', active);
            b.classList.toggle('bg-amber-500/20', active);
            b.classList.toggle('text-amber-300', active);
            b.classList.toggle('border-slate-700', !active);
            b.classList.toggle('bg-slate-900', !active);
            b.classList.toggle('text-slate-300', !active);
        });
        document.getElementById('sideBgColorControls').classList.toggle('hidden', state.bgMode === 'transparent');
        document.getElementById('sideBgColor2Wrap').classList.toggle('hidden', state.bgMode === 'solid');
        document.getElementById('bgGradientType').classList.toggle('hidden', state.bgMode === 'solid');
        document.getElementById('sideGradAngleWrap').classList.toggle('hidden', state.bgMode === 'solid');
        document.getElementById('bgColor1').value = state.bgColor1;
        document.getElementById('bgColor2').value = state.bgColor2;
        document.getElementById('bgGradientType').value = state.bgGradientType;
        document.getElementById('bgGradientAngle').value = state.bgGradientAngle;
        document.getElementById('valSideAngle').textContent = `${state.bgGradientAngle}°`;
        updateMetaBadge();
    }

    // =========================================================================
    // 5. 360° ALL-AROUND EDGE BLUR PIPELINE
    // =========================================================================
    function rebuildProcessedPortrait() {
        const p = state.photo;
        if (!p.cutoutCanvas) { p.processedCanvas = null; return; }
        const src = p.cutoutCanvas;
        const pad = Math.ceil(p.feather * 2.5) + 16;
        const pw = src.width + pad * 2, ph = src.height + pad * 2;

        const maskC = document.createElement('canvas'); maskC.width = pw; maskC.height = ph;
        const mCtx = maskC.getContext('2d'); mCtx.drawImage(src, pad, pad);

        if (p.choke > 0) {
            const tmp = document.createElement('canvas'); tmp.width = pw; tmp.height = ph;
            const tCtx = tmp.getContext('2d'); tCtx.filter = `blur(${p.choke}px)`; tCtx.drawImage(maskC, 0, 0); tCtx.filter = 'none';
            const imgD = tCtx.getImageData(0, 0, pw, ph);
            for (let i = 3; i < imgD.data.length; i += 4) imgD.data[i] = imgD.data[i] > 190 ? 255 : 0;
            mCtx.clearRect(0, 0, pw, ph); mCtx.putImageData(imgD, 0, 0);
        }

        const blurMask = document.createElement('canvas'); blurMask.width = pw; blurMask.height = ph;
        const bCtx = blurMask.getContext('2d');
        if (p.feather > 0) bCtx.filter = `blur(${p.feather}px)`;
        bCtx.drawImage(maskC, 0, 0); bCtx.filter = 'none';

        const out = document.createElement('canvas'); out.width = pw; out.height = ph;
        const oCtx = out.getContext('2d');
        oCtx.drawImage(src, pad, pad);
        oCtx.globalCompositeOperation = 'destination-in';
        oCtx.drawImage(blurMask, 0, 0);
        oCtx.globalCompositeOperation = 'source-over';

        if (p.bottomFade > 0) {
            const fadeH = (src.height * p.bottomFade) / 100;
            oCtx.globalCompositeOperation = 'destination-in';
            const g = oCtx.createLinearGradient(0, pad + src.height - fadeH, 0, pad + src.height);
            g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
            oCtx.fillStyle = g; oCtx.fillRect(0, 0, pw, ph);
            oCtx.globalCompositeOperation = 'source-over';
        }
        p.processedCanvas = out;
    }

    // =========================================================================
    // 6. DIRECT MANIPULATION ON CANVAS (SELECT, DRAG, RESIZE)
    // =========================================================================
    let dragMode = null, dragStart = { x: 0, y: 0 }, initVal = {}, didDrag = false;

    function getCanvasPt(e) {
        const r = mainCanvas.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: (cx - r.left) * (state.width / r.width), y: (cy - r.top) * (state.height / r.height) };
    }

    function updateSelectedUI() {
        const box = hitBoxes.find(b => b.id === state.selectedId);
        const dict = I18N[state.lang];
        document.getElementById('selectedBadge').textContent = box ? `${dict.selectedPrefix}${box.label}` : dict.noneSelected;
        document.getElementById('layerQuickBar').classList.toggle('hidden', !box);
        const topDel = document.getElementById('btnTopDelete');
        if (topDel) {
            topDel.classList.toggle('opacity-60', !box);
            topDel.classList.toggle('border-red-500/40', !!box);
            topDel.classList.toggle('bg-red-500/15', !!box);
        }
    }

    function captureInit(id) {
        if (id === 'photo') initVal = { x: state.photo.x, y: state.photo.y, scale: state.photo.scale };
        else if (id === 'logo') initVal = { x: state.logo.x, y: state.logo.y, size: state.logo.size };
        else if (id.startsWith('center-')) { const c = state.centers.find(x => x.id === id); if (c) initVal = { x: c.x, y: c.y, scale: c.scale }; }
        else if (id.startsWith('text-')) { const t = state.texts.find(x => x.id === id); if (t) initVal = { x: t.x, y: t.y, size: t.size }; }
        else if (id.startsWith('sticker-')) { const s = state.stickers.find(x => x.id === id); if (s) initVal = { x: s.x, y: s.y, scale: s.scale }; }
    }

    function onDown(e) {
        const pt = getCanvasPt(e);
        if (state.selectedId) {
            const cur = hitBoxes.find(b => b.id === state.selectedId);
            if (cur && Math.hypot(pt.x - (cur.x + cur.w), pt.y - (cur.y + cur.h)) <= 34) {
                dragMode = 'resize'; dragStart = pt; captureInit(state.selectedId); return;
            }
        }
        let hit = null;
        for (let i = hitBoxes.length - 1; i >= 0; i--) {
            const b = hitBoxes[i];
            if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) { hit = b; break; }
        }
        state.selectedId = hit ? hit.id : null;
        updateSelectedUI();
        if (hit) {
            dragMode = 'move'; dragStart = pt; didDrag = false; captureInit(hit.id);
            if (hit.id.startsWith('text-')) {
                state.activeTextId = hit.id;
                renderTextLayerPills();
                syncTextEditorUI();
                openTab('tab-fonts');
                showTextFormatBar(true);
            } else {
                showTextFormatBar(false);
            }
            if (hit.id.startsWith('center-')) { state.activeCenterId = hit.id; syncCenterUI(); }
        } else {
            showTextFormatBar(false);
        }
        renderCard();
    }

    function onMove(e) {
        if (!dragMode || !state.selectedId) return;
        e.preventDefault();
        const pt = getCanvasPt(e), dx = pt.x - dragStart.x, dy = pt.y - dragStart.y, id = state.selectedId;
        if (Math.hypot(dx, dy) > 4) didDrag = true;
        if (dragMode === 'move') {
            if (id === 'photo') { state.photo.x = initVal.x + dx; state.photo.y = initVal.y + dy; }
            else if (id === 'logo') { state.logo.x = initVal.x + dx; state.logo.y = initVal.y + dy; }
            else if (id.startsWith('center-')) { const c = state.centers.find(x => x.id === id); if (c) { c.x = initVal.x + dx; c.y = initVal.y + dy; } }
            else if (id.startsWith('text-')) { const t = state.texts.find(x => x.id === id); if (t) { t.x = initVal.x + dx; t.y = initVal.y + dy; } }
            else if (id.startsWith('sticker-')) { const s = state.stickers.find(x => x.id === id); if (s) { s.x = initVal.x + dx; s.y = initVal.y + dy; } }
        } else {
            const f = 1 + (dx + dy) / 340;
            if (id === 'photo') state.photo.scale = Math.max(0.3, Math.min(2.5, initVal.scale * f));
            else if (id === 'logo') state.logo.size = Math.max(50, Math.min(180, Math.round(initVal.size * f)));
            else if (id.startsWith('center-')) { const c = state.centers.find(x => x.id === id); if (c) c.scale = Math.max(0.3, Math.min(2.2, initVal.scale * f)); }
            else if (id.startsWith('text-')) { const t = state.texts.find(x => x.id === id); if (t) { t.size = Math.max(18, Math.min(185, Math.round(initVal.size * f))); syncTextEditorUI(); } }
            else if (id.startsWith('sticker-')) { const s = state.stickers.find(x => x.id === id); if (s) s.scale = Math.max(0.3, Math.min(3.0, initVal.scale * f)); }
        }
        renderCard();
    }

    let lastCanvasTapTime = 0, lastCanvasTapPt = null, lastCanvasFsAt = 0;
    function handleCanvasRelease(e, fromTouch) {
        if (dragMode === 'move' && !didDrag) {
            if (!fromTouch && state.selectedId && state.selectedId.startsWith('text-')) {
                const txtEl = document.getElementById('txtContent');
                if (txtEl && txtEl.focus) txtEl.focus();
            }
            if (e && (e.target === mainCanvas || fromTouch)) {
                const now = Date.now();
                if (now - lastCanvasTapTime <= 400 && now - lastCanvasFsAt > 500) {
                    lastCanvasTapTime = 0;
                    lastCanvasFsAt = now;
                    toggleFullscreen();
                } else {
                    lastCanvasTapTime = now;
                }
            }
        }
        if (dragMode) saveHistory();
        dragMode = null;
    }

    mainCanvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', e => handleCanvasRelease(e, false));
    mainCanvas.addEventListener('touchstart', onDown, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', e => handleCanvasRelease(e, true));
    mainCanvas.addEventListener('dblclick', () => {
        const now = Date.now();
        if (now - lastCanvasFsAt > 500) {
            lastCanvasFsAt = now;
            toggleFullscreen();
        }
    });

    // Keyboard Undo / Redo
    window.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); document.getElementById('btnUndo').click(); }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); document.getElementById('btnRedo').click(); }
    });

    // =========================================================================
    // 7. VISITING CARD HELPERS & VISUAL TEMPLATE GRIDS (BILINGUAL-AWARE)
    // =========================================================================
    function formatVisitingContact() {
        const v = state.visiting;
        const line1 = [v.phone ? `📞 ${v.phone}` : '', v.email ? `✉️ ${v.email}` : ''].filter(Boolean).join('   •   ');
        const line2 = v.website ? `🌐 ${v.website}` : '';
        const line3 = v.address ? `📍 ${v.address}` : '';
        return [line1, line2, line3].filter(Boolean).join('\n') || '📞 +91 98765 43210';
    }

    function applyVisitingLayoutPositions(tpl) {
        const W = state.width, H = state.height, lay = state.visiting.layout;
        const t = tpl || VISITING_TEMPLATES.find(x => x.id === state.visiting.templateId) || VISITING_TEMPLATES[0];
        const compCol = lay === 'split' && t.id === 'vc_minimal' ? '#ffffff' : t.companyColor;
        const tagCol = lay === 'split' && t.id === 'vc_minimal' ? '#ecfdf5' : t.taglineColor;

        let coords;
        if (lay === 'center') {
            coords = {
                company: { x: Math.round(W / 2), y: Math.round(H * 0.28), size: 38, align: 'center' },
                tagline: { x: Math.round(W / 2), y: Math.round(H * 0.36), size: 20, align: 'center' },
                name: { x: Math.round(W / 2), y: Math.round(H * 0.50), size: 46, align: 'center' },
                role: { x: Math.round(W / 2), y: Math.round(H * 0.59), size: 23, align: 'center' },
                contact: { x: Math.round(W / 2), y: Math.round(H * 0.78), size: 21, align: 'center' }
            };
            state.logo = { ...state.logo, x: Math.round(W / 2), y: 82, size: 78 };
        } else if (lay === 'split') {
            const leftX = Math.round(W * 0.185);
            const rightX = Math.round(W * 0.43);
            coords = {
                company: { x: leftX, y: Math.round(H * 0.46), size: 30, align: 'center' },
                tagline: { x: leftX, y: Math.round(H * 0.56), size: 17, align: 'center' },
                name: { x: rightX, y: Math.round(H * 0.28), size: 44, align: 'left' },
                role: { x: rightX, y: Math.round(H * 0.37), size: 23, align: 'left' },
                contact: { x: rightX, y: Math.round(H * 0.65), size: 21, align: 'left' }
            };
            state.logo = { ...state.logo, x: leftX, y: Math.round(H * 0.26), size: 96 };
        } else {
            coords = {
                company: { x: 82, y: 108, size: 40, align: 'left' },
                tagline: { x: 82, y: 156, size: 21, align: 'left' },
                name: { x: 82, y: 268, size: 46, align: 'left' },
                role: { x: 82, y: 320, size: 24, align: 'left' },
                contact: { x: 82, y: 452, size: 22, align: 'left' }
            };
            state.logo = { ...state.logo, x: W - 125, y: 120, size: 104 };
        }

        const v = state.visiting;
        state.texts = [
            { id: 'text-vc-company', label: 'कंपनी', labelEn: 'Company', text: v.company || 'COMPANY NAME', ...coords.company, font: t.companyFont, color: compCol, goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: t.shadow, bold: true, italic: false },
            { id: 'text-vc-tagline', label: 'टैगलाइन', labelEn: 'Tagline', text: v.tagline || '', ...coords.tagline, font: t.bodyFont, color: tagCol, goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: false, italic: false },
            { id: 'text-vc-name', label: 'नाम', labelEn: 'Name', text: v.name || 'Your Name', ...coords.name, font: t.nameFont, color: t.nameColor, goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: t.shadow, bold: true, italic: false },
            { id: 'text-vc-role', label: 'पद', labelEn: 'Title', text: v.role || 'Designation', ...coords.role, font: t.bodyFont, color: t.roleColor, goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: true, italic: false },
            { id: 'text-vc-contact', label: 'संपर्क', labelEn: 'Contact', text: formatVisitingContact(), ...coords.contact, font: t.bodyFont, color: t.contactColor, goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 0, bold: false, italic: false }
        ];
        state.activeTextId = 'text-vc-name';
    }

    function applyVisitingTemplate(tpl) {
        state.visiting.active = true;
        state.themeDecor = null;
        state.visiting.templateId = tpl.id;
        state.visiting.layout = tpl.layout;
        state.visiting.accentColor = tpl.accent;

        state.width = 1050;
        state.height = 600;
        state.customBgImg = null;
        document.getElementById('btnClearCustomBg').classList.add('hidden');
        state.bgMode = 'gradient';
        state.bgColor1 = tpl.c1;
        state.bgColor2 = tpl.c2;
        state.bgGradientType = tpl.gradType;
        state.bgGradientAngle = tpl.gradAngle;
        state.sparkles.visible = false;
        document.getElementById('toggleSparkles').checked = false;

        state.frame.type = tpl.frame;
        state.frame.color = tpl.accent;
        state.frame.thickness = 4;
        state.frame.inset = 20;
        document.getElementById('frameColor').value = tpl.accent;
        document.getElementById('frameThickness').value = 4;
        document.getElementById('frameInset').value = 20;

        state.corner.type = tpl.corner;
        state.corner.color = tpl.accent;
        state.corner.size = 75;
        document.getElementById('cornerColor').value = tpl.accent;
        document.getElementById('cornerSize').value = 75;

        state.centers = [];
        state.footer.visible = false;
        document.getElementById('toggleFooter').checked = false;
        state.logo.visible = true;
        document.getElementById('toggleLogo').checked = true;

        applyVisitingLayoutPositions(tpl);
        state.selectedId = 'text-vc-name';

        applyCanvasDimensions();
        buildVisualGrids();
        syncBgSidebarUI();
        syncVisitingUI();
        renderTextLayerPills();
        syncTextEditorUI();
        saveHistory();
        renderCard();
        renderMobileTabStrip();
        updateSelectedUI();
        showToast(state.lang === 'en' ? `"${tpl.nameEn}" visiting card applied! Edit details below.` : `"${tpl.name}" विजिटिंग कार्ड लागू हो गया! नीचे विवरण बदलें।`, 'success');
    }

    function syncVisitingUI() {
        const box = document.getElementById('visitingCustomizerBox');
        if (!box) return;
        box.classList.toggle('hidden', !state.visiting.active);
        const v = state.visiting;
        document.getElementById('vcInputCompany').value = v.company;
        document.getElementById('vcInputTagline').value = v.tagline;
        document.getElementById('vcInputName').value = v.name;
        document.getElementById('vcInputRole').value = v.role;
        document.getElementById('vcInputPhone').value = v.phone;
        document.getElementById('vcInputEmail').value = v.email;
        document.getElementById('vcInputWebsite').value = v.website;
        document.getElementById('vcInputAddress').value = v.address;
        document.getElementById('vcAccentColor').value = v.accentColor;
        document.getElementById('vcToggleLogo').checked = !!state.logo.visible;
        document.querySelectorAll('.vc-layout-btn').forEach(b => {
            const active = b.dataset.vclayout === v.layout;
            b.classList.toggle('border-emerald-500', active);
            b.classList.toggle('bg-emerald-500/20', active);
            b.classList.toggle('text-emerald-300', active);
            b.classList.toggle('border-slate-700', !active);
            b.classList.toggle('bg-slate-900', !active);
            b.classList.toggle('text-slate-300', !active);
        });
    }

    function updateVisitingFieldTexts() {
        const setT = (id, val) => { const t = state.texts.find(x => x.id === id); if (t) t.text = val; };
        setT('text-vc-company', state.visiting.company);
        setT('text-vc-tagline', state.visiting.tagline);
        setT('text-vc-name', state.visiting.name);
        setT('text-vc-role', state.visiting.role);
        setT('text-vc-contact', formatVisitingContact());
        syncTextEditorUI();
        renderCard();
    }

    function buildVisualGrids() {
        const isEn = state.lang === 'en';
        const tGrid = document.getElementById('themeGrid'); tGrid.innerHTML = '';
        THEMES.forEach(th => {
            const btn = document.createElement('button');
            btn.className = `theme-btn shrink-0 min-w-[145px] sm:min-w-0 p-2.5 rounded-xl border border-slate-700 bg-gradient-to-br ${th.bg} text-left transition hover:scale-[1.02] cursor-pointer ${!state.visiting.active && th.id === state.theme ? 'tpl-btn-active' : ''}`;
            btn.innerHTML = `<div class="text-xl mb-0.5">${th.icon}</div><div class="font-bold text-xs text-amber-200">${isEn ? th.nameEn : th.name}</div><div class="text-[10px] text-slate-300">${isEn ? th.subEn : th.sub}</div>`;
            btn.onclick = () => {
                state.visiting.active = false;
                state.theme = th.id;
                state.themeDecor = th.decor || null;
                state.customBgImg = null;
                state.bgMode = 'gradient';
                document.getElementById('btnClearCustomBg').classList.add('hidden');
                state.bgColor1 = th.c1;
                state.bgColor2 = th.c2;
                state.bgGradientType = th.gradType || 'radial';

                if (th.decor) {
                    state.width = th.w || 1080;
                    state.height = th.h || 1350;
                    state.sparkles.visible = !!th.sparkles;
                    document.getElementById('toggleSparkles').checked = state.sparkles.visible;
                    state.footer.visible = !!th.footerVisible;
                    document.getElementById('toggleFooter').checked = state.footer.visible;
                    state.logo.visible = !!th.logoVisible;
                    document.getElementById('toggleLogo').checked = state.logo.visible;
                    state.texts = th.texts.map(t => ({ ...t }));
                    state.activeTextId = state.texts[1]?.id || state.texts[0]?.id || null;
                } else {
                    state.width = 1080;
                    state.height = 1080;
                    state.frame.thickness = 6;
                    state.frame.inset = 32;
                    state.corner.size = 135;
                    state.sparkles.visible = true;
                    document.getElementById('toggleSparkles').checked = true;
                    state.footer.visible = true;
                    document.getElementById('toggleFooter').checked = true;
                    state.logo = { ...state.logo, visible: true, x: 78, y: 1005, size: 94 };
                    document.getElementById('toggleLogo').checked = true;
                    const tplTexts = (isEn && th.textsEn) ? th.textsEn : (th.texts || DEFAULT_GREETING_TEXTS);
                    state.texts = tplTexts.map(t => ({ ...t }));
                    state.activeTextId = 'text-1';
                }

                applyCanvasDimensions();
                state.frame.type = th.frame;
                state.corner.type = th.corner;
                const cList = th.centers || [];
                state.centers = cList.map((cid, idx) => {
                    const meta = CENTERPIECES.find(x => x.id === cid);
                    const yRatio = cList.length === 1 ? 0.66 : (idx === 0 ? 0.42 : 0.65);
                    return { id: `center-${idx}`, type: cid, label: meta.name, labelEn: meta.nameEn, x: Math.round(state.width / 2), y: Math.round(state.height * yRatio), scale: 1.0, color: '#f59e0b', opacity: 1.0, glow: 15 };
                });
                state.activeCenterId = state.centers[0]?.id || null;
                buildVisualGrids(); syncBgSidebarUI(); syncVisitingUI(); renderTextLayerPills(); syncTextEditorUI(); syncCenterUI(); saveHistory(); renderCard(); updateSelectedUI();
                showToast(isEn ? `"${th.nameEn}" theme applied!` : `"${th.name}" थीम लागू हो गई!`, 'success');
            };
            tGrid.appendChild(btn);
        });

        const vGrid = document.getElementById('visitingGrid');
        if (vGrid) {
            vGrid.innerHTML = '';
            VISITING_TEMPLATES.forEach(vt => {
                const btn = document.createElement('button');
                btn.className = `visiting-btn shrink-0 min-w-[145px] sm:min-w-0 p-2.5 rounded-xl border border-slate-700 bg-gradient-to-br ${vt.bg} text-left transition hover:scale-[1.02] cursor-pointer ${state.visiting.active && vt.id === state.visiting.templateId ? 'tpl-btn-active' : ''}`;
                btn.innerHTML = `<div class="text-xl mb-0.5">${vt.icon}</div><div class="font-bold text-xs text-emerald-200">${isEn ? vt.nameEn : vt.name}</div><div class="text-[10px] text-slate-300">${isEn ? vt.subEn : vt.sub}</div>`;
                btn.onclick = () => applyVisitingTemplate(vt);
                vGrid.appendChild(btn);
            });
        }

        const fGrid = document.getElementById('frameGrid'); fGrid.innerHTML = '';
        FRAMES.forEach(fr => {
            const btn = document.createElement('button');
            btn.className = `frame-btn shrink-0 min-w-[84px] sm:min-w-0 p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 flex flex-col items-center gap-1 transition cursor-pointer ${fr.id === state.frame.type ? 'tpl-btn-active' : ''}`;
            btn.innerHTML = `<svg viewBox="0 0 40 40" class="w-10 h-10">${fr.svg}</svg><span class="text-[11px] font-semibold text-slate-200">${isEn ? fr.nameEn : fr.name}</span>`;
            btn.onclick = () => {
                document.querySelectorAll('.frame-btn').forEach(b => b.classList.remove('tpl-btn-active'));
                btn.classList.add('tpl-btn-active');
                state.frame.type = fr.id; syncCustomFrameCornerButtons(); saveHistory(); renderCard();
            };
            fGrid.appendChild(btn);
        });
        customFrames.forEach(cf => {
            const btn = document.createElement('button');
            btn.className = `frame-btn shrink-0 min-w-[84px] sm:min-w-0 p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 flex flex-col items-center gap-1 transition cursor-pointer ${cf.id === state.frame.type ? 'tpl-btn-active' : ''}`;
            btn.innerHTML = `<img src="${cf.src}" alt="" class="w-10 h-10 object-contain rounded" /><span class="text-[11px] font-semibold text-amber-200 truncate max-w-full">${cf.name}</span>`;
            btn.onclick = () => {
                document.querySelectorAll('.frame-btn').forEach(b => b.classList.remove('tpl-btn-active'));
                btn.classList.add('tpl-btn-active');
                state.frame.type = cf.id; syncCustomFrameCornerButtons(); saveHistory(); renderCard();
            };
            fGrid.appendChild(btn);
        });

        const cGrid = document.getElementById('cornerGrid'); cGrid.innerHTML = '';
        CORNERS.forEach(co => {
            const btn = document.createElement('button');
            btn.className = `corner-btn shrink-0 min-w-[84px] sm:min-w-0 p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 flex flex-col items-center gap-1 transition cursor-pointer ${co.id === state.corner.type ? 'tpl-btn-active' : ''}`;
            btn.innerHTML = `<svg viewBox="0 0 40 40" class="w-10 h-10">${co.svg}</svg><span class="text-[11px] font-semibold text-slate-200">${isEn ? co.nameEn : co.name}</span>`;
            btn.onclick = () => {
                document.querySelectorAll('.corner-btn').forEach(b => b.classList.remove('tpl-btn-active'));
                btn.classList.add('tpl-btn-active');
                state.corner.type = co.id; syncCustomFrameCornerButtons(); saveHistory(); renderCard();
            };
            cGrid.appendChild(btn);
        });
        customCorners.forEach(cc => {
            const btn = document.createElement('button');
            btn.className = `corner-btn shrink-0 min-w-[84px] sm:min-w-0 p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 flex flex-col items-center gap-1 transition cursor-pointer ${cc.id === state.corner.type ? 'tpl-btn-active' : ''}`;
            btn.innerHTML = `<img src="${cc.src}" alt="" class="w-10 h-10 object-contain rounded" /><span class="text-[11px] font-semibold text-amber-200 truncate max-w-full">${cc.name}</span>`;
            btn.onclick = () => {
                document.querySelectorAll('.corner-btn').forEach(b => b.classList.remove('tpl-btn-active'));
                btn.classList.add('tpl-btn-active');
                state.corner.type = cc.id; syncCustomFrameCornerButtons(); saveHistory(); renderCard();
            };
            cGrid.appendChild(btn);
        });
        syncCustomFrameCornerButtons();

        const ctGrid = document.getElementById('centerGrid'); ctGrid.innerHTML = '';
        CENTERPIECES.forEach(cp => {
            const btn = document.createElement('button');
            btn.className = `center-btn shrink-0 min-w-[82px] sm:min-w-0 p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 flex flex-col items-center gap-1 transition cursor-pointer`;
            btn.innerHTML = `<span class="text-2xl">${cp.icon}</span><span class="text-[10px] font-semibold text-slate-200 text-center leading-tight">${isEn ? cp.nameEn : cp.name}</span>`;
            btn.onclick = () => {
                let target = state.centers.find(x => x.id === state.activeCenterId);
                if (!target) {
                    const id = `center-${Date.now()}`;
                    target = { id, type: cp.id, label: cp.name, labelEn: cp.nameEn, x: Math.round(state.width / 2), y: Math.round(state.height / 2), scale: 1.0, color: '#f59e0b', opacity: 1.0, glow: 15 };
                    state.centers.push(target); state.activeCenterId = id;
                } else { target.type = cp.id; target.label = cp.name; target.labelEn = cp.nameEn; }
                state.selectedId = target.id;
                syncCenterUI(); saveHistory(); renderCard(); updateSelectedUI();
            };
            ctGrid.appendChild(btn);
        });

        const fnGrid = document.getElementById('fontGrid'); fnGrid.innerHTML = '';
        const sampleWord = I18N[state.lang].fontSample;
        HINDI_FONTS.forEach(fn => {
            const btn = document.createElement('button');
            btn.className = `font-btn shrink-0 min-w-[150px] sm:min-w-0 p-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-amber-500/60 text-left transition cursor-pointer`;
            btn.innerHTML = `<div style="font-family:'${fn.family}', sans-serif" class="text-base text-amber-200 leading-snug">${sampleWord}</div><div class="text-[10px] text-slate-400 truncate">${isEn && fn.labelEn ? fn.labelEn : fn.label}</div>`;
            btn.onclick = () => {
                const t = state.texts.find(x => x.id === state.activeTextId);
                if (t) {
                    t.font = fn.family;
                    document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('tpl-btn-active'));
                    btn.classList.add('tpl-btn-active');
                    syncTextEditorUI();
                    showTextFormatBar(true);
                    saveHistory(); renderCard();
                }
            };
            fnGrid.appendChild(btn);
        });
    }

    function setLanguage(lang, announce = true) {
        state.lang = lang;
        document.documentElement.lang = lang;
        const dict = I18N[lang];
        document.title = dict.appTitle;

        // Update Top Pill Active Styling
        const hiPill = document.getElementById('langPillHi');
        const enPill = document.getElementById('langPillEn');
        if (lang === 'hi') {
            hiPill.className = 'px-1.5 py-0.5 rounded-md bg-amber-500 text-slate-950 transition';
            enPill.className = 'px-1.5 py-0.5 rounded-md text-slate-300 transition';
        } else {
            enPill.className = 'px-1.5 py-0.5 rounded-md bg-amber-500 text-slate-950 transition';
            hiPill.className = 'px-1.5 py-0.5 rounded-md text-slate-300 transition';
        }

        // Translate all static data-i18n elements & placeholders
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.placeholder = dict[key];
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (dict[key]) el.title = dict[key];
        });

        // Re-render dynamic grids & labels
        buildVisualGrids();
        buildNewCardModalControls();
        renderTextLayerPills();
        syncCenterUI();
        renderCard();
        renderMobileTabStrip();
        updateSelectedUI();
        if (announce) showToast(dict.langSwitched, 'success');
    }

    document.getElementById('btnLangToggle').onclick = () => {
        setLanguage(state.lang === 'hi' ? 'en' : 'hi', true);
    };
    document.querySelectorAll('.txt-preset').forEach(b => b.onclick = () => {
        const t = getTxt();
        if (t) {
            t.text = state.lang === 'en' ? b.dataset.txtEn : b.dataset.txtHi;
            syncTextEditorUI();
            renderCard();
        }
    });

    // =========================================================================
    // 8. CAMERA, AI BG REMOVAL & MANUAL BG STUDIO
    // =========================================================================
    const cameraModal = document.getElementById('cameraModal'), cameraVideo = document.getElementById('cameraVideo'), cameraPreviewCanvas = document.getElementById('cameraPreviewCanvas');
    let cameraStream = null, facingMode = 'user', timerEnabled = false;

    async function startCamera() {
        if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());
        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode, width: { ideal: 1080 }, height: { ideal: 1080 } }, audio: false });
            cameraVideo.srcObject = cameraStream;
            cameraVideo.classList.remove('hidden'); cameraPreviewCanvas.classList.add('hidden');
            document.getElementById('camLiveControls').classList.remove('hidden'); document.getElementById('camReviewControls').classList.add('hidden');
        } catch (e) {
            showToast(state.lang === 'en' ? 'Camera permission denied. Please pick a photo from gallery.' : 'कैमरा अनुमति नहीं मिली। कृपया गैलरी से फोटो चुनें।', 'error');
            cameraModal.classList.add('hidden');
        }
    }

    function loadPhoto(srcImg) {
        const sc = Math.min(1, 800 / Math.max(srcImg.width, srcImg.height));
        const c = document.createElement('canvas'); c.width = Math.round(srcImg.width * sc); c.height = Math.round(srcImg.height * sc);
        c.getContext('2d').drawImage(srcImg, 0, 0, c.width, c.height);
        state.photo.origCanvas = c; state.photo.cutoutCanvas = cloneCanvas(c); state.photo.hasPhoto = true;
        state.photo.x = Math.round(state.width * 0.78); state.photo.y = Math.round(state.height * 0.75);
        state.selectedId = 'photo';
        document.getElementById('btnRemovePhoto').classList.remove('hidden');
        rebuildProcessedPortrait(); renderCard(); updateSelectedUI();
    }

    let selfieSeg = null;
    async function runAutoBgRemove(inStudio = false) {
        if (!state.photo.origCanvas) { showToast(state.lang === 'en' ? 'Please capture or upload a photo first.' : 'पहले फोटो खींचें या अपलोड करें।', 'error'); return; }
        document.getElementById('aiStatusBox').classList.remove('hidden');
        try {
            if (typeof SelfieSegmentation === 'undefined') throw new Error('Offline');
            if (!selfieSeg) {
                selfieSeg = new SelfieSegmentation({ locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${f}` });
                selfieSeg.setOptions({ modelSelection: 1 });
            }
            const resC = await new Promise((resolve, reject) => {
                const tm = setTimeout(() => reject(new Error('Timeout')), 14000);
                selfieSeg.onResults(res => {
                    clearTimeout(tm);
                    const w = state.photo.origCanvas.width, h = state.photo.origCanvas.height;
                    const cut = document.createElement('canvas'); cut.width = w; cut.height = h;
                    const cc = cut.getContext('2d');
                    cc.drawImage(res.segmentationMask, 0, 0, w, h);
                    cc.globalCompositeOperation = 'source-in';
                    cc.drawImage(state.photo.origCanvas, 0, 0, w, h);
                    resolve(cut);
                });
                selfieSeg.send({ image: state.photo.origCanvas }).catch(reject);
            });
            state.photo.cutoutCanvas = resC;
            showToast(state.lang === 'en' ? 'AI removed the outer background!' : 'AI ने चारों तरफ का बैकग्राउंड हटा दिया!', 'success');
        } catch (err) {
            const fb = cloneCanvas(state.photo.origCanvas);
            floodRemove(fb.getContext('2d'), fb.width, fb.height, 2, 2, 42);
            floodRemove(fb.getContext('2d'), fb.width, fb.height, fb.width - 3, 2, 42);
            state.photo.cutoutCanvas = fb;
            showToast(state.lang === 'en' ? 'Background removed. Use BG Studio for finer edge cleanup.' : 'बैकग्राउंड हटाया गया। बेहतर फिनिश के लिए BG स्टूडियो इस्तेमाल करें।', 'info');
        } finally {
            document.getElementById('aiStatusBox').classList.add('hidden');
            rebuildProcessedPortrait(); renderCard();
            if (inStudio) { sCtx.clearRect(0, 0, studioCanvas.width, studioCanvas.height); sCtx.drawImage(state.photo.cutoutCanvas, 0, 0); }
        }
    }

    function floodRemove(c, w, h, x, y, tolVal) {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        const id = c.getImageData(0, 0, w, h), d = id.data, i0 = (y * w + x) * 4;
        if (d[i0 + 3] === 0) return;
        const tr = d[i0], tg = d[i0 + 1], tb = d[i0 + 2], tol = tolVal * 2.2, vis = new Uint8Array(w * h), st = [[x, y]];
        while (st.length) {
            const [cx, cy] = st.pop();
            if (cx < 0 || cy < 0 || cx >= w || cy >= h) continue;
            const pos = cy * w + cx; if (vis[pos]) continue; vis[pos] = 1;
            const p = pos * 4;
            if (Math.hypot(d[p] - tr, d[p + 1] - tg, d[p + 2] - tb) <= tol) {
                d[p + 3] = 0; st.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
            }
        }
        c.putImageData(id, 0, 0);
    }

    const studioCanvas = document.getElementById('studioCanvas'), sCtx = studioCanvas.getContext('2d');
    let studioTool = 'magic', isPaint = false, stUndo = [];
    function getStPt(e) {
        const r = studioCanvas.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX, cy = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: Math.floor((cx - r.left) * (studioCanvas.width / r.width)), y: Math.floor((cy - r.top) * (studioCanvas.height / r.height)) };
    }
    function paintSt(x, y) {
        const rad = parseInt(document.getElementById('sliderBrushSize').value, 10) / 2;
        sCtx.save();
        if (studioTool === 'erase') {
            sCtx.globalCompositeOperation = 'destination-out'; sCtx.beginPath(); sCtx.arc(x, y, rad, 0, Math.PI * 2); sCtx.fill();
        } else if (studioTool === 'restore' && state.photo.origCanvas) {
            sCtx.beginPath(); sCtx.arc(x, y, rad, 0, Math.PI * 2); sCtx.clip();
            sCtx.drawImage(state.photo.origCanvas, 0, 0, studioCanvas.width, studioCanvas.height);
        }
        sCtx.restore();
    }

    // =========================================================================
    // 9. UI SYNC & EVENT LISTENERS
    // =========================================================================
    function renderTextLayerPills() {
        const list = document.getElementById('textLayerList'); list.innerHTML = '';
        state.texts.forEach(t => {
            const b = document.createElement('button');
            b.className = `shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-bold border ${t.id === state.activeTextId ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-800 text-slate-300 border-slate-700'}`;
            b.textContent = state.lang === 'en' && t.labelEn ? t.labelEn : t.label;
            b.onclick = () => { state.activeTextId = t.id; state.selectedId = t.id; renderTextLayerPills(); syncTextEditorUI(); updateSelectedUI(); renderCard(); };
            list.appendChild(b);
        });
    }

    function syncTextEditorUI() {
        const t = state.texts.find(x => x.id === state.activeTextId); if (!t) return;
        document.getElementById('txtContent').value = t.text;
        const mTxt = document.getElementById('mobileTxtContent');
        if (mTxt) mTxt.value = t.text;
        document.getElementById('txtSize').value = t.size; document.getElementById('valTxtSize').textContent = `${t.size}px`;
        document.getElementById('txtShadow').value = t.shadow; document.getElementById('valTxtShadow').textContent = t.shadow;
        document.getElementById('txtColor').value = t.color; document.getElementById('txtStrokeColor').value = t.strokeColor;
        document.getElementById('txtStrokeWidth').value = t.strokeWidth; document.getElementById('txtGoldGrad').checked = !!t.goldGrad;
        syncTextFormatBar(t);
    }

    function showTextFormatBar(visible) {
        const bar = document.getElementById('textFormatBar');
        const hint = document.getElementById('canvasHintRow');
        if (bar) bar.classList.toggle('hidden', !visible);
        if (hint) hint.classList.toggle('hidden', !!visible);
        if (visible) syncTextFormatBar();
    }

    function syncTextFormatBar(tArg) {
        const t = tArg || getTxt();
        if (!t) return;
        const fSel = document.getElementById('fmtFontSelect');
        if (fSel && !fSel.children.length) {
            HINDI_FONTS.forEach(fn => {
                const opt = document.createElement('option');
                opt.value = fn.family;
                opt.textContent = fn.family;
                fSel.appendChild(opt);
            });
        }
        if (fSel) fSel.value = t.font;
        const cBar = document.getElementById('fmtColorBar');
        const cInp = document.getElementById('fmtColorInput');
        if (cBar) cBar.style.background = t.goldGrad ? '#f59e0b' : t.color;
        if (cInp) cInp.value = t.color;
        const sz = document.getElementById('fmtSizeVal');
        if (sz) sz.textContent = `${t.size} pt`;

        const markBtn = (id, on) => {
            const b = document.getElementById(id);
            if (!b) return;
            b.classList.toggle('bg-amber-100', !!on);
            b.classList.toggle('text-amber-800', !!on);
            b.classList.toggle('ring-1', !!on);
            b.classList.toggle('ring-amber-400', !!on);
        };
        markBtn('fmtBold', t.bold);
        markBtn('fmtItalic', t.italic);
        markBtn('fmtUnderline', t.underline);
        markBtn('fmtStrike', t.strike);
        markBtn('fmtCase', t.textCase && t.textCase !== 'none');
        markBtn('fmtBullets', t.text.split('\n').every(l => !l.trim() || l.trim().startsWith('• ')));
        markBtn('fmtStyle', t.goldGrad || t.strokeWidth > 0);
        markBtn('fmtSpacing', (t.letterSpacing || 0) > 0);

        const alBtn = document.getElementById('fmtAlign');
        if (alBtn) alBtn.textContent = t.align === 'left' ? '⬅' : t.align === 'right' ? '➡' : '≡';
    }

    function syncCenterUI() {
        const c = state.centers.find(x => x.id === state.activeCenterId);
        if (!c) {
            document.getElementById('activeCenterLabel').textContent = I18N[state.lang].lblActiveCenter;
            return;
        }
        const cLabel = state.lang === 'en' && c.labelEn ? c.labelEn : c.label;
        document.getElementById('activeCenterLabel').textContent = `${I18N[state.lang].selectedPrefix}${cLabel}`;
        document.getElementById('centerColor').value = c.color;
        document.getElementById('centerScale').value = Math.round(c.scale * 100);
        document.getElementById('centerOpacity').value = Math.round(c.opacity * 100);
        document.getElementById('centerGlow').value = c.glow;
    }

    function openTab(tabId) {
        state.activeTab = tabId;
        document.querySelectorAll('.tab-btn').forEach(b => {
            const active = b.dataset.tab === tabId;
            b.classList.toggle('bg-amber-500/15', active);
            b.classList.toggle('text-amber-400', active);
            b.classList.toggle('border-amber-500/30', active);
            b.classList.toggle('text-slate-400', !active);
            b.classList.toggle('border-transparent', !active);
        });
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
        const panel = document.getElementById(tabId);
        if (panel) panel.classList.remove('hidden');
        renderMobileTabStrip(true);
    }

    function renderMobileTabStrip(resetScroll = false) {
        const strip = document.getElementById('mobileTabStrip');
        if (!strip) return;
        const prevScroll = strip.scrollLeft || 0;
        strip.innerHTML = '';
        const isEn = state.lang === 'en';
        const dict = I18N[state.lang];
        const tab = state.activeTab || 'tab-theme';

        const addChip = (label, { active = false, accent = 'amber', onClick, fontFamily = null } = {}) => {
            const b = document.createElement('button');
            b.type = 'button';
            const activeCls = accent === 'emerald'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-amber-500/20 border-amber-400 text-amber-200';
            b.className = `shrink-0 whitespace-nowrap px-3.5 py-2 sm:px-3 sm:py-1.5 rounded-xl border text-[18px] sm:text-xs font-bold transition cursor-pointer ${active ? activeCls : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-500'}`;
            if (fontFamily) b.style.fontFamily = `'${fontFamily}', sans-serif`;
            b.textContent = label;
            b.onclick = () => { if (onClick) onClick(); };
            strip.appendChild(b);
        };

        const addColorChip = (label, value, onInput) => {
            const w = document.createElement('label');
            w.className = 'shrink-0 whitespace-nowrap px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-xl border border-slate-700 bg-slate-900 text-[18px] sm:text-xs font-bold text-slate-200 flex items-center gap-2 sm:gap-1.5 cursor-pointer';
            const inp = document.createElement('input');
            inp.type = 'color'; inp.value = value || '#ffffff';
            inp.className = 'w-7 h-7 sm:w-5 sm:h-5 rounded cursor-pointer bg-transparent';
            inp.oninput = e => onInput(e.target.value);
            const sp = document.createElement('span');
            sp.textContent = label;
            w.appendChild(inp); w.appendChild(sp);
            strip.appendChild(w);
        };

        const addRangeChip = (label, min, max, value, onInput) => {
            const w = document.createElement('div');
            w.className = 'shrink-0 whitespace-nowrap px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-xl border border-slate-700 bg-slate-900 text-[16px] sm:text-[11px] font-bold text-slate-200 flex items-center gap-2 sm:gap-1.5';
            const sp = document.createElement('span');
            sp.textContent = label;
            const inp = document.createElement('input');
            inp.type = 'range'; inp.min = String(min); inp.max = String(max); inp.value = String(value);
            inp.className = 'w-24 sm:w-20 accent-amber-500';
            inp.oninput = e => onInput(parseInt(e.target.value, 10));
            w.appendChild(sp); w.appendChild(inp);
            strip.appendChild(w);
        };

        const inputRow = document.getElementById('mobileInputRow');
        if (inputRow) {
            inputRow.innerHTML = '';
            inputRow.classList.add('hidden');
        }

        if (tab === 'tab-theme') {
            if (inputRow && state.visiting.active) {
                inputRow.classList.remove('hidden');
                const rowWrap = document.createElement('div');
                rowWrap.className = 'flex flex-nowrap items-center gap-2 overflow-x-auto touch-pan-x no-scrollbar';
                [
                    ['vcInputCompany', 'company', dict.phVcCompany],
                    ['vcInputTagline', 'tagline', dict.phVcTagline],
                    ['vcInputName', 'name', dict.phVcName],
                    ['vcInputRole', 'role', dict.phVcRole],
                    ['vcInputPhone', 'phone', dict.phVcPhone],
                    ['vcInputEmail', 'email', dict.phVcEmail],
                    ['vcInputWebsite', 'website', dict.phVcWebsite],
                    ['vcInputAddress', 'address', dict.phVcAddress]
                ].forEach(([srcId, key, ph]) => {
                    const inp = document.createElement('input');
                    inp.type = 'text';
                    inp.value = state.visiting[key] || '';
                    inp.placeholder = ph;
                    inp.className = 'shrink-0 w-44 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-[18px] sm:text-xs text-white focus:border-emerald-400 focus:outline-none';
                    inp.oninput = e => {
                        state.visiting[key] = e.target.value;
                        const desk = document.getElementById(srcId);
                        if (desk) desk.value = e.target.value;
                        updateVisitingFieldTexts();
                    };
                    rowWrap.appendChild(inp);
                });
                inputRow.appendChild(rowWrap);
                enableHorizontalDrag(rowWrap);
            }
            addChip(dict.btnQuickNew, { accent: 'emerald', onClick: openNewCardModal });
            THEMES.forEach((th, idx) => {
                addChip(`${th.icon} ${isEn ? th.nameEn : th.name}`, {
                    active: !state.visiting.active && state.theme === th.id,
                    onClick: () => { const b = document.getElementById('themeGrid')?.children[idx]; if (b) b.click(); }
                });
            });
            VISITING_TEMPLATES.forEach((vt, idx) => {
                addChip(`${vt.icon} ${isEn ? vt.nameEn : vt.name}`, {
                    active: state.visiting.active && state.visiting.templateId === vt.id,
                    accent: 'emerald',
                    onClick: () => { const b = document.getElementById('visitingGrid')?.children[idx]; if (b) b.click(); }
                });
            });
            [
                ['transparent', dict.bgTransparent],
                ['solid', dict.bgSolid],
                ['gradient', dict.bgGradient]
            ].forEach(([mode, lbl]) => {
                addChip(lbl, {
                    active: !state.customBgImg && state.bgMode === mode,
                    onClick: () => {
                        state.bgMode = mode; state.customBgImg = null;
                        document.getElementById('btnClearCustomBg').classList.add('hidden');
                        syncBgSidebarUI(); saveHistory(); renderCard(); renderMobileTabStrip();
                    }
                });
            });
            if (state.bgMode !== 'transparent') {
                addColorChip(dict.lblColor1, state.bgColor1, val => { state.bgColor1 = val; document.getElementById('bgColor1').value = val; renderCard(); });
            }
            if (state.bgMode === 'gradient') {
                addColorChip(dict.lblColor2, state.bgColor2, val => { state.bgColor2 = val; document.getElementById('bgColor2').value = val; renderCard(); });
                addChip(state.bgGradientType === 'radial' ? dict.optRadial : dict.optLinear, {
                    onClick: () => {
                        state.bgGradientType = state.bgGradientType === 'radial' ? 'linear' : 'radial';
                        document.getElementById('bgGradientType').value = state.bgGradientType;
                        renderCard(); renderMobileTabStrip();
                    }
                });
                addRangeChip(dict.lblAngle, 0, 360, state.bgGradientAngle, val => {
                    state.bgGradientAngle = val;
                    document.getElementById('bgGradientAngle').value = val;
                    document.getElementById('valSideAngle').textContent = `${val}°`;
                    renderCard();
                });
            }
            addChip(isEn ? '🖼️ Custom BG' : '🖼️ कस्टम BG', { onClick: () => document.getElementById('inputCustomBg').click() });
            if (state.customBgImg) {
                addChip(`✕ ${dict.btnRemove}`, { onClick: () => { document.getElementById('btnClearCustomBg').click(); renderMobileTabStrip(); } });
            }
            addChip(`${dict.lblSparkles}: ${state.sparkles.visible ? 'ON' : 'OFF'}`, {
                active: state.sparkles.visible,
                onClick: () => {
                    const cb = document.getElementById('toggleSparkles');
                    cb.checked = !cb.checked; state.sparkles.visible = cb.checked; renderCard(); renderMobileTabStrip();
                }
            });
            addRangeChip(isEn ? 'Sparkles' : 'सितारे', 10, 150, state.sparkles.count, val => {
                state.sparkles.count = val; document.getElementById('sparkleCount').value = val; renderCard();
            });
            if (state.visiting.active) {
                [['left', dict.vcLayoutLeft], ['center', dict.vcLayoutCenter], ['split', dict.vcLayoutSplit]].forEach(([lay, lbl]) => {
                    addChip(lbl, {
                        active: state.visiting.layout === lay,
                        accent: 'emerald',
                        onClick: () => {
                            const b = Array.from(document.querySelectorAll('.vc-layout-btn')).find(x => x.dataset.vclayout === lay);
                            if (b) b.click();
                            renderMobileTabStrip();
                        }
                    });
                });
                addColorChip(dict.lblAccent, state.visiting.accentColor, val => {
                    state.visiting.accentColor = val; state.frame.color = val; state.corner.color = val;
                    document.getElementById('vcAccentColor').value = val;
                    document.getElementById('frameColor').value = val;
                    document.getElementById('cornerColor').value = val;
                    renderCard();
                });
                addChip(`${isEn ? 'Logo' : 'लोगो'}: ${state.logo.visible ? 'ON' : 'OFF'}`, {
                    active: state.logo.visible, accent: 'emerald',
                    onClick: () => { document.getElementById('vcToggleLogo').click(); renderMobileTabStrip(); }
                });
                addChip(dict.btnUploadLogo, { accent: 'emerald', onClick: () => document.getElementById('vcInputLogo').click() });
            }
        } else if (tab === 'tab-frames') {
            addChip(isEn ? '🖼️ Browse Frame' : '🖼️ फ्रेम अपलोड', { accent: 'emerald', onClick: () => document.getElementById('inputCustomFrame').click() });
            FRAMES.forEach((fr, idx) => {
                addChip(isEn ? fr.nameEn : fr.name, {
                    active: state.frame.type === fr.id,
                    onClick: () => { const b = document.getElementById('frameGrid')?.children[idx]; if (b) b.click(); renderMobileTabStrip(); }
                });
            });
            customFrames.forEach((cf, idx) => {
                addChip(`🖼️ ${cf.name}`, {
                    active: state.frame.type === cf.id,
                    onClick: () => { const b = document.getElementById('frameGrid')?.children[FRAMES.length + idx]; if (b) b.click(); renderMobileTabStrip(); }
                });
            });
            addColorChip(dict.lblColor, state.frame.color, val => { state.frame.color = val; document.getElementById('frameColor').value = val; renderCard(); });
            addRangeChip(dict.lblThickness, 2, 18, state.frame.thickness, val => { state.frame.thickness = val; document.getElementById('frameThickness').value = val; renderCard(); });
            addRangeChip(dict.lblInset, 0, 90, state.frame.inset, val => { state.frame.inset = val; document.getElementById('frameInset').value = val; renderCard(); });
            addRangeChip(dict.lblOpacity, 15, 100, Math.round(state.frame.opacity * 100), val => { state.frame.opacity = val / 100; document.getElementById('frameOpacity').value = val; renderCard(); });
            if (state.frame.type.startsWith('custom-frame-')) {
                addChip(`✕ ${dict.btnRemove}`, { onClick: () => document.getElementById('btnClearCustomFrame').click() });
            }
        } else if (tab === 'tab-corners') {
            addChip(isEn ? '💠 Browse Corner' : '💠 कॉर्नर अपलोड', { accent: 'emerald', onClick: () => document.getElementById('inputCustomCorner').click() });
            [
                ['all', dict.cplaceAll],
                ['top', dict.cplaceTop],
                ['bottom', dict.cplaceBot]
            ].forEach(([pl, lbl]) => {
                addChip(lbl, {
                    active: state.corner.placement === pl,
                    onClick: () => {
                        state.corner.placement = pl;
                        document.querySelectorAll('.cplace-btn').forEach(x => {
                            const act = x.dataset.cplace === pl;
                            x.classList.toggle('bg-amber-500', act);
                            x.classList.toggle('text-slate-950', act);
                            x.classList.toggle('bg-slate-800', !act);
                            x.classList.toggle('text-slate-300', !act);
                        });
                        renderCard(); renderMobileTabStrip();
                    }
                });
            });
            CORNERS.forEach((co, idx) => {
                addChip(isEn ? co.nameEn : co.name, {
                    active: state.corner.type === co.id,
                    onClick: () => { const b = document.getElementById('cornerGrid')?.children[idx]; if (b) b.click(); renderMobileTabStrip(); }
                });
            });
            customCorners.forEach((cc, idx) => {
                addChip(`💠 ${cc.name}`, {
                    active: state.corner.type === cc.id,
                    onClick: () => { const b = document.getElementById('cornerGrid')?.children[CORNERS.length + idx]; if (b) b.click(); renderMobileTabStrip(); }
                });
            });
            addColorChip(dict.lblColor, state.corner.color, val => { state.corner.color = val; document.getElementById('cornerColor').value = val; renderCard(); });
            addRangeChip(dict.lblCornerSize, 60, 240, state.corner.size, val => { state.corner.size = val; document.getElementById('cornerSize').value = val; renderCard(); });
            addRangeChip(dict.lblOpacity, 15, 100, Math.round(state.corner.opacity * 100), val => { state.corner.opacity = val / 100; document.getElementById('cornerOpacity').value = val; renderCard(); });
            if (state.corner.type.startsWith('custom-corner-')) {
                addChip(`✕ ${dict.btnRemove}`, { onClick: () => document.getElementById('btnClearCustomCorner').click() });
            }
        } else if (tab === 'tab-center') {
            addChip(dict.btnAddCenter, { accent: 'emerald', onClick: () => { document.getElementById('btnAddCenterLayer').click(); renderMobileTabStrip(); } });
            addChip(isEn ? '➕ PNG Sticker' : '➕ स्टिकर', { onClick: () => document.getElementById('inputSticker').click() });
            const activeC = state.centers.find(x => x.id === state.activeCenterId);
            CENTERPIECES.forEach((cp, idx) => {
                addChip(`${cp.icon} ${isEn ? cp.nameEn : cp.name}`, {
                    active: activeC && activeC.type === cp.id,
                    onClick: () => { const b = document.getElementById('centerGrid')?.children[idx]; if (b) b.click(); renderMobileTabStrip(); }
                });
            });
            if (activeC) {
                addColorChip(dict.lblColor, activeC.color, val => { activeC.color = val; document.getElementById('centerColor').value = val; renderCard(); });
                addRangeChip(dict.lblSize, 35, 170, Math.round(activeC.scale * 100), val => { activeC.scale = val / 100; document.getElementById('centerScale').value = val; renderCard(); });
                addRangeChip(dict.lblOpacity, 15, 100, Math.round(activeC.opacity * 100), val => { activeC.opacity = val / 100; document.getElementById('centerOpacity').value = val; renderCard(); });
                addRangeChip(dict.lblGlow, 0, 40, activeC.glow, val => { activeC.glow = val; document.getElementById('centerGlow').value = val; renderCard(); });
            }
        } else if (tab === 'tab-fonts') {
            const curT = getTxt();
            if (inputRow && curT) {
                inputRow.classList.remove('hidden');
                const ta = document.createElement('textarea');
                ta.id = 'mobileTxtContent';
                ta.rows = 1;
                ta.value = curT.text;
                ta.placeholder = dict.phTxtContent;
                ta.className = 'w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-[18px] sm:text-xs text-white focus:border-amber-500 focus:outline-none resize-none';
                ta.oninput = e => {
                    const t = getTxt();
                    if (t) {
                        t.text = e.target.value;
                        document.getElementById('txtContent').value = e.target.value;
                        showTextFormatBar(true);
                        renderCard();
                    }
                };
                inputRow.appendChild(ta);
            }
            addChip(dict.btnAddText, { accent: 'emerald', onClick: () => { document.getElementById('btnAddText').click(); renderMobileTabStrip(); } });
            state.texts.forEach(t => {
                addChip(isEn && t.labelEn ? t.labelEn : t.label, {
                    active: t.id === state.activeTextId,
                    onClick: () => { state.activeTextId = t.id; state.selectedId = t.id; renderTextLayerPills(); syncTextEditorUI(); showTextFormatBar(true); updateSelectedUI(); renderCard(); renderMobileTabStrip(); }
                });
            });
            if (curT) {
                addColorChip(dict.lblColor, curT.color, val => {
                    curT.color = val; curT.goldGrad = false;
                    document.getElementById('txtColor').value = val;
                    document.getElementById('txtGoldGrad').checked = false;
                    renderCard();
                });
                addColorChip(dict.lblOutline, curT.strokeColor, val => { curT.strokeColor = val; document.getElementById('txtStrokeColor').value = val; renderCard(); });
                addRangeChip(dict.lblSize, 18, 175, curT.size, val => { curT.size = val; document.getElementById('txtSize').value = val; document.getElementById('valTxtSize').textContent = `${val}px`; renderCard(); });
                addRangeChip(dict.lblShadow, 0, 40, curT.shadow, val => { curT.shadow = val; document.getElementById('txtShadow').value = val; document.getElementById('valTxtShadow').textContent = val; renderCard(); });
                addRangeChip(dict.lblThickness, 0, 16, curT.strokeWidth, val => { curT.strokeWidth = val; document.getElementById('txtStrokeWidth').value = val; renderCard(); });
            }
            addChip(dict.lblGoldGrad, {
                active: !!curT?.goldGrad,
                onClick: () => {
                    const cb = document.getElementById('txtGoldGrad');
                    cb.checked = !cb.checked; if (curT) curT.goldGrad = cb.checked; renderCard(); renderMobileTabStrip();
                }
            });
            addChip('B', { active: curT?.bold, onClick: () => { document.getElementById('btnTxtBold').click(); renderMobileTabStrip(); } });
            addChip('I', { active: curT?.italic, onClick: () => { document.getElementById('btnTxtItalic').click(); renderMobileTabStrip(); } });
            addChip('⬅', { active: curT?.align === 'left', onClick: () => { document.getElementById('btnAlignL').click(); renderMobileTabStrip(); } });
            addChip('↔', { active: !curT || curT.align === 'center', onClick: () => { document.getElementById('btnAlignC').click(); renderMobileTabStrip(); } });
            addChip('➡', { active: curT?.align === 'right', onClick: () => { document.getElementById('btnAlignR').click(); renderMobileTabStrip(); } });
            [
                [dict.presetDiwali, isEn ? 'Wishing You a Very Happy Diwali' : 'आप सभी को दीपावली की हार्दिक शुभकामनाएं'],
                [dict.presetBirthday, isEn ? 'Wishing You a Very Happy Birthday' : 'जन्मदिन की हार्दिक बधाई'],
                [dict.presetHoli, isEn ? 'Happy & Colorful Holi Greetings' : 'रंगों के पर्व होली की शुभकामनाएं'],
                [dict.presetWelcome, isEn ? 'Warm Welcome & Heartiest Congratulations' : 'हार्दिक स्वागत एवं अभिनंदन']
            ].forEach(([lbl, msg]) => {
                addChip(lbl, {
                    onClick: () => {
                        const t = getTxt();
                        if (t) { t.text = msg; syncTextEditorUI(); renderCard(); renderMobileTabStrip(); }
                    }
                });
            });
            HINDI_FONTS.forEach((fn, idx) => {
                addChip(fn.family, {
                    active: curT && curT.font === fn.family,
                    fontFamily: fn.family,
                    onClick: () => { const b = document.getElementById('fontGrid')?.children[idx]; if (b) b.click(); renderMobileTabStrip(); }
                });
            });
        } else if (tab === 'tab-photo') {
            addChip(`📷 ${dict.btnCamera}`, { accent: 'emerald', onClick: () => document.getElementById('btnOpenCamera').click() });
            addChip(`🖼️ ${dict.btnGallery}`, { onClick: () => document.getElementById('inputUserPhoto').click() });
            addChip(dict.btnAutoAI, { onClick: () => document.getElementById('btnAutoRemoveBg').click() });
            addChip(dict.btnBgStudio, { onClick: () => document.getElementById('btnOpenBgStudio').click() });
            addRangeChip(isEn ? 'Edge Blur' : 'एज ब्लर', 0, 35, state.photo.feather, val => { state.photo.feather = val; document.getElementById('sliderFeather').value = val; document.getElementById('valFeather').textContent = `${val}px`; rebuildProcessedPortrait(); renderCard(); });
            addRangeChip(isEn ? 'Edge Trim' : 'किनारा', 0, 15, state.photo.choke, val => { state.photo.choke = val; document.getElementById('sliderChoke').value = val; document.getElementById('valChoke').textContent = `${val}px`; rebuildProcessedPortrait(); renderCard(); });
            addRangeChip(isEn ? 'Bottom Fade' : 'नीचे फेड', 0, 60, state.photo.bottomFade, val => { state.photo.bottomFade = val; document.getElementById('sliderBottomFade').value = val; document.getElementById('valBottomFade').textContent = `${val}%`; rebuildProcessedPortrait(); renderCard(); });
            addChip(`${isEn ? '✨ Aura Glow' : '✨ ग्लो'}: ${state.photo.glowEnabled ? 'ON' : 'OFF'}`, {
                active: state.photo.glowEnabled,
                onClick: () => {
                    const cb = document.getElementById('toggleGlow');
                    cb.checked = !cb.checked; state.photo.glowEnabled = cb.checked; renderCard(); renderMobileTabStrip();
                }
            });
            addColorChip(dict.lblGlow, state.photo.glowColor, val => { state.photo.glowColor = val; document.getElementById('inputGlowColor').value = val; renderCard(); });
            addRangeChip(dict.lblGlow, 0, 45, state.photo.glowSize, val => { state.photo.glowSize = val; document.getElementById('sliderGlow').value = val; renderCard(); });
            addRangeChip(dict.lblSize, 35, 220, Math.round(state.photo.scale * 100), val => { state.photo.scale = val / 100; document.getElementById('sliderPhotoScale').value = val; renderCard(); });
            addRangeChip(dict.lblRotate, -45, 45, state.photo.rotate, val => { state.photo.rotate = val; document.getElementById('sliderPhotoRotate').value = val; renderCard(); });
            addRangeChip(dict.lblBrightness, 60, 150, state.photo.brightness, val => { state.photo.brightness = val; document.getElementById('sliderBrightness').value = val; renderCard(); });
            addRangeChip(dict.lblContrast, 60, 150, state.photo.contrast, val => { state.photo.contrast = val; document.getElementById('sliderContrast').value = val; renderCard(); });
            addChip(dict.btnFlip, { onClick: () => document.getElementById('btnFlipPhoto').click() });
            addChip(dict.btnResetPos, { onClick: () => document.getElementById('btnResetPhotoPos').click() });
            if (state.photo.hasPhoto) {
                addChip(`🗑️ ${dict.btnRemove}`, { onClick: () => { document.getElementById('btnRemovePhoto').click(); renderMobileTabStrip(); } });
            }
        } else if (tab === 'tab-footer') {
            if (inputRow) {
                inputRow.classList.remove('hidden');
                const rowWrap = document.createElement('div');
                rowWrap.className = 'flex flex-nowrap items-center gap-2 overflow-x-auto touch-pan-x no-scrollbar';
                [
                    ['inputMemberName', 'memberName', dict.phMemberName],
                    ['inputSocial1', 'social1', 'Facebook / X'],
                    ['inputSocial2', 'social2', 'Instagram / YouTube'],
                    ['inputWebsite', 'website', dict.phWebsite],
                    ['inputSideCredit', 'sideCredit', dict.phSideCredit]
                ].forEach(([srcId, key, ph]) => {
                    const inp = document.createElement('input');
                    inp.type = 'text';
                    inp.value = state.footer[key] || '';
                    inp.placeholder = ph;
                    inp.className = 'shrink-0 w-44 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-[18px] sm:text-xs text-white focus:border-amber-400 focus:outline-none';
                    inp.oninput = e => {
                        state.footer[key] = e.target.value;
                        const desk = document.getElementById(srcId);
                        if (desk) desk.value = e.target.value;
                        renderCard();
                    };
                    rowWrap.appendChild(inp);
                });
                inputRow.appendChild(rowWrap);
                enableHorizontalDrag(rowWrap);
            }
            addChip(`${isEn ? 'Footer' : 'फुटर'}: ${state.footer.visible ? 'ON' : 'OFF'}`, {
                active: state.footer.visible,
                onClick: () => {
                    const cb = document.getElementById('toggleFooter');
                    cb.checked = !cb.checked; state.footer.visible = cb.checked; renderCard(); renderMobileTabStrip();
                }
            });
            addColorChip(dict.lblStrip, state.footer.bgColor, val => { state.footer.bgColor = val; document.getElementById('footerBgColor').value = val; renderCard(); });
            addColorChip(dict.lblBorder, state.footer.stripeColor, val => { state.footer.stripeColor = val; document.getElementById('footerStripeColor').value = val; renderCard(); });
            addColorChip(dict.lblText, state.footer.textColor, val => { state.footer.textColor = val; document.getElementById('footerTextColor').value = val; renderCard(); });
            addRangeChip(dict.lblFooterH, 55, 130, state.footer.height, val => { state.footer.height = val; document.getElementById('footerHeight').value = val; renderCard(); });
            addChip(`${isEn ? 'Logo' : 'लोगो'}: ${state.logo.visible ? 'ON' : 'OFF'}`, {
                active: state.logo.visible,
                onClick: () => {
                    const cb = document.getElementById('toggleLogo');
                    cb.checked = !cb.checked; state.logo.visible = cb.checked; renderCard(); renderMobileTabStrip();
                }
            });
            addRangeChip(dict.lblSize, 55, 160, state.logo.size, val => { state.logo.size = val; document.getElementById('logoSize').value = val; renderCard(); });
            addChip(`🪷 ${dict.btnUploadLogo}`, { accent: 'emerald', onClick: () => document.getElementById('inputLogo').click() });
            addChip(dict.btnDefault, { onClick: () => document.getElementById('btnResetLogo').click() });
        }
        if (resetScroll) {
            strip.scrollLeft = 0;
            if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(() => { strip.scrollLeft = 0; });
            }
        } else {
            strip.scrollLeft = prevScroll;
        }
    }

    function enableHorizontalDrag(el) {
        if (!el || el._hDragInit) return;
        el._hDragInit = true;
        let isDown = false, startX = 0, scrollStart = 0, dragged = false;
        el.addEventListener('touchstart', () => { isDown = false; dragged = false; }, { passive: true });
        el.addEventListener('mousedown', e => {
            if (e.target && e.target.closest && e.target.closest('input, select, textarea, label')) return;
            isDown = true; dragged = false;
            startX = e.pageX; scrollStart = el.scrollLeft;
        });
        window.addEventListener('mousemove', e => {
            if (!isDown) return;
            const dx = e.pageX - startX;
            if (Math.abs(dx) > 5) dragged = true;
            if (dragged) el.scrollLeft = scrollStart - dx;
        });
        window.addEventListener('mouseup', () => {
            isDown = false;
            if (dragged) setTimeout(() => { dragged = false; }, 0);
        });
        el.addEventListener('click', e => {
            if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
        }, true);
    }

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => openTab(btn.dataset.tab));
    });

    // Sidebar BG Mode Switcher
    document.querySelectorAll('.bgmode-btn').forEach(btn => {
        btn.onclick = () => {
            state.bgMode = btn.dataset.bgmode;
            state.customBgImg = null;
            document.getElementById('btnClearCustomBg').classList.add('hidden');
            syncBgSidebarUI(); saveHistory(); renderCard();
        };
    });

    function deleteSelectedItem() {
        const id = state.selectedId;
        if (!id) {
            showToast(state.lang === 'en' ? 'Select an item on the card first to delete.' : 'हटाने के लिए पहले कार्ड पर किसी आइटम को चुनें।', 'info');
            return;
        }
        if (id === 'photo') { state.photo.hasPhoto = false; document.getElementById('btnRemovePhoto').classList.add('hidden'); }
        else if (id === 'logo') { state.logo.visible = false; document.getElementById('toggleLogo').checked = false; }
        else if (id.startsWith('text-')) {
            state.texts = state.texts.filter(x => x.id !== id);
            state.activeTextId = state.texts[0]?.id || null;
            renderTextLayerPills();
            syncTextEditorUI();
        }
        else if (id.startsWith('center-')) state.centers = state.centers.filter(x => x.id !== id);
        else if (id.startsWith('sticker-')) state.stickers = state.stickers.filter(x => x.id !== id);
        state.selectedId = null;
        saveHistory();
        renderCard();
        renderMobileTabStrip();
        updateSelectedUI();
    }

    document.getElementById('btnDeselect').onclick = () => { state.selectedId = null; showTextFormatBar(false); updateSelectedUI(); renderCard(); };
    document.getElementById('btnDeleteSel').onclick = deleteSelectedItem;
    document.getElementById('btnTopDelete').onclick = deleteSelectedItem;
    document.getElementById('btnDuplicateSel').onclick = () => {
        const id = state.selectedId; if (!id) return;
        if (id.startsWith('text-')) {
            const orig = state.texts.find(x => x.id === id);
            if (orig) { const copy = { ...orig, id: `text-${Date.now()}`, label: `${orig.label} कॉपी`, labelEn: `${orig.labelEn || orig.label} Copy`, x: orig.x + 30, y: orig.y + 30 }; state.texts.push(copy); state.selectedId = copy.id; state.activeTextId = copy.id; renderTextLayerPills(); }
        } else if (id.startsWith('center-')) {
            const orig = state.centers.find(x => x.id === id);
            if (orig) { const copy = { ...orig, id: `center-${Date.now()}`, x: orig.x + 40, y: orig.y + 40 }; state.centers.push(copy); state.selectedId = copy.id; state.activeCenterId = copy.id; }
        }
        saveHistory(); renderCard(); updateSelectedUI();
    };
    document.getElementById('btnBringFwd').onclick = () => {
        const id = state.selectedId;
        if (id && id.startsWith('center-')) { const i = state.centers.findIndex(x => x.id === id); if (i >= 0 && i < state.centers.length - 1) { [state.centers[i], state.centers[i + 1]] = [state.centers[i + 1], state.centers[i]]; renderCard(); } }
    };
    document.getElementById('btnSendBack').onclick = () => {
        const id = state.selectedId;
        if (id && id.startsWith('center-')) { const i = state.centers.findIndex(x => x.id === id); if (i > 0) { [state.centers[i], state.centers[i - 1]] = [state.centers[i - 1], state.centers[i]]; renderCard(); } }
    };

    document.getElementById('btnUndo').onclick = () => { if (historyStack.length > 1) { redoStack.push(historyStack.pop()); applySnapshot(historyStack[historyStack.length - 1]); } };
    document.getElementById('btnRedo').onclick = () => { if (redoStack.length > 0) { const s = redoStack.pop(); historyStack.push(s); applySnapshot(s); } };

    document.getElementById('bgColor1').oninput = e => { state.bgColor1 = e.target.value; renderCard(); };
    document.getElementById('bgColor2').oninput = e => { state.bgColor2 = e.target.value; renderCard(); };
    document.getElementById('bgGradientType').onchange = e => { state.bgGradientType = e.target.value; renderCard(); };
    document.getElementById('bgGradientAngle').oninput = e => { state.bgGradientAngle = parseInt(e.target.value, 10); document.getElementById('valSideAngle').textContent = `${state.bgGradientAngle}°`; renderCard(); };
    document.getElementById('toggleSparkles').onchange = e => { state.sparkles.visible = e.target.checked; renderCard(); };
    document.getElementById('sparkleCount').oninput = e => { state.sparkles.count = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('inputCustomBg').onchange = e => { const f = e.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => { state.customBgImg = img; document.getElementById('btnClearCustomBg').classList.remove('hidden'); updateMetaBadge(); renderCard(); }; img.src = URL.createObjectURL(f); };
    document.getElementById('btnClearCustomBg').onclick = () => { state.customBgImg = null; document.getElementById('btnClearCustomBg').classList.add('hidden'); updateMetaBadge(); renderCard(); };

    function syncCustomFrameCornerButtons() {
        const bf = document.getElementById('btnClearCustomFrame');
        const bc = document.getElementById('btnClearCustomCorner');
        if (bf) bf.classList.toggle('hidden', !state.frame.type.startsWith('custom-frame-'));
        if (bc) bc.classList.toggle('hidden', !state.corner.type.startsWith('custom-corner-'));
    }

    document.getElementById('frameColor').oninput = e => { state.frame.color = e.target.value; renderCard(); };
    document.getElementById('frameThickness').oninput = e => { state.frame.thickness = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('frameInset').oninput = e => { state.frame.inset = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('frameOpacity').oninput = e => { state.frame.opacity = parseInt(e.target.value, 10) / 100; renderCard(); };
    document.getElementById('inputCustomFrame').onchange = e => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        files.forEach(f => {
            const src = URL.createObjectURL(f);
            const img = new Image();
            img.onload = () => {
                const id = `custom-frame-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
                const name = f.name.replace(/\.[^/.]+$/, '').slice(0, 14) || 'Frame';
                customFrames.push({ id, name, img, src });
                state.frame.type = id;
                buildVisualGrids(); saveHistory(); renderCard();
                showToast(state.lang === 'en' ? `Frame "${name}" uploaded!` : `फ्रेम "${name}" अपलोड हो गया!`, 'success');
            };
            img.src = src;
        });
        e.target.value = '';
    };
    document.getElementById('btnClearCustomFrame').onclick = () => {
        state.frame.type = 'none';
        buildVisualGrids(); saveHistory(); renderCard();
    };

    document.getElementById('cornerColor').oninput = e => { state.corner.color = e.target.value; renderCard(); };
    document.getElementById('cornerSize').oninput = e => { state.corner.size = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('cornerOpacity').oninput = e => { state.corner.opacity = parseInt(e.target.value, 10) / 100; renderCard(); };
    document.getElementById('inputCustomCorner').onchange = e => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        files.forEach(f => {
            const src = URL.createObjectURL(f);
            const img = new Image();
            img.onload = () => {
                const id = `custom-corner-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
                const name = f.name.replace(/\.[^/.]+$/, '').slice(0, 14) || 'Corner';
                customCorners.push({ id, name, img, src });
                state.corner.type = id;
                buildVisualGrids(); saveHistory(); renderCard();
                showToast(state.lang === 'en' ? `Corner "${name}" uploaded!` : `कॉर्नर "${name}" अपलोड हो गया!`, 'success');
            };
            img.src = src;
        });
        e.target.value = '';
    };
    document.getElementById('btnClearCustomCorner').onclick = () => {
        state.corner.type = 'none';
        buildVisualGrids(); saveHistory(); renderCard();
    };
    document.querySelectorAll('.cplace-btn').forEach(b => b.onclick = () => {
        document.querySelectorAll('.cplace-btn').forEach(x => { x.classList.remove('bg-amber-500', 'text-slate-950'); x.classList.add('bg-slate-800', 'text-slate-300'); });
        b.classList.add('bg-amber-500', 'text-slate-950'); b.classList.remove('bg-slate-800', 'text-slate-300');
        state.corner.placement = b.dataset.cplace; renderCard();
    });

    document.getElementById('btnAddCenterLayer').onclick = () => {
        const id = `center-${Date.now()}`;
        state.centers.push({ id, type: 'royal_lotus', label: 'शाही कमल', labelEn: 'Royal Lotus', x: Math.round(state.width / 2), y: Math.round(state.height / 2), scale: 0.9, color: '#f59e0b', opacity: 1.0, glow: 15 });
        state.activeCenterId = id; state.selectedId = id; syncCenterUI(); saveHistory(); renderCard(); updateSelectedUI();
    };
    document.getElementById('centerColor').oninput = e => { const c = state.centers.find(x => x.id === state.activeCenterId); if (c) { c.color = e.target.value; renderCard(); } };
    document.getElementById('centerScale').oninput = e => { const c = state.centers.find(x => x.id === state.activeCenterId); if (c) { c.scale = parseInt(e.target.value, 10) / 100; renderCard(); } };
    document.getElementById('centerOpacity').oninput = e => { const c = state.centers.find(x => x.id === state.activeCenterId); if (c) { c.opacity = parseInt(e.target.value, 10) / 100; renderCard(); } };
    document.getElementById('centerGlow').oninput = e => { const c = state.centers.find(x => x.id === state.activeCenterId); if (c) { c.glow = parseInt(e.target.value, 10); renderCard(); } };
    document.getElementById('inputSticker').onchange = e => { const f = e.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => { const id = `sticker-${Date.now()}`; state.stickers.push({ id, img, x: Math.round(state.width / 2), y: Math.round(state.height / 2), scale: 1 }); state.selectedId = id; renderCard(); updateSelectedUI(); }; img.src = URL.createObjectURL(f); };

    const getTxt = () => state.texts.find(x => x.id === state.activeTextId);
    document.getElementById('txtContent').oninput = e => { const t = getTxt(); if (t) { t.text = e.target.value; showTextFormatBar(true); renderCard(); } };
    document.getElementById('txtSize').oninput = e => { const t = getTxt(); if (t) { t.size = parseInt(e.target.value, 10); document.getElementById('valTxtSize').textContent = `${t.size}px`; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('txtShadow').oninput = e => { const t = getTxt(); if (t) { t.shadow = parseInt(e.target.value, 10); document.getElementById('valTxtShadow').textContent = t.shadow; renderCard(); } };
    document.getElementById('txtColor').oninput = e => { const t = getTxt(); if (t) { t.color = e.target.value; t.goldGrad = false; document.getElementById('txtGoldGrad').checked = false; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('txtStrokeColor').oninput = e => { const t = getTxt(); if (t) { t.strokeColor = e.target.value; renderCard(); } };
    document.getElementById('txtStrokeWidth').oninput = e => { const t = getTxt(); if (t) { t.strokeWidth = parseInt(e.target.value, 10); syncTextFormatBar(t); renderCard(); } };
    document.getElementById('txtGoldGrad').onchange = e => { const t = getTxt(); if (t) { t.goldGrad = e.target.checked; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('btnTxtBold').onclick = () => { const t = getTxt(); if (t) { t.bold = !t.bold; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('btnTxtItalic').onclick = () => { const t = getTxt(); if (t) { t.italic = !t.italic; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('btnAlignL').onclick = () => { const t = getTxt(); if (t) { t.align = 'left'; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('btnAlignC').onclick = () => { const t = getTxt(); if (t) { t.align = 'center'; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('btnAlignR').onclick = () => { const t = getTxt(); if (t) { t.align = 'right'; syncTextFormatBar(t); renderCard(); } };
    document.getElementById('btnAddText').onclick = () => {
        const id = `text-${Date.now()}`;
        const num = state.texts.length + 1;
        state.texts.push({ id, label: `टेक्स्ट ${num}`, labelEn: `Text ${num}`, text: state.lang === 'en' ? 'New Message' : 'नया संदेश', x: Math.round(state.width / 2), y: Math.round(state.height / 2), size: 42, font: 'Noto Sans Devanagari', color: '#ffffff', goldGrad: false, strokeColor: '#000000', strokeWidth: 0, shadow: 10, bold: true, italic: false, align: 'center' });
        state.activeTextId = id; state.selectedId = id; renderTextLayerPills(); syncTextEditorUI(); showTextFormatBar(true); saveHistory(); renderCard(); updateSelectedUI();
    };

    // Text Formatting Pill Bar Bindings
    document.getElementById('fmtAddText').onclick = () => document.getElementById('btnAddText').click();
    document.getElementById('fmtColorInput').oninput = e => {
        const t = getTxt();
        if (t) { t.color = e.target.value; t.goldGrad = false; syncTextEditorUI(); renderCard(); }
    };
    document.getElementById('fmtFontSelect').onchange = e => {
        const t = getTxt();
        if (t) { t.font = e.target.value; syncTextEditorUI(); saveHistory(); renderCard(); renderMobileTabStrip(); }
    };
    document.getElementById('fmtSizeMinus').onclick = () => {
        const t = getTxt();
        if (t) { t.size = Math.max(18, t.size - 4); syncTextEditorUI(); saveHistory(); renderCard(); }
    };
    document.getElementById('fmtSizePlus').onclick = () => {
        const t = getTxt();
        if (t) { t.size = Math.min(185, t.size + 4); syncTextEditorUI(); saveHistory(); renderCard(); }
    };
    document.getElementById('fmtBold').onclick = () => { const t = getTxt(); if (t) { t.bold = !t.bold; syncTextEditorUI(); saveHistory(); renderCard(); renderMobileTabStrip(); } };
    document.getElementById('fmtItalic').onclick = () => { const t = getTxt(); if (t) { t.italic = !t.italic; syncTextEditorUI(); saveHistory(); renderCard(); renderMobileTabStrip(); } };
    document.getElementById('fmtUnderline').onclick = () => { const t = getTxt(); if (t) { t.underline = !t.underline; syncTextEditorUI(); saveHistory(); renderCard(); } };
    document.getElementById('fmtStrike').onclick = () => { const t = getTxt(); if (t) { t.strike = !t.strike; syncTextEditorUI(); saveHistory(); renderCard(); } };
    document.getElementById('fmtCase').onclick = () => {
        const t = getTxt();
        if (!t) return;
        const order = ['none', 'upper', 'lower', 'title'];
        t.textCase = order[(order.indexOf(t.textCase || 'none') + 1) % order.length];
        syncTextEditorUI(); saveHistory(); renderCard();
    };
    document.getElementById('fmtAlign').onclick = () => {
        const t = getTxt();
        if (!t) return;
        const order = ['left', 'center', 'right'];
        t.align = order[(order.indexOf(t.align || 'center') + 1) % order.length];
        syncTextEditorUI(); saveHistory(); renderCard(); renderMobileTabStrip();
    };
    document.getElementById('fmtBullets').onclick = () => {
        const t = getTxt();
        if (!t) return;
        const lines = t.text.split('\n');
        const allBulleted = lines.every(l => !l.trim() || l.trim().startsWith('• '));
        t.text = lines.map(l => {
            if (!l.trim()) return l;
            return allBulleted ? l.replace(/^\s*•\s*/, '') : `• ${l.trim()}`;
        }).join('\n');
        syncTextEditorUI(); saveHistory(); renderCard();
    };
    document.getElementById('fmtStyle').onclick = () => {
        const t = getTxt();
        if (!t) return;
        if (!t.goldGrad && t.strokeWidth === 0) {
            t.goldGrad = true; t.strokeColor = '#7c2d12'; t.strokeWidth = 3; t.shadow = 18;
        } else if (t.goldGrad) {
            t.goldGrad = false; t.color = '#ffffff'; t.strokeColor = '#000000'; t.strokeWidth = 3; t.shadow = 16;
        } else {
            t.goldGrad = false; t.strokeWidth = 0; t.shadow = 10;
        }
        syncTextEditorUI(); saveHistory(); renderCard(); renderMobileTabStrip();
    };
    document.getElementById('fmtSpacing').onclick = () => {
        const t = getTxt();
        if (!t) return;
        const steps = [0, 3, 7, 12];
        t.letterSpacing = steps[(steps.indexOf(t.letterSpacing || 0) + 1) % steps.length];
        syncTextEditorUI(); saveHistory(); renderCard();
    };
    document.getElementById('fmtDone').onclick = () => {
        showTextFormatBar(false);
        saveHistory();
        renderCard();
    };

    // Camera & BG Studio bindings
    document.getElementById('btnOpenCamera').onclick = () => { cameraModal.classList.remove('hidden'); startCamera(); };
    document.getElementById('btnCloseCamera').onclick = () => { if (cameraStream) cameraStream.getTracks().forEach(t => t.stop()); cameraModal.classList.add('hidden'); };
    document.getElementById('btnFlipCamera').onclick = () => { facingMode = facingMode === 'user' ? 'environment' : 'user'; startCamera(); };
    document.getElementById('btnTimerToggle').onclick = e => { timerEnabled = !timerEnabled; e.target.textContent = timerEnabled ? '⏱️ 3s: ON' : '⏱️ 3s: OFF'; };
    function snapCam() {
        const vw = cameraVideo.videoWidth || 640, vh = cameraVideo.videoHeight || 640;
        cameraPreviewCanvas.width = vw; cameraPreviewCanvas.height = vh;
        const cc = cameraPreviewCanvas.getContext('2d');
        if (facingMode === 'user') { cc.translate(vw, 0); cc.scale(-1, 1); }
        cc.drawImage(cameraVideo, 0, 0, vw, vh);
        cameraVideo.classList.add('hidden'); cameraPreviewCanvas.classList.remove('hidden');
        document.getElementById('camLiveControls').classList.add('hidden'); document.getElementById('camReviewControls').classList.remove('hidden');
    }
    document.getElementById('btnCaptureNow').onclick = () => {
        if (!timerEnabled) { snapCam(); return; }
        const cd = document.getElementById('cameraCountdown'); cd.classList.remove('hidden'); let s = 3; cd.textContent = s;
        const iv = setInterval(() => { s--; if (s <= 0) { clearInterval(iv); cd.classList.add('hidden'); snapCam(); } else cd.textContent = s; }, 1000);
    };
    document.getElementById('btnRetakePhoto').onclick = () => { cameraVideo.classList.remove('hidden'); cameraPreviewCanvas.classList.add('hidden'); document.getElementById('camLiveControls').classList.remove('hidden'); document.getElementById('camReviewControls').classList.add('hidden'); };
    document.getElementById('btnUseCapturedPhoto').onclick = () => { loadPhoto(cameraPreviewCanvas); if (cameraStream) cameraStream.getTracks().forEach(t => t.stop()); cameraModal.classList.add('hidden'); runAutoBgRemove(false); };

    document.getElementById('inputUserPhoto').onchange = e => { const f = e.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => loadPhoto(img); img.src = URL.createObjectURL(f); };
    document.getElementById('btnAutoRemoveBg').onclick = () => runAutoBgRemove(false);
    document.getElementById('btnRemovePhoto').onclick = () => { state.photo.hasPhoto = false; document.getElementById('btnRemovePhoto').classList.add('hidden'); renderCard(); };
    document.getElementById('btnOpenBgStudio').onclick = () => {
        if (!state.photo.cutoutCanvas) { showToast(state.lang === 'en' ? 'Please upload or capture a photo first.' : 'पहले फोटो अपलोड करें या खींचें।', 'error'); return; }
        stUndo = []; studioCanvas.width = state.photo.cutoutCanvas.width; studioCanvas.height = state.photo.cutoutCanvas.height;
        sCtx.clearRect(0, 0, studioCanvas.width, studioCanvas.height); sCtx.drawImage(state.photo.cutoutCanvas, 0, 0);
        document.getElementById('bgStudioModal').classList.remove('hidden');
    };
    document.getElementById('btnCloseBgStudio').onclick = () => document.getElementById('bgStudioModal').classList.add('hidden');
    document.getElementById('btnStudioAutoAI').onclick = () => runAutoBgRemove(true);
    const setStTool = t => {
        studioTool = t;
        document.querySelectorAll('.studio-tool').forEach(b => { b.classList.remove('bg-amber-500', 'text-slate-950'); b.classList.add('text-slate-300'); });
        const id = t === 'magic' ? 'toolMagic' : t === 'erase' ? 'toolErase' : 'toolRestore';
        document.getElementById(id).classList.add('bg-amber-500', 'text-slate-950');
        document.getElementById('ctrlTolerance').classList.toggle('hidden', t !== 'magic');
        document.getElementById('ctrlBrush').classList.toggle('hidden', t === 'magic');
    };
    document.getElementById('toolMagic').onclick = () => setStTool('magic');
    document.getElementById('toolErase').onclick = () => setStTool('erase');
    document.getElementById('toolRestore').onclick = () => setStTool('restore');
    const onStudioDown = e => { if (e.touches) e.preventDefault(); const p = getStPt(e); stUndo.push(cloneCanvas(studioCanvas)); if (studioTool === 'magic') floodRemove(sCtx, studioCanvas.width, studioCanvas.height, p.x, p.y, parseInt(document.getElementById('sliderTolerance').value, 10)); else { isPaint = true; paintSt(p.x, p.y); } };
    const onStudioMove = e => { if (!isPaint) return; if (e.touches) e.preventDefault(); const p = getStPt(e); paintSt(p.x, p.y); };
    studioCanvas.addEventListener('mousedown', onStudioDown);
    studioCanvas.addEventListener('mousemove', onStudioMove);
    window.addEventListener('mouseup', () => { isPaint = false; });
    studioCanvas.addEventListener('touchstart', onStudioDown, { passive: false });
    studioCanvas.addEventListener('touchmove', onStudioMove, { passive: false });
    window.addEventListener('touchend', () => { isPaint = false; });
    document.getElementById('btnStudioUndo').onclick = () => { if (!stUndo.length) return; const p = stUndo.pop(); sCtx.clearRect(0, 0, studioCanvas.width, studioCanvas.height); sCtx.drawImage(p, 0, 0); };
    document.getElementById('btnStudioReset').onclick = () => { if (!state.photo.origCanvas) return; sCtx.clearRect(0, 0, studioCanvas.width, studioCanvas.height); sCtx.drawImage(state.photo.origCanvas, 0, 0); };
    document.getElementById('btnStudioApply').onclick = () => { state.photo.cutoutCanvas = cloneCanvas(studioCanvas); rebuildProcessedPortrait(); renderCard(); document.getElementById('bgStudioModal').classList.add('hidden'); };

    document.getElementById('sliderFeather').oninput = e => { state.photo.feather = parseInt(e.target.value, 10); document.getElementById('valFeather').textContent = `${state.photo.feather}px`; rebuildProcessedPortrait(); renderCard(); };
    document.getElementById('sliderChoke').oninput = e => { state.photo.choke = parseInt(e.target.value, 10); document.getElementById('valChoke').textContent = `${state.photo.choke}px`; rebuildProcessedPortrait(); renderCard(); };
    document.getElementById('sliderBottomFade').oninput = e => { state.photo.bottomFade = parseInt(e.target.value, 10); document.getElementById('valBottomFade').textContent = `${state.photo.bottomFade}%`; rebuildProcessedPortrait(); renderCard(); };
    document.getElementById('toggleGlow').onchange = e => { state.photo.glowEnabled = e.target.checked; renderCard(); };
    document.getElementById('inputGlowColor').oninput = e => { state.photo.glowColor = e.target.value; renderCard(); };
    document.getElementById('sliderGlow').oninput = e => { state.photo.glowSize = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('sliderPhotoScale').oninput = e => { state.photo.scale = parseInt(e.target.value, 10) / 100; renderCard(); };
    document.getElementById('sliderPhotoRotate').oninput = e => { state.photo.rotate = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('sliderBrightness').oninput = e => { state.photo.brightness = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('sliderContrast').oninput = e => { state.photo.contrast = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('btnFlipPhoto').onclick = () => { state.photo.flip = !state.photo.flip; renderCard(); };
    document.getElementById('btnResetPhotoPos').onclick = () => { state.photo.x = Math.round(state.width * 0.78); state.photo.y = Math.round(state.height * 0.76); state.photo.scale = 1; state.photo.rotate = 0; renderCard(); };

    // Footer & Logo bindings
    document.getElementById('toggleFooter').onchange = e => { state.footer.visible = e.target.checked; renderCard(); };
    document.getElementById('footerBgColor').oninput = e => { state.footer.bgColor = e.target.value; renderCard(); };
    document.getElementById('footerStripeColor').oninput = e => { state.footer.stripeColor = e.target.value; renderCard(); };
    document.getElementById('footerTextColor').oninput = e => { state.footer.textColor = e.target.value; renderCard(); };
    document.getElementById('footerHeight').oninput = e => { state.footer.height = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('toggleLogo').onchange = e => { state.logo.visible = e.target.checked; renderCard(); };
    document.getElementById('logoSize').oninput = e => { state.logo.size = parseInt(e.target.value, 10); renderCard(); };
    document.getElementById('inputLogo').onchange = e => { const f = e.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => { state.logo.img = img; renderCard(); }; img.src = URL.createObjectURL(f); };
    document.getElementById('btnResetLogo').onclick = () => { state.logo.img = null; renderCard(); };
    document.getElementById('inputMemberName').oninput = e => { state.footer.memberName = e.target.value; renderCard(); };
    document.getElementById('inputSocial1').oninput = e => { state.footer.social1 = e.target.value; renderCard(); };
    document.getElementById('inputSocial2').oninput = e => { state.footer.social2 = e.target.value; renderCard(); };
    document.getElementById('inputWebsite').oninput = e => { state.footer.website = e.target.value; renderCard(); };
    document.getElementById('inputSideCredit').oninput = e => { state.footer.sideCredit = e.target.value; renderCard(); };

    // Visiting Card Customizer bindings
    const vcFieldMap = [
        ['vcInputCompany', 'company'],
        ['vcInputTagline', 'tagline'],
        ['vcInputName', 'name'],
        ['vcInputRole', 'role'],
        ['vcInputPhone', 'phone'],
        ['vcInputEmail', 'email'],
        ['vcInputWebsite', 'website'],
        ['vcInputAddress', 'address']
    ];
    vcFieldMap.forEach(([elId, key]) => {
        const el = document.getElementById(elId);
        if (el) el.oninput = e => { state.visiting[key] = e.target.value; updateVisitingFieldTexts(); };
    });
    document.getElementById('vcAccentColor').oninput = e => {
        state.visiting.accentColor = e.target.value;
        state.frame.color = e.target.value;
        state.corner.color = e.target.value;
        document.getElementById('frameColor').value = e.target.value;
        document.getElementById('cornerColor').value = e.target.value;
        renderCard();
    };
    document.querySelectorAll('.vc-layout-btn').forEach(b => {
        b.onclick = () => {
            state.visiting.layout = b.dataset.vclayout;
            applyVisitingLayoutPositions();
            syncVisitingUI();
            renderTextLayerPills();
            syncTextEditorUI();
            saveHistory();
            renderCard();
            updateSelectedUI();
        };
    });
    document.getElementById('vcToggleLogo').onchange = e => {
        state.logo.visible = e.target.checked;
        document.getElementById('toggleLogo').checked = e.target.checked;
        renderCard();
    };
    document.getElementById('vcInputLogo').onchange = e => {
        const f = e.target.files[0]; if (!f) return;
        const img = new Image();
        img.onload = () => { state.logo.img = img; state.logo.visible = true; document.getElementById('vcToggleLogo').checked = true; document.getElementById('toggleLogo').checked = true; renderCard(); };
        img.src = URL.createObjectURL(f);
    };

    // Export HD PNG (Preserves true Alpha Transparency when bgMode === 'transparent')
    document.getElementById('btnDownload').onclick = () => {
        renderCard(true);
        const a = document.createElement('a');
        a.download = `badhai-card-${state.width}x${state.height}-${Date.now()}.png`;
        a.href = mainCanvas.toDataURL('image/png', 1.0);
        a.click();
        renderCard(false);
        showToast(state.lang === 'en' ? `Downloading HD PNG (${state.width}×${state.height})!` : `HD PNG (${state.width}×${state.height}) डाउनलोड हो रहा है!`, 'success');
    };
    document.getElementById('btnShare').onclick = () => {
        renderCard(true);
        mainCanvas.toBlob(async blob => {
            renderCard(false);
            if (!blob) return;
            const file = new File([blob], 'badhai-card.png', { type: 'image/png' });
            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                try { await navigator.share({ title: state.lang === 'en' ? 'Greeting Card' : 'बधाई कार्ड', files: [file] }); } catch (e) {}
            } else {
                showToast(state.lang === 'en' ? 'Save the card with "HD PNG" first to share.' : 'शेयर करने के लिए पहले "HD PNG" से कार्ड सेव करें।', 'info');
            }
        }, 'image/png');
    };

    // Full Screen (1-click button + 2-click/double-tap on canvas)
    function updateFullscreenUI() {
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        const btn = document.getElementById('btnFullscreen');
        const icon = document.getElementById('fsIcon');
        const lbl = document.getElementById('fsLabel');
        if (!btn) return;
        const dict = I18N[state.lang];
        if (isFs) {
            btn.classList.add('border-emerald-400', 'text-emerald-300', 'bg-emerald-500/15');
            btn.classList.remove('border-slate-700', 'text-slate-200');
            if (icon) icon.textContent = '🗗';
            if (lbl) lbl.textContent = dict.btnExitFullscreen;
        } else {
            btn.classList.add('border-slate-700', 'text-slate-200');
            btn.classList.remove('border-emerald-400', 'text-emerald-300', 'bg-emerald-500/15');
            if (icon) icon.textContent = '⛶';
            if (lbl) lbl.textContent = dict.btnFullscreen;
        }
    }
    async function toggleFullscreen() {
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        if (isFs) {
            const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
            if (exitFn) {
                try { await exitFn.call(document); } catch (e) {}
            }
            updateFullscreenUI();
            return;
        }
        const root = document.documentElement;
        const reqFn = root.requestFullscreen || root.webkitRequestFullscreen;
        if (reqFn) {
            try { await reqFn.call(root); } catch (e) {
                showToast(state.lang === 'en' ? 'Full screen is blocked by browser.' : 'ब्राउज़र में फुल स्क्रीन ब्लॉक है।', 'error');
            }
        }
        updateFullscreenUI();
    }
    document.getElementById('btnFullscreen').onclick = () => toggleFullscreen();
    document.addEventListener('fullscreenchange', updateFullscreenUI);
    document.addEventListener('webkitfullscreenchange', updateFullscreenUI);

    function showFirstTimeNotification() {
        try {
            if (typeof localStorage !== 'undefined' && !localStorage.getItem('badhai_first_visit_done')) {
                localStorage.setItem('badhai_first_visit_done', '1');
                showToast(I18N[state.lang].firstUseWelcome, 'info', 5500);
            }
        } catch (e) {}
    }

    // Init (runs immediately on DOM ready to prevent load-time layout shift)
    let appInitialized = false;
    function initApp() {
        if (appInitialized) return;
        appInitialized = true;
        setLanguage('en', false);
        applyCanvasDimensions();
        syncBgSidebarUI();
        renderTextLayerPills();
        syncTextEditorUI();
        syncCenterUI();
        renderMobileTabStrip();
        enableHorizontalDrag(document.getElementById('mobileTabStrip'));
        document.querySelectorAll('.no-scrollbar').forEach(enableHorizontalDrag);
        saveHistory();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderCard());
        else renderCard();
        showFirstTimeNotification();
    }
    window.onload = initApp;
    if (document.readyState && document.readyState !== 'loading') {
        initApp();
    } else if (document.addEventListener) {
        document.addEventListener('DOMContentLoaded', initApp);
    }