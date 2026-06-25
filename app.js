// Eagle Men's Saloon Interactive Application Script

// 1. Translation Dictionary (English and Hindi)
const translations = {
  en: {
    "nav-about": "About",
    "nav-services": "Services",
    "nav-ambiance": "Ambiance",
    "nav-cta": "Book Chair",
    "hero-eyebrow": "👑 Premium Men's Grooming · Fully A/C · Elite Ambience",
    "hero-headline": "Unleash Your Inner<br/><em>Lion's Majesty.</em>",
    "hero-sub": "Welcome to Eagle Men's Saloon. Commanded by master stylist Satyendra, we sculpt more than just hair — we craft confidence. Step in for an unparalleled royal experience.",
    "tab-hair": "Haircut",
    "tab-shave": "Shave & Beard",
    "tab-combo": "Combo Royal",
    "stylist-satyendra": "Satyendra (Owner)",
    "stylist-senior": "Senior Stylist",
    "stylist-junior": "Junior Stylist",
    "book-now-btn": "Claim Chair",
    "trust-1": "100% Fully Air-Conditioned",
    "trust-2": "Premium Audio & Comfort",
    "trust-3": "4.9★ Google (500+ Reviews)",
    "stat-1": "Affordable Basic Cuts",
    "stat-2": "Happy Lions Groomed",
    "stat-3": "Satyendra's Craft",
    "stat-4": "Hygiene & Comfort",
    "about-eyebrow": "The Master Behind the Craft",
    "about-title": "A Lion Doesn't Lose Sleep<br/>Over <em>Ordinary Haircuts</em>",
    "about-desc-1": "Founded by Satyendra, Eagle Men's Saloon is built for men who appreciate power, elegance, and distinction. We don't just shave or trim; we style your confidence. Our space is customized to be a relaxing cave where you leave the hustle behind.",
    "about-desc-2": "With high-speed air conditioning, acoustic-rich music playing in the background, and ergonomic leather chairs, you are treated to nothing less than royalty.",
    "about-founder": "Founder & Master Barber",
    "feat-1-title": "Ultra Comfort",
    "feat-1-desc": "Plush reclining chairs designed for maximum relaxation.",
    "feat-2-title": "Chilled A/C Cave",
    "feat-2-desc": "Beat the heat in our beautifully temperature-controlled lounge.",
    "services-eyebrow": "Royal Grooming Menu",
    "services-title": "Choose Your <em>Majestic Service</em>",
    "services-desc": "Unbeatable prices for world-class styling. Explore our basic cuts to fully customizable luxurious packages.",
    "menu-all": "All Services",
    "menu-hair": "Hair & Styling",
    "menu-shave": "Beard & Shave",
    "menu-combos": "Royal Combos",
    "srv-1-title": "Basic Sharp Haircut",
    "srv-1-desc": "Clean, classic cut tailored to your head shape. Includes refreshing wash and style guidance.",
    "srv-2-title": "Premium Hair Styling",
    "srv-2-desc": "Advanced haircuts, skin-fade, pompadour, or modern crop. Styled with premium matte clay.",
    "srv-3-title": "Royal Beard Grooming",
    "srv-3-desc": "Beard detailing, line-up, and hot towel massage with organic beard oil conditioning.",
    "srv-4-title": "The Lion's Pride Combo",
    "srv-4-desc": "Premium Haircut + Hot Towel Beard Shave + Cooling Face Massage under perfect air conditioning.",
    "srv-5-title": "Satyendra's Signature Cut",
    "srv-5-desc": "Fully customized hair sculpture by owner Satyendra himself. Includes hair spa and deep cleansing mask.",
    "select-btn": "Select",
    "ambiance-eyebrow": "The Experience",
    "ambiance-title": "Step Into the <em>Coolest Cave</em>",
    "ambiance-desc": "We believe styling is a relaxation ritual. Our lounge is crafted with attention to audio, comfort, temperature, and vibe.",
    "amb-1": "No sweat. Constant cool drafts to keep you refreshed throughout the day.",
    "amb-2": "Carefully curated music playlist that calms the senses and boosts focus.",
    "amb-3": "Get a complementary hot espresso or chilled soft drink while you wait or style.",
    "cont-title": "Book Your <em>Chair Today</em>",
    "cont-desc": "Don't wait in lines. Secure your slot and get instantly attended to under premium comfort.",
    "hours-title": "Working Hours",
    "hours-desc": "Open Everyday: 09:00 AM — 10:00 PM",
    "lbl-name": "Your Name",
    "lbl-phone": "Phone Number",
    "lbl-service": "Selected Service",
    "lbl-date": "Date",
    "lbl-time": "Time",
    "btn-submit-booking": "Confirm Reservation",
    "booking-success-title": "Booking Confirmed!",
    "booking-success-desc": "We have reserved a chair for you. See you soon, King!",
    "srv-opt-1": "Basic Haircut - ₹60",
    "srv-opt-2": "Premium Hair Styling - ₹80",
    "srv-opt-3": "Royal Beard Grooming - ₹50",
    "srv-opt-4": "The Lion's Pride Combo - ₹120",
    "srv-opt-5": "Satyendra's Signature Cut - ₹150"
  },
  hi: {
    "nav-about": "हमारे बारे में",
    "nav-services": "सेवाएं",
    "nav-ambiance": "माहौल",
    "nav-cta": "कुर्सी बुक करें",
    "hero-eyebrow": "👑 प्रीमियम पुरुषों की ग्रूमिंग · पूरी तरह से ए/सी · शानदार माहौल",
    "hero-headline": "अपने भीतर के शेर की<br/><em>शान को बाहर लाएं।</em>",
    "hero-sub": "ईगल मेन्स सैलून में आपका स्वागत है। मास्टर स्टाइलिस्ट सत्येंद्र द्वारा संचालित, हम केवल बाल नहीं तराशते - हम आत्मविश्वास संवारते हैं। एक बेजोड़ शाही अनुभव के लिए पधारें।",
    "tab-hair": "हेयरकट",
    "tab-shave": "शेव और दाढ़ी",
    "tab-combo": "रॉयल कॉम्बो",
    "stylist-satyendra": "सत्येंद्र (मालिक)",
    "stylist-senior": "सीनियर स्टाइलिस्ट",
    "stylist-junior": "जूनियर स्टाइलिस्ट",
    "book-now-btn": "कुर्सी बुक करें",
    "trust-1": "100% एयर-कंडीशनर आराम",
    "trust-2": "प्रीमियम संगीत और विश्राम",
    "trust-3": "गूगल पर 4.9★ (500+ रिव्यू)",
    "stat-1": "किफायती बेसिक हेयरकट",
    "stat-2": "संतुष्ट ग्राहक संवारे",
    "stat-3": "सत्येंद्र का हुनर",
    "stat-4": "स्वच्छता और बेहतरीन आराम",
    "about-eyebrow": "कला के पीछे का जादूगर",
    "about-title": "शेर कभी साधारण हेयरकट की<br/><em>चिंता में नींद नहीं खोता</em>",
    "about-desc-1": "सत्येंद्र द्वारा स्थापित, ईगल मेन्स सैलून उन पुरुषों के लिए बनाया गया है जो ताकत, लालित्य और विशिष्टता की सराहना करते हैं। हम केवल शेव या ट्रिम नहीं करते हैं, हम आपके आत्मविश्वास को संवारते हैं। हमारी जगह आपके लिए एक आरामदायक गुफा जैसी है जहाँ आप सारी भागदौड़ भूल जाएंगे।",
    "about-desc-2": "हाई-स्पीड एयर कंडीशनिंग, बैकग्राउंड में बजने वाले शानदार संगीत और एर्गोनोमिक लेदर की कुर्सियों के साथ, आपको किसी रॉयल्टी से कम नहीं माना जाता है।",
    "about-founder": "संस्थापक और मास्टर नाई",
    "feat-1-title": "शानदार आराम",
    "feat-1-desc": "अधिकतम आराम के लिए डिज़ाइन की गई आलीशान रिक्लाइनिंग कुर्सियाँ।",
    "feat-2-title": "ठंडी ए/सी गुफा",
    "feat-2-desc": "हमारे बेहतरीन तापमान-नियंत्रित लाउंज में गर्मी को मात दें।",
    "services-eyebrow": "शाही सौंदर्य सूची",
    "services-title": "अपनी <em>शाही सेवा</em> चुनें",
    "services-desc": "विश्व स्तरीय हेयर स्टाइलिंग के लिए बेजोड़ कीमतें। हमारे बेसिक हेयरकट से लेकर शानदार रॉयल पैकेजों तक का पता लगाएं।",
    "menu-all": "सभी सेवाएं",
    "menu-hair": "बाल और स्टाइलिंग",
    "menu-shave": "दाढ़ी और शेव",
    "menu-combos": "रॉयल कॉम्बो",
    "srv-1-title": "बेसिक शार्प हेयरकट",
    "srv-1-desc": "आपके चेहरे के हिसाब से क्लासिक हेयरकट। इसमें बाल धोना और स्टाइल मार्गदर्शन शामिल है।",
    "srv-2-title": "प्रीमियम हेयर स्टाइलिंग",
    "srv-2-desc": "एडवांस हेयरकट, स्किन-फेड, पोम्पडॉर, या मॉडर्न क्रॉप। प्रीमियम हेयर वैक्स के साथ स्टाइल किया जाता है।",
    "srv-3-title": "रॉयल दाढ़ी संवारना",
    "srv-3-desc": "दाढ़ी की कटिंग और गर्म तौलिया मालिश के साथ ऑर्गेनिक बियर्ड ऑयल कंडीशनिंग।",
    "srv-4-title": "द लॉयन प्राइड कॉम्बो",
    "srv-4-desc": "प्रीमियम हेयरकट + हॉट टॉवल शेव + कूलिंग फेस मसाज, शानदार एसी वातावरण में।",
    "srv-5-title": "सत्येंद्र सिग्नेचर कट",
    "srv-5-desc": "स्वयं मालिक सत्येंद्र द्वारा पूरी तरह से कस्टमाइज्ड हेयरकट। हेयर स्पा और क्लींजिंग मास्क शामिल है।",
    "select-btn": "चुनें",
    "ambiance-eyebrow": "अनुभव",
    "ambiance-title": "सबसे ठंडी <em>गुफा में कदम रखें</em>",
    "ambiance-desc": "हमारा मानना है कि ग्रूमिंग एक आराम करने का अनुष्ठान है। हमारा लाउंज विशेष ध्यान देकर बनाया गया है।",
    "amb-1": "कोई पसीना नहीं। आपको पूरे दिन तरोताजा रखने के लिए लगातार ठंडी हवा।",
    "amb-2": "ध्यान से तैयार की गई संगीत प्लेलिस्ट जो इंद्रियों को शांत करती है और ध्यान केंद्रित करती है।",
    "amb-3": "बाल कटवाते समय या प्रतीक्षा करते समय एक मानार्थ गर्म कॉफी या ठंडी ड्रिंक प्राप्त करें।",
    "cont-title": "आज ही अपनी <em>कुर्सी बुक करें</em>",
    "cont-desc": "लाइनों में इंतजार न करें। अपनी बुकिंग सुरक्षित करें और प्रीमियम आराम का आनंद लें।",
    "hours-title": "खुलने का समय",
    "hours-desc": "हर दिन खुला: सुबह 09:00 बजे से रात 10:00 बजे तक",
    "lbl-name": "आपका नाम",
    "lbl-phone": "फ़ोन नंबर",
    "lbl-service": "चुनी गई सेवा",
    "lbl-date": "तारीख",
    "lbl-time": "समय",
    "btn-submit-booking": "बुकिंग की पुष्टि करें",
    "booking-success-title": "बुकिंग की पुष्टि हो गई!",
    "booking-success-desc": "हमने आपके लिए सीट आरक्षित कर ली है। जल्द ही मिलते हैं, महाराज!",
    "srv-opt-1": "बेसिक हेयरकट - ₹60",
    "srv-opt-2": "प्रीमियम हेयर स्टाइलिंग - ₹80",
    "srv-opt-3": "रॉयल दाढ़ी संवारना - ₹50",
    "srv-opt-4": "द लॉयन प्राइड कॉम्बो - ₹120",
    "srv-opt-5": "सत्येंद्र सिग्नेचर कट - ₹150"
  }
};

// State management
let currentLanguage = 'en';

// Set booking date default to tomorrow
const bookingDateInput = document.getElementById('booking-date');
const formDateInput = document.getElementById('form-date');
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowStr = tomorrow.toISOString().split('T')[0];
if (bookingDateInput) bookingDateInput.value = tomorrowStr;
if (formDateInput) formDateInput.value = tomorrowStr;

// Language Toggle Logic
const langBtnEn = document.getElementById('btn-en');
const langBtnHi = document.getElementById('btn-hi');

function applyLanguage(lang) {
  currentLanguage = lang;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      // Check if element has HTML content inside (like em tags)
      if (translations[lang][key].includes('<')) {
        element.innerHTML = translations[lang][key];
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });

  // Handle placeholders separately
  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  if (nameInput) {
    nameInput.placeholder = lang === 'en' ? 'Enter your name' : 'अपना नाम दर्ज करें';
  }
  if (phoneInput) {
    phoneInput.placeholder = lang === 'en' ? 'Enter your phone number' : 'अपना फ़ोन नंबर दर्ज करें';
  }
}

if (langBtnEn && langBtnHi) {
  langBtnEn.addEventListener('click', () => {
    langBtnEn.classList.add('active');
    langBtnHi.classList.remove('active');
    applyLanguage('en');
  });

  langBtnHi.addEventListener('click', () => {
    langBtnHi.classList.add('active');
    langBtnEn.classList.remove('active');
    applyLanguage('hi');
  });
}

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

if (hamburger && navMobile) {
  hamburger.addEventListener('click', () => {
    navMobile.classList.toggle('active');
    // Change hamburger lines to X
    hamburger.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (hamburger.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Close nav on click of links
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('active');
      hamburger.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

// Quick booking tabs behavior
const searchTabs = document.querySelectorAll('.search-tab');
const mainServiceSelect = document.getElementById('form-service');

searchTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    searchTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Update form select selection based on tab clicked
    if (mainServiceSelect) {
      if (tab.id === 'tab-hair') {
        mainServiceSelect.value = 'Premium Hair Styling - ₹80';
      } else if (tab.id === 'tab-shave') {
        mainServiceSelect.value = 'Royal Beard Grooming - ₹50';
      } else if (tab.id === 'tab-combo') {
        mainServiceSelect.value = "The Lion's Pride Combo - ₹120";
      }
    }
  });
});

// Services Filter
const filterButtons = document.querySelectorAll('.services-tab');
const serviceCards = document.querySelectorAll('.service-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-category');

    serviceCards.forEach(card => {
      if (category === 'all' || card.getAttribute('data-cat') === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Pre-fill selection and scroll
const selectServiceButtons = document.querySelectorAll('.service-select-btn');
selectServiceButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedService = btn.getAttribute('data-service');
    if (mainServiceSelect) {
      mainServiceSelect.value = selectedService;
    }
    // Scroll to contact/booking form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Highlight the form group temporarily
    const targetGroup = mainServiceSelect.closest('.form-group');
    if (targetGroup) {
      targetGroup.style.boxShadow = '0 0 15px var(--gold-primary)';
      setTimeout(() => {
        targetGroup.style.boxShadow = 'none';
      }, 1500);
    }
  });
});

// Quick booking submit action
const quickBookBtn = document.getElementById('quick-book-btn');
if (quickBookBtn) {
  quickBookBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Copy quick book values to main form
    const stylist = document.getElementById('select-stylist').value;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;

    if (formDateInput) formDateInput.value = date;
    const mainTimeSelect = document.getElementById('form-time');
    if (mainTimeSelect) mainTimeSelect.value = time;

    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Focus Name
    const nameInput = document.getElementById('form-name');
    if (nameInput) nameInput.focus();
  });
}

// Main Booking Form Submission Simulation
const mainBookingForm = document.getElementById('main-booking-form');
const successMessage = document.getElementById('booking-success');

if (mainBookingForm && successMessage) {
  mainBookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Verify inputs simple validation
    const name = document.getElementById('form-name').value;
    const phone = document.getElementById('form-phone').value;
    
    if (name && phone) {
      // Simulate API load
      const submitBtn = mainBookingForm.querySelector('.submit-btn');
      submitBtn.textContent = currentLanguage === 'en' ? 'Processing...' : 'प्रक्रिया जारी है...';
      submitBtn.disabled = true;

      setTimeout(() => {
        mainBookingForm.style.display = 'none';
        successMessage.style.display = 'block';
      }, 1200);
    }
  });
}
