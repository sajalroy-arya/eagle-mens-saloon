// Eagle Men's Saloon Interactive Application Script — Ultra Luxury Vibe

// 1. Translation Dictionary (English and Hindi)
const translations = {
  en: {
    "nav-about": "About",
    "nav-services": "Services",
    "nav-ambiance": "Ambiance",
    "nav-cta": "Reserve Chair",
    "hero-eyebrow": "✦ The Lion's Sanctuary · Elite Grooming · Master Styling ✦",
    "hero-headline": "Groomed Like a King.<br/>Styled Like a <em>Lion.</em>",
    "hero-sub": "Step out of the noise and into the ultimate grooming cave. Directed by master stylist Satyendra, we deliver sharp contours, premium care, and pure comfort.",
    "tab-hair": "Hair Sculpting",
    "tab-shave": "Beard Detailing",
    "tab-combo": "Royal Package",
    "stylist-satyendra": "Satyendra (Master Stylist)",
    "stylist-senior": "Senior Specialist",
    "stylist-junior": "Junior Barber",
    "book-now-btn": "Claim Chair",
    "trust-1": "100% Chilled A/C Lounge",
    "trust-2": "Premium Audio & Recliners",
    "trust-3": "4.9★ Google (500+ Reviews)",
    "stat-1": "Basic Sharp Cut",
    "stat-2": "Premium Hair Styling",
    "stat-3": "Satyendra's Legacy",
    "stat-4": "Clients Groomed",
    "about-eyebrow": "The Legend Behind the Chair",
    "about-title": "Grooming is Not an Option.<br/>It is a <em>Statement.</em>",
    "about-desc-1": "Eagle Men's Saloon, led by styling veteran Satyendra, is designed for the modern gentleman who commands respect. We don't believe in quick cuts or assembly lines. We sculpt hair to reflect your power and character.",
    "about-desc-2": "Step into a space loaded with high-flow air conditioning, high-fidelity lo-fi beats playing, and plush leather reclining chairs. Here, grooming is an absolute ritual.",
    "about-founder": "Founder & Master Stylist",
    "feat-1-title": "Luxury Seating",
    "feat-1-desc": "Ergonomic reclining chairs for deep relaxation during your trim.",
    "feat-2-title": "Chilled A/C Cave",
    "feat-2-desc": "Unwind under perfect temperature-controlled comfort.",
    "services-eyebrow": "Royal Menu & Pricing",
    "services-title": "Choose Your <em>Sculpture</em>",
    "services-desc": "From classic cuts to complete premium transformations. Click 'Reserve Option' to book instantly.",
    "menu-all": "All Sculptures",
    "menu-hair": "Hair & Styling",
    "menu-shave": "Beard & Shave",
    "menu-combos": "Royal Packages",
    "srv-1-title": "Basic Sharp Cut",
    "srv-1-desc": "Tailored trim aligned to your facial structure. Includes refreshing wash and head styling.",
    "srv-2-title": "Premium Styling",
    "srv-2-desc": "Skin fades, pompadours, crop cuts, and custom beard blending. Finished with elite matte wax.",
    "srv-3-title": "Royal Beard Detailing",
    "srv-3-desc": "Hot towel shave, razor line-up, infused oils, and cooling volcanic clay treatment.",
    "srv-4-title": "The Lion's Pride Pack",
    "srv-4-desc": "Premium styling + Royal Beard Detailing + Organic skin spa and facial massage under high cooling A/C.",
    "srv-5-title": "Satyendra's Masterpiece",
    "srv-5-desc": "One-on-one custom style designed entirely by Satyendra. Includes hair repair spa and clay mask.",
    "select-btn": "Reserve Option",
    "ambiance-eyebrow": "Pure Comfort",
    "ambiance-title": "Built for the <em>Modern King</em>",
    "ambiance-desc": "We designed our saloon as an escape. Take a seat, relax, and let our amenities redefine your grooming routine.",
    "amb-1": "Industrial-strength air conditioning. Escape the hot street and lounge in sub-zero comfort.",
    "amb-2": "Rich lo-fi and deep house tracks play gently in the background, offering total relaxation.",
    "amb-3": "Complementary hot espresso or carbonated beverages while you wait or get styled.",
    "cont-title": "Secure Your <em>Chair Reservation</em>",
    "cont-desc": "Skip waiting lines entirely. Fill in your details below and claim your spot in the cave.",
    "hours-title": "Working Hours",
    "hours-desc": "Everyday: 09:00 AM — 10:00 PM",
    "lbl-name": "Your Name",
    "lbl-phone": "Phone Number",
    "lbl-service": "Selected Sculpture",
    "lbl-date": "Date",
    "lbl-time": "Time Slot",
    "btn-submit-booking": "Confirm Reservation",
    "booking-success-title": "Seat Reserved!",
    "booking-success-desc": "Your chair has been claimed. We look forward to styling you, King!",
    "srv-opt-1": "Basic Haircut - ₹60",
    "srv-opt-2": "Premium Hair Styling - ₹80",
    "srv-opt-3": "Royal Beard Grooming - ₹50",
    "srv-opt-4": "The Lion's Pride Combo - ₹120",
    "srv-opt-5": "Satyendra's Signature Cut - ₹150"
  },
  hi: {
    "nav-about": "हमारे बारे में",
    "nav-services": "शाही सेवाएं",
    "nav-ambiance": "आराम और माहौल",
    "nav-cta": "कुर्सी बुक करें",
    "hero-eyebrow": "✦ शेर की गुफा · विशिष्ट सौंदर्य · मास्टर स्टाइलिंग ✦",
    "hero-headline": "एक राजा की तरह तैयार हों।<br/>एक <em>शेर की तरह जिएं।</em>",
    "hero-sub": "भागदौड़ से बाहर कदम रखें और परम पुरुष सौंदर्य गुफा में आएं। मास्टर स्टाइलिस्ट सत्येंद्र के नेतृत्व में, हम केवल बेहतरीन कटिंग ही नहीं, बल्कि आपके आत्मविश्वास को संवारते हैं।",
    "tab-hair": "हेयर शेपिंग",
    "tab-shave": "बियर्ड स्टाइलिंग",
    "tab-combo": "रॉयल पैकेज",
    "stylist-satyendra": "सत्येंद्र (मास्टर नाई)",
    "stylist-senior": "सीनियर स्टाइलिस्ट",
    "stylist-junior": "जूनियर नाई",
    "book-now-btn": "कुर्सी सुरक्षित करें",
    "trust-1": "100% कूल ए/सी लाउंज",
    "trust-2": "प्रीमियम संगीत और रिक्लाइनर्स",
    "trust-3": "गूगल पर 4.9★ (500+ रिव्यू)",
    "stat-1": "बेसिक शार्प कट",
    "stat-2": "प्रीमियम स्टाइलिंग",
    "stat-3": "सत्येंद्र का इतिहास",
    "stat-4": "संतुष्ट ग्राहक",
    "about-eyebrow": "नाई कुर्सी के पीछे की किंवदंती",
    "about-title": "सौंदर्य कोई विकल्प नहीं है।<br/>यह एक <em>व्यक्तिगत पहचान है।</em>",
    "about-desc-1": "सत्येंद्र के नेतृत्व में ईगल मेन्स सैलून उन आधुनिक पुरुषों के लिए है जो सम्मान चाहते हैं। हम जल्दबाजी में की जाने वाली कटिंग पर विश्वास नहीं करते। हम आपके व्यक्तित्व को दर्शाने के लिए बाल तराशते हैं।",
    "about-desc-2": "तेज एयर कंडीशनिंग, बैकग्राउंड में शांत लो-फाई संगीत और शानदार लेदर रिक्लाइनिंग कुर्सियों के साथ, यहां ग्रूमिंग एक पावन अनुष्ठान है।",
    "about-founder": "संस्थापक और मास्टर नाई",
    "feat-1-title": "शानदार बैठक व्यवस्था",
    "feat-1-desc": "आपके आराम और गहरी राहत के लिए एर्गोनोमिक रिक्लाइनिंग कुर्सियाँ।",
    "feat-2-title": "ठंडी ए/सी गुफा",
    "feat-2-desc": "हमारे बेहतरीन तापमान-नियंत्रित वातावरण में शांति से आराम करें।",
    "services-eyebrow": "शाही सूची और कीमतें",
    "services-title": "अपनी <em>कलाकृति</em> चुनें",
    "services-desc": "क्लासिक हेयरकट से लेकर संपूर्ण प्रीमियम मेकओवर तक। तुरंत बुक करने के लिए 'रिजर्व ऑप्शन' पर क्लिक करें।",
    "menu-all": "सभी सेवाएं",
    "menu-hair": "बाल और स्टाइलिंग",
    "menu-shave": "दाढ़ी और शेव",
    "menu-combos": "रॉयल पैकेज",
    "srv-1-title": "बेसिक शार्प कट",
    "srv-1-desc": "चेहरे के आकार के अनुरूप की जाने वाली क्लासिक कटिंग। बाल धोने और स्टाइलिंग शामिल है।",
    "srv-2-title": "प्रीमियम स्टाइलिंग",
    "srv-2-desc": "स्किन फेड, पोम्पडॉर, क्रॉप कट और बियर्ड शेपिंग। सर्वोत्तम क्ले वैक्स के साथ पूर्णता दी जाती है।",
    "srv-3-title": "रॉयल बियर्ड डिटेलिंग",
    "srv-3-desc": "गर्म तौलिया शेव, उस्तरा लाइन-अप, विशेष तेल मालिश और कूलिंग क्ले थेरेपी।",
    "srv-4-title": "द लॉयन प्राइड पैक",
    "srv-4-desc": "प्रीमियम स्टाइलिंग + रॉयल बियर्ड डिटेलिंग + ए/सी माहौल में ऑर्गेनिक फेशियल और स्किन स्पा।",
    "srv-5-title": "सत्येंद्र का मास्टरपीस",
    "srv-5-desc": "सत्येंद्र द्वारा स्वयं विशेष रूप से की जाने वाली कटिंग। इसमें हेयर रिपेयर स्पा और क्ले मास्क शामिल है।",
    "select-btn": "रिजर्व ऑप्शन",
    "ambiance-eyebrow": "पूर्ण सुख-सुविधाएं",
    "ambiance-title": "आधुनिक <em>राजा के लिए निर्मित</em>",
    "ambiance-desc": "हमने सैलून को आराम की गुफा के रूप में डिजाइन किया है। तसल्ली से बैठें और सेवाओं का आनंद लें।",
    "amb-1": "शक्तिशाली एयर कंडीशनिंग। सड़कों की तपन को भूलकर बर्फीली ठंडक में सुस्ताएं।",
    "amb-2": "धीमे सुरों में बजने वाला लो-फाई संगीत, जो मानसिक सुकून प्रदान करता है।",
    "amb-3": "प्रतीक्षा के दौरान मानार्थ गर्म कॉफी या पसंदीदा ठंडी ड्रिंक प्राप्त करें।",
    "cont-title": "अपनी <em>कुर्सी आरक्षित करें</em>",
    "cont-desc": "लंबी कतारों में लगने से बचें। नीचे दिए गए फॉर्म में विवरण भरकर अपनी सीट आरक्षित करें।",
    "hours-title": "कार्य समय",
    "hours-desc": "प्रतिदिन: सुबह 09:00 बजे से रात 10:00 बजे तक",
    "lbl-name": "आपका नाम",
    "lbl-phone": "फ़ोन नंबर",
    "lbl-service": "चुनी गई सेवा",
    "lbl-date": "दिनांक",
    "lbl-time": "समय",
    "btn-submit-booking": "बुकिंग की पुष्टि करें",
    "booking-success-title": "सीट आरक्षित हो गई!",
    "booking-success-desc": "आपकी कुर्सी आरक्षित कर ली गई है। हम आपकी सेवा करने के लिए उत्सुक हैं, महाराज!",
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
    // Highlight the form group temporarily with gold accent glow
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
