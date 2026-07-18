/* ============================================================
   LANGUAGE — Bilingual Content Dictionary
   English (EN) + Arabic (AR)
   ============================================================ */

const LANG = {
  en: {
    // Nav
    nav_logo:      "Dr. Abbas",
    nav_about:     "About",
    nav_specialties: "Specialties",
    nav_experience:  "Experience",
    nav_reviews:   "Patient Stories",
    nav_education: "Education",
    nav_contact:   "Contact",

    // Hero
    hero_label:    "Precision · Compassion · Excellence",
    hero_title:    "Redefining what <em>surgical excellence</em> feels like.",
    hero_subtitle: "World-class surgical care delivered in an environment designed for your comfort, certainty, and absolute discretion.",
    hero_cta:      "Request Private Consultation",
    hero_stat1_num: "20+",
    hero_stat1:    "Years Experience",
    hero_stat2_num: "5,000+",
    hero_stat2:    "Procedures",
    hero_stat3_num: "100%",
    hero_stat3:    "Dedication",

    // About
    about_label:   "About Dr. Abbas",
    about_title:   "Excellence is not an act, but a habit.",
    about_body:    "For over two decades, I have dedicated my life to the pursuit of surgical precision. My approach is rooted in a simple philosophy: treat every patient with the highest level of respect, transparency, and clinical excellence.",
    about_quote:   '"We don\'t just treat conditions — we restore peace of mind. Every decision is guided by what is medically optimal and profoundly human."',
    about_badge_num: "1st",
    about_badge_text: "Choice in the GCC",

    // Specialties
    spec_label:  "Areas of Expertise",
    spec_title:  "Advanced Surgical Solutions",
    spec_body:   "Utilizing state-of-the-art technology and minimally invasive techniques to ensure optimal outcomes and rapid recovery.",
    spec1_title: "Minimally Invasive Surgery",
    spec1_text:  "Advanced laparoscopic techniques that reduce recovery time, minimize scarring, and improve overall patient comfort and outcome.",
    spec2_title: "Complex Reconstructions",
    spec2_text:  "Precision-driven reconstructive procedures addressing intricate anatomical challenges with the highest degree of surgical expertise.",
    spec3_title: "Second Opinions",
    spec3_text:  "Comprehensive case reviews providing clarity, certainty, and authoritative perspectives for complex or uncertain diagnoses.",
    spec_link:   "Learn more",

    // Credentials
    cred_label:   "Experience & Authority",
    cred_title:   "A lifetime of dedicated mastery.",
    cred_body:    "Trained at the world's most prestigious medical institutions, bringing internationally recognized standards of excellence to the GCC.",
    cred_bio:     "View Full Biography",
    cred1_title:  "Chief of Surgery",
    cred1_inst:   "Premium Medical Center, GCC",
    cred2_title:  "Fellowship in Advanced Surgery",
    cred2_inst:   "Harvard Medical School, USA",
    cred3_title:  "Board Certification",
    cred3_inst:   "American Board of Surgery",
    cred4_title:  "Doctor of Medicine",
    cred4_inst:   "Royal College of Surgeons, UK",

    // Reviews
    rev_label: "Patient Stories",
    rev_title: "Trust earned, one patient at a time.",
    rev1_quote: '"From the first consultation, Dr. Abbas removed all my anxiety. His precision in the operating room is matched only by his profound empathy and bedside manner."',
    rev1_name: "Fatima A.",
    rev1_proc: "Complex Reconstruction",
    rev2_quote: '"I sought a second opinion and immediately knew I was in the right hands. The level of detail and care is truly world-class — nothing I have experienced before."',
    rev2_name: "Mohammed K.",
    rev2_proc: "Laparoscopic Procedure",
    rev3_quote: '"A truly premium medical experience. You never feel rushed, every question is answered thoroughly, and the outcome exceeded every expectation I had."',
    rev3_name: "Sarah M.",
    rev3_proc: "General Surgery",

    // Education
    edu_label:   "Patient Education",
    edu_title:   "Clarity before surgery.",
    art1_cat:    "Guide",
    art1_time:   "5 min read",
    art1_title:  "Preparing for Minimally Invasive Surgery",
    art1_text:   "A comprehensive overview of what to expect before, during, and after a laparoscopic procedure, written to remove anxiety and ensure complete preparation.",
    art2_cat:    "Insights",
    art2_time:   "3 min read",
    art2_title:  "The Importance of Second Opinions",
    art2_text:   "Why seeking a second opinion is a crucial step in confirming your diagnosis and exploring every available treatment option.",
    art3_cat:    "Recovery",
    art3_time:   "4 min read",
    art3_title:  "Optimizing Your Post-Operative Healing",
    art3_text:   "Evidence-based practices and nutritional guidelines to accelerate your recovery and ensure the best possible long-term surgical outcome.",
    art_read:    "Read Article",

    // Contact
    con_label:     "Private Consultation",
    con_title:     "Begin your journey to absolute certainty.",
    con_phone_label: "Phone",
    con_phone:     "+971 50 000 0000",
    con_phone_sub: "Dedicated patient concierge",
    con_email_label: "Email",
    con_email:     "office@drabbas.com",
    con_email_sub: "Confidential inquiries",
    con_loc_label: "Location",
    con_loc:       "Premium Medical Tower, Clinic 402",
    con_loc_sub:   "Valet parking available",
    form_title:    "Request an Appointment",
    form_name:     "Full Name",
    form_name_ph:  "Your full name",
    form_phone:    "Phone Number",
    form_phone_ph: "+971 5X XXX XXXX",
    form_email:    "Email Address",
    form_email_ph: "your@email.com",
    form_msg:      "Brief Description (Optional)",
    form_msg_ph:   "How can we assist you?",
    form_submit:   "Submit Request",

    // Footer
    foot_tagline: "World-class surgical care in an environment designed for comfort, discretion, and absolute certainty.",
    foot_practice: "Practice",
    foot_about:    "About Dr. Abbas",
    foot_spec:     "Specialties",
    foot_exp:      "Experience",
    foot_consult:  "Consultation",
    foot_resources: "Resources",
    foot_edu:      "Patient Education",
    foot_prep:     "Preparation Guide",
    foot_recovery: "Recovery Information",
    foot_stories:  "Patient Stories",
    foot_legal:    "Legal",
    foot_privacy:  "Privacy Policy",
    foot_terms:    "Terms of Service",
    foot_disclaimer: "Medical Disclaimer",
    foot_copy:     "© 2026 All rights reserved.",
  },

  ar: {
    // Nav
    nav_logo:      "د. عباس",
    nav_about:     "نبذة",
    nav_specialties: "التخصصات",
    nav_experience:  "الخبرة",
    nav_reviews:   "آراء المرضى",
    nav_education: "التثقيف الصحي",
    nav_contact:   "تواصل معنا",

    // Hero
    hero_label:    "دقة · رحمة · تميّز",
    hero_title:    "إعادة تعريف ما يعنيه <em>التميّز الجراحي.</em>",
    hero_subtitle: "رعاية جراحية بمستوى عالمي في بيئة مُصمَّمة لراحتك ويقينك وخصوصيتك التامة.",
    hero_cta:      "طلب استشارة خاصة",
    hero_stat1_num: "+٢٠",
    hero_stat1:    "سنة خبرة",
    hero_stat2_num: "+٥٠٠٠",
    hero_stat2:    "إجراء جراحي",
    hero_stat3_num: "١٠٠٪",
    hero_stat3:    "التزام كامل",

    // About
    about_label:   "نبذة عن د. عباس",
    about_title:   "التميّز ليس فعلاً، بل عادة راسخة.",
    about_body:    "على مدار أكثر من عقدين، كرّست حياتي لتحقيق الدقة الجراحية بأعلى معاييرها. نهجي مبني على فلسفة بسيطة: معاملة كل مريض بأعلى درجات الاحترام والشفافية والتميز السريري.",
    about_quote:   '"نحن لا نعالج الحالات فحسب — بل نُعيد الطمأنينة. كل قرار يُوجَّه بما هو أمثل طبياً وأكثر إنسانية."',
    about_badge_num: "الأول",
    about_badge_text: "في دول الخليج",

    // Specialties
    spec_label:  "مجالات الخبرة",
    spec_title:  "حلول جراحية متقدمة",
    spec_body:   "باستخدام أحدث التقنيات والجراحة الأقل توغلاً لضمان أفضل النتائج وسرعة التعافي.",
    spec1_title: "الجراحة طفيفة التوغل",
    spec1_text:  "تقنيات تنظير متقدمة تقلل من وقت التعافي وآثار الندوب وتحسن راحة المريض بشكل ملحوظ.",
    spec2_title: "إعادة الإعمار المعقدة",
    spec2_text:  "إجراءات إعادة تشكيل دقيقة تعالج التحديات التشريحية المعقدة بأعلى مستوى من الخبرة الجراحية.",
    spec3_title: "الرأي الثاني",
    spec3_text:  "مراجعات شاملة للحالات تُقدّم الوضوح واليقين والمنظور الموثوق للتشخيصات المعقدة أو غير المؤكدة.",
    spec_link:   "اقرأ المزيد",

    // Credentials
    cred_label:   "الخبرة والسلطة العلمية",
    cred_title:   "عمرٌ كامل من الإتقان المتواصل.",
    cred_body:    "تدرّب في أرقى المؤسسات الطبية في العالم، وجلب معايير التميّز المعترف بها دولياً إلى منطقة الخليج.",
    cred_bio:     "عرض السيرة الذاتية كاملة",
    cred1_title:  "رئيس قسم الجراحة",
    cred1_inst:   "مركز طبي متميز، دول الخليج",
    cred2_title:  "زمالة في الجراحة المتقدمة",
    cred2_inst:   "كلية الطب بجامعة هارفارد، الولايات المتحدة",
    cred3_title:  "شهادة مجلس الاعتماد",
    cred3_inst:   "المجلس الأمريكي للجراحة",
    cred4_title:  "دكتوراه في الطب",
    cred4_inst:   "الكلية الملكية للجراحين، المملكة المتحدة",

    // Reviews
    rev_label: "آراء المرضى",
    rev_title: "ثقة مكتسبة مريضاً تلو الآخر.",
    rev1_quote: '"منذ الاستشارة الأولى، أزال د. عباس كل قلقي. دقته في غرفة العمليات تُعادل عمق تعاطفه الإنساني ورعايته الاستثنائية."',
    rev1_name: "فاطمة أ.",
    rev1_proc: "إعادة الإعمار المعقدة",
    rev2_quote: '"طلبت رأياً ثانياً وفوراً أدركت أنني في الأيدي الصحيحة. مستوى الاهتمام والتفاصيل لا مثيل له — لم أختبر هذا من قبل."',
    rev2_name: "محمد ك.",
    rev2_proc: "إجراء بالمنظار",
    rev3_quote: '"تجربة طبية بمستوى فاخر حقيقي. لا تشعر بأنك مستعجَل، كل سؤال يُجاب بدقة واهتمام، والنتيجة فاقت كل توقعاتي."',
    rev3_name: "سارة م.",
    rev3_proc: "جراحة عامة",

    // Education
    edu_label:   "التثقيف الصحي",
    edu_title:   "الوضوح التام قبل الجراحة.",
    art1_cat:    "دليل",
    art1_time:   "٥ دقائق قراءة",
    art1_title:  "الاستعداد لجراحة طفيفة التوغل",
    art1_text:   "نظرة شاملة حول ما يمكن توقعه قبل وأثناء وبعد إجراء المنظار، لإزالة القلق وضمان الاستعداد الكامل.",
    art2_cat:    "رؤى",
    art2_time:   "٣ دقائق قراءة",
    art2_title:  "أهمية طلب الرأي الثاني",
    art2_text:   "لماذا يُعدّ طلب الرأي الثاني خطوة محورية لتأكيد تشخيصك واستكشاف كل خيارات العلاج المتاحة.",
    art3_cat:    "التعافي",
    art3_time:   "٤ دقائق قراءة",
    art3_title:  "تحسين التعافي بعد الجراحة",
    art3_text:   "ممارسات مبنية على أدلة علمية وإرشادات غذائية لتسريع تعافيك وضمان أفضل نتيجة جراحية على المدى البعيد.",
    art_read:    "اقرأ المقالة",

    // Contact
    con_label:     "استشارة خاصة",
    con_title:     "ابدأ رحلتك نحو اليقين التام.",
    con_phone_label: "الهاتف",
    con_phone:     "+٩٧١ ٥٠ ٠٠٠ ٠٠٠٠",
    con_phone_sub: "خط مخصص للمرضى",
    con_email_label: "البريد الإلكتروني",
    con_email:     "office@drabbas.com",
    con_email_sub: "للاستفسارات السرية",
    con_loc_label: "الموقع",
    con_loc:       "برج طبي متميز، عيادة ٤٠٢",
    con_loc_sub:   "خدمة صف السيارات متاحة",
    form_title:    "طلب موعد",
    form_name:     "الاسم الكامل",
    form_name_ph:  "اسمك الكامل",
    form_phone:    "رقم الهاتف",
    form_phone_ph: "+٩٧١ ٥X XXX XXXX",
    form_email:    "البريد الإلكتروني",
    form_email_ph: "بريدك@الإلكتروني.com",
    form_msg:      "وصف مختصر (اختياري)",
    form_msg_ph:   "كيف يمكننا مساعدتك؟",
    form_submit:   "إرسال الطلب",

    // Footer
    foot_tagline:  "رعاية جراحية بمستوى عالمي في بيئة مُصمَّمة للراحة والسرية واليقين المطلق.",
    foot_practice: "الممارسة",
    foot_about:    "نبذة عن د. عباس",
    foot_spec:     "التخصصات",
    foot_exp:      "الخبرة",
    foot_consult:  "استشارة",
    foot_resources: "الموارد",
    foot_edu:      "التثقيف الصحي",
    foot_prep:     "دليل الاستعداد",
    foot_recovery: "معلومات التعافي",
    foot_stories:  "آراء المرضى",
    foot_legal:    "قانوني",
    foot_privacy:  "سياسة الخصوصية",
    foot_terms:    "شروط الخدمة",
    foot_disclaimer: "إخلاء المسؤولية الطبية",
    foot_copy:     "© ٢٠٢٦ جميع الحقوق محفوظة.",
  }
};

// ── Apply language to the DOM ──
function applyLang(lang) {
  const t = LANG[lang];
  if (!t) return;

  // Set HTML attributes
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  // Update lang toggle buttons
  document.querySelectorAll('.lang-toggle__btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // ── Helper to safely set content ──
  const set = (sel, key, html = false) => {
    const el = document.querySelector(sel);
    if (!el || !t[key]) return;
    if (html) el.innerHTML = t[key];
    else el.textContent = t[key];
  };

  // ── Nav ──
  set('[data-i18n="nav_logo"]', 'nav_logo');
  set('[data-i18n="nav_about"]', 'nav_about');
  set('[data-i18n="nav_specialties"]', 'nav_specialties');
  set('[data-i18n="nav_experience"]', 'nav_experience');
  set('[data-i18n="nav_reviews"]', 'nav_reviews');
  set('[data-i18n="nav_education"]', 'nav_education');
  set('[data-i18n="nav_contact"]', 'nav_contact');
  document.querySelectorAll('[data-i18n="nav_about_m"]').forEach(el => el.textContent = t.nav_about);
  document.querySelectorAll('[data-i18n="nav_specialties_m"]').forEach(el => el.textContent = t.nav_specialties);
  document.querySelectorAll('[data-i18n="nav_experience_m"]').forEach(el => el.textContent = t.nav_experience);
  document.querySelectorAll('[data-i18n="nav_reviews_m"]').forEach(el => el.textContent = t.nav_reviews);
  document.querySelectorAll('[data-i18n="nav_education_m"]').forEach(el => el.textContent = t.nav_education);
  document.querySelectorAll('[data-i18n="nav_contact_m"]').forEach(el => el.textContent = t.nav_contact);

  // ── Hero ──
  set('[data-i18n="hero_label"]', 'hero_label');
  set('[data-i18n="hero_title"]', 'hero_title', true);
  set('[data-i18n="hero_subtitle"]', 'hero_subtitle');
  set('[data-i18n="hero_cta"]', 'hero_cta');
  set('[data-i18n="hero_stat1_num"]', 'hero_stat1_num');
  set('[data-i18n="hero_stat1"]', 'hero_stat1');
  set('[data-i18n="hero_stat2_num"]', 'hero_stat2_num');
  set('[data-i18n="hero_stat2"]', 'hero_stat2');
  set('[data-i18n="hero_stat3_num"]', 'hero_stat3_num');
  set('[data-i18n="hero_stat3"]', 'hero_stat3');

  // ── About ──
  set('[data-i18n="about_label"]', 'about_label');
  set('[data-i18n="about_title"]', 'about_title');
  set('[data-i18n="about_body"]', 'about_body');
  set('[data-i18n="about_quote"]', 'about_quote');
  set('[data-i18n="about_badge_num"]', 'about_badge_num');
  set('[data-i18n="about_badge_text"]', 'about_badge_text');

  // ── Specialties ──
  set('[data-i18n="spec_label"]', 'spec_label');
  set('[data-i18n="spec_title"]', 'spec_title');
  set('[data-i18n="spec_body"]', 'spec_body');
  set('[data-i18n="spec1_title"]', 'spec1_title');
  set('[data-i18n="spec1_text"]', 'spec1_text');
  set('[data-i18n="spec2_title"]', 'spec2_title');
  set('[data-i18n="spec2_text"]', 'spec2_text');
  set('[data-i18n="spec3_title"]', 'spec3_title');
  set('[data-i18n="spec3_text"]', 'spec3_text');
  document.querySelectorAll('[data-i18n="spec_link"]').forEach(el => el.textContent = t.spec_link);

  // ── Credentials ──
  set('[data-i18n="cred_label"]', 'cred_label');
  set('[data-i18n="cred_title"]', 'cred_title');
  set('[data-i18n="cred_body"]', 'cred_body');
  set('[data-i18n="cred_bio"]', 'cred_bio');
  set('[data-i18n="cred1_title"]', 'cred1_title');
  set('[data-i18n="cred1_inst"]', 'cred1_inst');
  set('[data-i18n="cred2_title"]', 'cred2_title');
  set('[data-i18n="cred2_inst"]', 'cred2_inst');
  set('[data-i18n="cred3_title"]', 'cred3_title');
  set('[data-i18n="cred3_inst"]', 'cred3_inst');
  set('[data-i18n="cred4_title"]', 'cred4_title');
  set('[data-i18n="cred4_inst"]', 'cred4_inst');

  // ── Reviews ──
  set('[data-i18n="rev_label"]', 'rev_label');
  set('[data-i18n="rev_title"]', 'rev_title');
  set('[data-i18n="rev1_quote"]', 'rev1_quote');
  set('[data-i18n="rev1_name"]', 'rev1_name');
  set('[data-i18n="rev1_proc"]', 'rev1_proc');
  set('[data-i18n="rev2_quote"]', 'rev2_quote');
  set('[data-i18n="rev2_name"]', 'rev2_name');
  set('[data-i18n="rev2_proc"]', 'rev2_proc');
  set('[data-i18n="rev3_quote"]', 'rev3_quote');
  set('[data-i18n="rev3_name"]', 'rev3_name');
  set('[data-i18n="rev3_proc"]', 'rev3_proc');

  // ── Education ──
  set('[data-i18n="edu_label"]', 'edu_label');
  set('[data-i18n="edu_title"]', 'edu_title');
  set('[data-i18n="art1_cat"]', 'art1_cat');
  set('[data-i18n="art1_time"]', 'art1_time');
  set('[data-i18n="art1_title"]', 'art1_title');
  set('[data-i18n="art1_text"]', 'art1_text');
  set('[data-i18n="art2_cat"]', 'art2_cat');
  set('[data-i18n="art2_time"]', 'art2_time');
  set('[data-i18n="art2_title"]', 'art2_title');
  set('[data-i18n="art2_text"]', 'art2_text');
  set('[data-i18n="art3_cat"]', 'art3_cat');
  set('[data-i18n="art3_time"]', 'art3_time');
  set('[data-i18n="art3_title"]', 'art3_title');
  set('[data-i18n="art3_text"]', 'art3_text');
  document.querySelectorAll('[data-i18n="art_read"]').forEach(el => el.textContent = t.art_read);

  // ── Contact ──
  set('[data-i18n="con_label"]', 'con_label');
  set('[data-i18n="con_title"]', 'con_title');
  set('[data-i18n="con_phone_label"]', 'con_phone_label');
  set('[data-i18n="con_phone"]', 'con_phone');
  set('[data-i18n="con_phone_sub"]', 'con_phone_sub');
  set('[data-i18n="con_email_label"]', 'con_email_label');
  set('[data-i18n="con_email"]', 'con_email');
  set('[data-i18n="con_email_sub"]', 'con_email_sub');
  set('[data-i18n="con_loc_label"]', 'con_loc_label');
  set('[data-i18n="con_loc"]', 'con_loc');
  set('[data-i18n="con_loc_sub"]', 'con_loc_sub');
  set('[data-i18n="form_title"]', 'form_title');

  // Form labels and placeholders
  set('label[for="name"]', 'form_name');
  set('label[for="phone"]', 'form_phone');
  set('label[for="email"]', 'form_email');
  set('label[for="message"]', 'form_msg');
  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const emailInput = document.getElementById('email');
  const msgInput = document.getElementById('message');
  if (nameInput)  nameInput.placeholder  = t.form_name_ph;
  if (phoneInput) phoneInput.placeholder = t.form_phone_ph;
  if (emailInput) emailInput.placeholder = t.form_email_ph;
  if (msgInput)   msgInput.placeholder   = t.form_msg_ph;
  set('[data-i18n="form_submit"]', 'form_submit');

  // ── Footer ──
  document.querySelectorAll('[data-i18n="nav_logo"]').forEach(el => el.textContent = t.nav_logo);
  set('[data-i18n="foot_tagline"]', 'foot_tagline');
  set('[data-i18n="foot_practice"]', 'foot_practice');
  set('[data-i18n="foot_about"]', 'foot_about');
  set('[data-i18n="foot_spec"]', 'foot_spec');
  set('[data-i18n="foot_exp"]', 'foot_exp');
  set('[data-i18n="foot_consult"]', 'foot_consult');
  set('[data-i18n="foot_resources"]', 'foot_resources');
  set('[data-i18n="foot_edu"]', 'foot_edu');
  set('[data-i18n="foot_prep"]', 'foot_prep');
  set('[data-i18n="foot_recovery"]', 'foot_recovery');
  set('[data-i18n="foot_stories"]', 'foot_stories');
  set('[data-i18n="foot_legal"]', 'foot_legal');
  set('[data-i18n="foot_privacy"]', 'foot_privacy');
  set('[data-i18n="foot_terms"]', 'foot_terms');
  set('[data-i18n="foot_disclaimer"]', 'foot_disclaimer');
  set('[data-i18n="foot_copy"]', 'foot_copy');

  // Update page title and meta
  document.title = lang === 'ar' ? 'د. عباس | رعاية طبية فاخرة' : 'Dr. Abbas | Luxury Medical Care';
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', lang === 'ar'
      ? 'الممارسة الخاصة للدكتور عباس، جراح رائد يقدم رعاية طبية متميزة بدقة ورحمة لا مثيل لهما.'
      : 'The private practice of Dr. Abbas, a leading surgeon providing premium medical care with unmatched precision and compassion.');
  }

  localStorage.setItem('lang', lang);
}

// ── Initialize and wire up toggle buttons ──
(function() {
  const savedLang = localStorage.getItem('lang') || 'en';
  
  document.querySelectorAll('.lang-toggle__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLang(btn.dataset.lang);
    });
  });

  // Apply on load
  applyLang(savedLang);
})();
