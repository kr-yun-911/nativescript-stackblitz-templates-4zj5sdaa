import { Application } from '@nativescript/core';

Application.run({ moduleName: 'app-root' });import React, { useState } from 'react';
import { BookOpen, MessageCircle, Video, CheckCircle, Star, Globe, Menu, X, Mail, Calendar, Users, CreditCard, ChevronDown } from 'lucide-react';

const KoreanTutorSite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en', 'fr', 'kr'
  const [currency, setCurrency] = useState('EUR'); // 'EUR', 'KRW'

  // 다국어 데이터
  const t = {
    en: {
      nav_about: "About Me",
      nav_method: "Method",
      nav_classes: "Classes",
      nav_pricing: "Pricing",
      nav_book: "Book a Lesson",
      hero_badge: "🇰🇷 MA in Korean Education & French Major",
      hero_title_1: "Learn Real Korean with",
      hero_title_2: "Teacher Yun",
      hero_desc: "Master's degree holder in KFL. Experience the authentic 'Korean University Language School' style. Specialized in teaching French speakers.",
      hero_cta_trial: "Book Trial ($10)",
      hero_cta_view: "View Classes",
      about_title: "Hello! I'm Yun.",
      about_desc: "I majored in French Language & Literature and hold a Master's degree in Teaching Korean as a Foreign Language. My goal is to help you speak naturally.",
      about_card_1: "Bilingual (FR/KR)",
      about_card_1_desc: "Fluent in French. Clear explanations available for French speakers when needed.",
      about_card_2: "Immersion Method",
      about_card_2_desc: "Classes are conducted primarily in Korean, just like in Korea. Don't worry, I make it easy to understand!",
      about_card_3: "Online Live",
      about_card_3_desc: "Interactive classes via Google Meet. Preparing you for study or life in Korea.",
      method_title: "Teaching Philosophy",
      method_subtitle: "Why 'Korean Only'?",
      method_desc: "I use the direct teaching method used in Korean universities. Minimizing other languages helps you think in Korean. Even if you don't speak English well, visuals and context make it easy to follow. This is the fastest way to prepare for life in Korea.",
      classes_title: "Curriculum",
      class_beg_int: "Beginner & Intermediate",
      class_beg_int_time: "90 min",
      class_topik: "TOPIK II Prep",
      class_topik_time: "90 min",
      class_travel: "Travel / Hobby",
      class_travel_time: "60 min / 90 min",
      pricing_title: "Tuition & Fees",
      pricing_subtitle: "Transparent pricing for your goals",
      pricing_trial: "Trial Lesson (30 min)",
      pricing_trial_price_eur: "10 EUR / USD",
      pricing_trial_price_krw: "14,000 KRW",
      pricing_1on1: "1:1 Private",
      pricing_group2: "Group (2 ppl)",
      pricing_group3: "Group (3 ppl)",
      pricing_group4: "Group (4 ppl)",
      pricing_travel: "Travel (1:1)",
      pricing_unit_person: "/ person",
      pricing_discount_title: "Long-term Discount",
      pricing_discount_1on1: "1:1 Class: 3 months (-7%), 6 months (-12%), 1 year (-18%)",
      pricing_discount_group: "Group Class: 3 months (-5%), 6 months (-10%), 1 year (-15%)",
      pricing_krw_notice: "* The KRW price is a fixed price provided only for foreign learners residing in Korea or those who have a Korean bank account and prefer to pay in KRW. It does not apply exchange rate fluctuations.",
      contact_title: "Ready to Start?",
      contact_desc: "Let's discuss your goals in a trial lesson.",
      contact_btn_cal: "Go to Booking Calendar",
      contact_btn_email: "Send an Email",
    },
    fr: {
      nav_about: "À propos",
      nav_method: "Méthode",
      nav_classes: "Cours",
      nav_pricing: "Tarifs",
      nav_book: "Réserver",
      hero_badge: "🇰🇷 Master en FLE (Coréen) & Spécialiste Francophone",
      hero_title_1: "Apprenez le vrai coréen avec",
      hero_title_2: "Professeure Yun",
      hero_desc: "Diplômée de Master. Découvrez le style authentique des 'écoles de langue universitaires coréennes'. Spécialisée pour les francophones.",
      hero_cta_trial: "Essai (10€)",
      hero_cta_view: "Voir les cours",
      about_title: "Bonjour ! Je suis Yun.",
      about_desc: "J'ai étudié la langue et la littérature françaises et j'ai un Master en enseignement du coréen. Mon but est de vous aider à parler naturellement.",
      about_card_1: "Bilingue (FR/KR)",
      about_card_1_desc: "Je parle couramment français. Des explications claires en français sont disponibles si nécessaire.",
      about_card_2: "Méthode Immersive",
      about_card_2_desc: "Les cours sont principalement en coréen. Ne vous inquiétez pas, je rends tout facile à comprendre !",
      about_card_3: "En ligne (Live)",
      about_card_3_desc: "Cours interactifs via Google Meet. Idéal pour préparer un voyage ou des études en Corée.",
      method_title: "Philosophie d'enseignement",
      method_subtitle: "Pourquoi 'Tout en Coréen' ?",
      method_desc: "J'utilise la méthode directe des universités coréennes. Minimiser les autres langues vous aide à penser en coréen. Même sans anglais, les visuels et le contexte facilitent la compréhension. C'est le meilleur moyen de se préparer à la vie en Corée.",
      classes_title: "Curriculum",
      class_beg_int: "Débutant & Intermédiaire",
      class_beg_int_time: "90 min",
      class_topik: "Préparation TOPIK II",
      class_topik_time: "90 min",
      class_travel: "Voyage / Loisir",
      class_travel_time: "60 min / 90 min",
      pricing_title: "Tarifs",
      pricing_subtitle: "Des prix transparents pour vos objectifs",
      pricing_trial: "Leçon d'essai (30 min)",
      pricing_trial_price_eur: "10 EUR / USD",
      pricing_trial_price_krw: "14,000 KRW",
      pricing_1on1: "1:1 Privé",
      pricing_group2: "Groupe (2 pers)",
      pricing_group3: "Groupe (3 pers)",
      pricing_group4: "Groupe (4 pers)",
      pricing_travel: "Voyage (1:1)",
      pricing_unit_person: "/ pers",
      pricing_discount_title: "Réduction Longue Durée",
      pricing_discount_1on1: "Cours 1:1 : 3 mois (-7%), 6 mois (-12%), 1 an (-18%)",
      pricing_discount_group: "Cours de groupe : 3 mois (-5%), 6 mois (-10%), 1 an (-15%)",
      pricing_krw_notice: "* Le prix en KRW est un prix fixe proposé uniquement aux apprenants étrangers résidant en Corée ou possédant un compte bancaire coréen. Les fluctuations du taux de change ne sont pas appliquées.",
      contact_title: "Prêt à commencer ?",
      contact_desc: "Discutons de vos objectifs lors d'une leçon d'essai.",
      contact_btn_cal: "Voir le calendrier",
      contact_btn_email: "Envoyer un email",
    },
    kr: {
      nav_about: "강사 소개",
      nav_method: "교육 방식",
      nav_classes: "수업 안내",
      nav_pricing: "수강료",
      nav_book: "수업 예약",
      hero_badge: "🇰🇷 불어불문 전공 & 한국어 교육 석사",
      hero_title_1: "제대로 배우는 한국어,",
      hero_title_2: "윤 선생님과 함께",
      hero_desc: "한국어 교육 석사 전공. 한국 대학 어학당 방식 그대로, 체계적이고 몰입감 있는 수업을 경험하세요. 프랑스어권 학습자 맞춤 지도 가능.",
      hero_cta_trial: "시범 수업 신청",
      hero_cta_view: "커리큘럼 보기",
      about_title: "안녕하세요! 윤정입니다.",
      about_desc: "불어불문학을 전공하고 외국어로서의 한국어 교육 석사 과정을 마쳤습니다. 여러분이 한국어로 자연스럽게 소통할 수 있도록 돕겠습니다.",
      about_card_1: "프랑스어 능통",
      about_card_1_desc: "프랑스어권 학습자에게는 필요 시 불어로 명쾌한 설명이 가능합니다.",
      about_card_2: "몰입형 교육",
      about_card_2_desc: "한국 어학당처럼 한국어 사용을 최대화합니다. 걱정 마세요, 쉽게 이해할 수 있도록 이끌어 드립니다.",
      about_card_3: "온라인 라이브",
      about_card_3_desc: "Google Meet를 통한 실시간 수업. 한국 유학이나 거주를 미리 대비할 수 있습니다.",
      method_title: "교육 철학",
      method_subtitle: "왜 '한국어 몰입 교육'인가요?",
      method_desc: "한국 대학 부속 어학당에서 사용하는 방식을 채택합니다. 매개어(영어 등) 사용을 줄여야 한국어 사고력이 자라납니다. 영어가 유창하지 않아도 시각 자료와 쉬운 설명으로 충분히 소통 가능하니 걱정하지 마세요.",
      classes_title: "수업 구성",
      class_beg_int: "초급 & 중급 정규",
      class_beg_int_time: "90분",
      class_topik: "TOPIK II 대비반",
      class_topik_time: "90분",
      class_travel: "여행 / 취미 회화",
      class_travel_time: "60분 / 90분",
      pricing_title: "수강료 안내",
      pricing_subtitle: "합리적이고 투명한 가격",
      pricing_trial: "시범 수업 (30분)",
      pricing_trial_price_eur: "10 EUR / USD",
      pricing_trial_price_krw: "14,000 원",
      pricing_1on1: "1:1 개인 수업",
      pricing_group2: "2인 그룹",
      pricing_group3: "3인 그룹",
      pricing_group4: "4인 그룹",
      pricing_travel: "여행 회화 (1:1)",
      pricing_unit_person: "/ 1인",
      pricing_discount_title: "장기 등록 할인",
      pricing_discount_1on1: "1:1 수업: 3개월 (-7%), 6개월 (-12%), 1년 (-18%)",
      pricing_discount_group: "그룹 수업: 3개월 (-5%), 6개월 (-10%), 1년 (-15%)",
      pricing_krw_notice: "* 원화(KRW) 결제 옵션은 한국에 거주하거나 한국 계좌를 가지고 있어 원화 결제를 선호하는 외국인 학습자에 한해 제공되는 고정 가격입니다. 환율 변동은 적용되지 않습니다.",
      contact_title: "한국어, 지금 시작하세요!",
      contact_desc: "시범 수업에서 학습 목표와 계획을 함께 세워봐요.",
      contact_btn_cal: "예약 캘린더 바로가기",
      contact_btn_email: "이메일 문의하기",
    }
  };

  const currentText = t[language];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <span className="text-xl md:text-2xl font-bold text-rose-500 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
                Korean on <span className="text-stone-700">Yun</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('about')} className="text-stone-600 hover:text-rose-500 transition font-medium">{currentText.nav_about}</button>
              <button onClick={() => scrollToSection('method')} className="text-stone-600 hover:text-rose-500 transition font-medium">{currentText.nav_method}</button>
              <button onClick={() => scrollToSection('classes')} className="text-stone-600 hover:text-rose-500 transition font-medium">{currentText.nav_classes}</button>
              <button onClick={() => scrollToSection('pricing')} className="text-stone-600 hover:text-rose-500 transition font-medium">{currentText.nav_pricing}</button>
              
              {/* Language Switcher */}
              <div className="flex bg-stone-100 rounded-full p-1 ml-4">
                {['en', 'fr', 'kr'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1 rounded-full text-sm font-bold transition ${language === lang ? 'bg-white text-rose-500 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              <button onClick={() => scrollToSection('contact')} className="bg-rose-500 text-white px-5 py-2 rounded-full hover:bg-rose-600 transition font-bold shadow-md hover:shadow-lg">
                {currentText.nav_book}
              </button>
            </div>

            {/* Mobile Menu Button & Language */}
            <div className="md:hidden flex items-center gap-3">
              <div className="flex bg-stone-100 rounded-full p-1">
                {['en', 'fr', 'kr'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-1 rounded-full text-xs font-bold transition ${language === lang ? 'bg-white text-rose-500 shadow-sm' : 'text-stone-400'}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-600 p-1">
                {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-lg">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-stone-600 font-medium py-2">{currentText.nav_about}</button>
            <button onClick={() => scrollToSection('method')} className="block w-full text-left text-stone-600 font-medium py-2">{currentText.nav_method}</button>
            <button onClick={() => scrollToSection('classes')} className="block w-full text-left text-stone-600 font-medium py-2">{currentText.nav_classes}</button>
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left text-stone-600 font-medium py-2">{currentText.nav_pricing}</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-center bg-rose-500 text-white px-4 py-3 rounded-lg font-bold shadow-md">
              {currentText.nav_book}
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-block bg-rose-100 text-rose-600 px-4 py-1.5 rounded-full text-sm font-bold mb-2 shadow-sm">
            {currentText.hero_badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-stone-900">
            {currentText.hero_title_1} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600">{currentText.hero_title_2}</span>
          </h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            {currentText.hero_desc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-6">
            <button onClick={() => scrollToSection('pricing')} className="bg-rose-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-rose-600 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-1">
              <Calendar size={20} />
              {currentText.hero_cta_trial}
            </button>
            <button onClick={() => scrollToSection('classes')} className="bg-white text-stone-700 border-2 border-stone-200 px-8 py-4 rounded-full text-lg font-bold hover:border-rose-300 hover:text-rose-500 transition flex items-center justify-center gap-2">
              <BookOpen size={20} />
              {currentText.hero_cta_view}
            </button>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-lg">
          <div className="absolute inset-0 bg-gradient-to-tr from-rose-200 to-purple-200 rounded-full blur-3xl opacity-40 transform translate-x-4 translate-y-4"></div>
          {/* Image Placeholder */}
          <div className="relative w-full aspect-square bg-stone-100 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white flex flex-col items-center justify-center text-stone-400">
             <div className="w-32 h-32 bg-stone-200 rounded-full mb-4 animate-pulse"></div>
             <span className="font-medium">Yun's Photo</span>
             {/* Replace with <img src="/path/to/yun.jpg" alt="Yun" className="w-full h-full object-cover" /> */}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-stone-900">{currentText.about_title}</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              {currentText.about_desc}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Globe size={32} />, title: currentText.about_card_1, desc: currentText.about_card_1_desc, color: "text-blue-600", bg: "bg-blue-50" },
              { icon: <MessageCircle size={32} />, title: currentText.about_card_2, desc: currentText.about_card_2_desc, color: "text-rose-600", bg: "bg-rose-50" },
              { icon: <Video size={32} />, title: currentText.about_card_3, desc: currentText.about_card_3_desc, color: "text-purple-600", bg: "bg-purple-50" }
            ].map((card, idx) => (
              <div key={idx} className="p-8 bg-stone-50 rounded-2xl hover:bg-white hover:shadow-xl transition duration-300 border border-transparent hover:border-stone-100 group">
                <div className={`w-16 h-16 ${card.bg} ${card.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300`}>
                  {card.icon}
                </div>
                <h3 className="font-bold text-xl mb-3 text-stone-900">{card.title}</h3>
                <p className="text-stone-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="method" className="py-24 bg-stone-900 text-white">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="inline-block bg-rose-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 tracking-wider uppercase">
              {currentText.method_title}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              {currentText.method_subtitle}
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed mb-8">
              {currentText.method_desc}
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-stone-300">
                <CheckCircle className="text-rose-500" size={20} /> 
                <span>Google Meet</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <CheckCircle className="text-rose-500" size={20} /> 
                <span>Direct Method</span>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-stone-800 p-8 rounded-3xl border border-stone-700 relative overflow-hidden">
             {/* Abstract Visual for Immersion */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500 rounded-full blur-3xl opacity-20"></div>
             <div className="relative z-10 space-y-4">
                <div className="bg-stone-700 p-4 rounded-xl flex gap-4 items-center">
                  <div className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center text-white font-bold">T</div>
                  <div className="bg-white text-stone-900 px-4 py-2 rounded-lg rounded-tl-none text-sm">
                     "사과 (Sagwa) 🍎" <br/>
                     <span className="text-stone-400 text-xs">Only Korean + Visuals</span>
                  </div>
                </div>
                <div className="bg-stone-700 p-4 rounded-xl flex gap-4 items-center flex-row-reverse">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">S</div>
                  <div className="bg-blue-100 text-blue-900 px-4 py-2 rounded-lg rounded-tr-none text-sm">
                     "Ah! Apple! I understand."
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">{currentText.classes_title}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Class 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition border border-stone-100 flex flex-col">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{currentText.class_beg_int}</h3>
              <p className="text-stone-500 mb-6 flex items-center gap-2">
                <Users size={16} /> 1:1 or Group
                <span className="text-stone-300">|</span>
                <span className="text-rose-500 font-medium">{currentText.class_beg_int_time}</span>
              </p>
              <ul className="space-y-3 text-stone-600 flex-1">
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Level 1 ~ 6</li>
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Grammar & Expression</li>
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Speaking Practice</li>
              </ul>
            </div>

            {/* Class 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition border border-stone-100 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-rose-50 rounded-bl-full -mr-10 -mt-10"></div>
              <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-6 relative z-10">
                <Star size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{currentText.class_topik}</h3>
              <p className="text-stone-500 mb-6 flex items-center gap-2">
                 <Users size={16} /> 1:1 or Group
                 <span className="text-stone-300">|</span>
                 <span className="text-rose-500 font-medium">{currentText.class_topik_time}</span>
              </p>
              <ul className="space-y-3 text-stone-600 flex-1">
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>TOPIK 3~6 Level</li>
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Writing Correction</li>
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Mock Exams</li>
              </ul>
            </div>

            {/* Class 3 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition border border-stone-100 flex flex-col">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{currentText.class_travel}</h3>
              <p className="text-stone-500 mb-6 flex items-center gap-2">
                 <Users size={16} /> 1:1 Only
                 <span className="text-stone-300">|</span>
                 <span className="text-rose-500 font-medium">{currentText.class_travel_time}</span>
              </p>
              <ul className="space-y-3 text-stone-600 flex-1">
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Survival Korean</li>
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>K-Culture / Drama</li>
                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2"></div>Free Talking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">{currentText.pricing_title}</h2>
            <p className="text-stone-600 mb-8">{currentText.pricing_subtitle}</p>

            {/* Currency Toggle */}
            <div className="inline-flex bg-stone-100 p-1 rounded-xl">
              <button 
                onClick={() => setCurrency('EUR')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition ${currency === 'EUR' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500'}`}
              >
                International (EUR/USD)
              </button>
              <button 
                onClick={() => setCurrency('KRW')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition ${currency === 'KRW' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500'}`}
              >
                Korea (KRW)
              </button>
            </div>
          </div>

          {/* Trial Lesson Card */}
          <div className="bg-gradient-to-r from-rose-500 to-rose-600 rounded-2xl p-6 mb-12 text-white flex flex-col md:flex-row items-center justify-between shadow-lg">
             <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="bg-white/20 p-3 rounded-full">
                  <Star fill="white" className="text-white" />
                </div>
                <div>
                   <h3 className="font-bold text-lg">{currentText.pricing_trial}</h3>
                   <p className="text-rose-100 text-sm">One-time offer for new students</p>
                </div>
             </div>
             <div className="text-2xl font-bold">
                {currency === 'EUR' ? currentText.pricing_trial_price_eur : currentText.pricing_trial_price_krw}
             </div>
          </div>

          {/* Pricing Table */}
          <div className="border border-stone-200 rounded-2xl overflow-hidden mb-8">
            <div className="bg-stone-50 p-4 border-b border-stone-200 grid grid-cols-3 gap-4 font-bold text-stone-700 text-sm md:text-base">
              <div className="col-span-2">Class Type (90 min)</div>
              <div className="text-right">Price {currentText.pricing_unit_person}</div>
            </div>
            
            <div className="divide-y divide-stone-100">
              {/* 1:1 */}
              <div className="p-4 grid grid-cols-3 gap-4 items-center hover:bg-stone-50 transition">
                <div className="col-span-2 font-medium flex items-center gap-2">
                  <Users size={18} className="text-rose-500" /> {currentText.pricing_1on1}
                </div>
                <div className="text-right font-bold text-stone-900">
                  {currency === 'EUR' ? "50 EUR / USD" : "50,000 KRW"}
                </div>
              </div>
              
              {/* Group 2 */}
              <div className="p-4 grid grid-cols-3 gap-4 items-center hover:bg-stone-50 transition">
                <div className="col-span-2 font-medium flex items-center gap-2">
                  <Users size={18} className="text-blue-500" /> {currentText.pricing_group2}
                </div>
                <div className="text-right font-bold text-stone-900">
                  {currency === 'EUR' ? "35 EUR / USD" : "35,000 KRW"}
                </div>
              </div>

              {/* Group 3 */}
              <div className="p-4 grid grid-cols-3 gap-4 items-center hover:bg-stone-50 transition">
                <div className="col-span-2 font-medium flex items-center gap-2">
                  <Users size={18} className="text-blue-500" /> {currentText.pricing_group3}
                </div>
                <div className="text-right font-bold text-stone-900">
                  {currency === 'EUR' ? "30 EUR / USD" : "30,000 KRW"}
                </div>
              </div>

              {/* Group 4 */}
              <div className="p-4 grid grid-cols-3 gap-4 items-center hover:bg-stone-50 transition">
                <div className="col-span-2 font-medium flex items-center gap-2">
                  <Users size={18} className="text-blue-500" /> {currentText.pricing_group4}
                </div>
                <div className="text-right font-bold text-stone-900">
                  {currency === 'EUR' ? "25 EUR / USD" : "25,000 KRW"}
                </div>
              </div>

              {/* Travel 1:1 Special */}
              <div className="p-4 grid grid-cols-3 gap-4 items-center hover:bg-stone-50 transition bg-rose-50/30">
                <div className="col-span-2">
                  <div className="font-medium flex items-center gap-2 text-rose-700">
                    <Globe size={18} /> {currentText.pricing_travel}
                  </div>
                  <div className="text-xs text-rose-500 mt-1 pl-6">60 min session</div>
                </div>
                <div className="text-right font-bold text-rose-700">
                  {currency === 'EUR' ? "35 EUR / USD" : "40,000 KRW"}
                </div>
              </div>
            </div>
          </div>

          {/* Discounts & Disclaimer */}
          <div className="bg-stone-50 rounded-xl p-6 space-y-4">
             <div>
               <h4 className="font-bold text-stone-800 flex items-center gap-2 mb-2">
                 <CreditCard size={18} /> {currentText.pricing_discount_title}
               </h4>
               <ul className="text-sm text-stone-600 space-y-1 ml-6 list-disc">
                 <li>{currentText.pricing_discount_1on1}</li>
                 <li>{currentText.pricing_discount_group}</li>
               </ul>
             </div>
             
             {currency === 'KRW' && (
               <div className="pt-4 border-t border-stone-200">
                 <p className="text-xs text-stone-500 leading-relaxed">
                   {currentText.pricing_krw_notice}
                 </p>
               </div>
             )}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stone-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{currentText.contact_title}</h2>
          <p className="text-stone-400 text-lg mb-12">
            {currentText.contact_desc}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
              <a href="#" className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 px-6 rounded-xl transition shadow-lg shadow-rose-900/20 flex items-center justify-center gap-2">
                <Calendar size={20} />
                {currentText.contact_btn_cal}
              </a>
              <a href="mailto:koreanonyun@gmail.com" className="flex-1 bg-stone-800 hover:bg-stone-700 text-white font-bold py-4 px-6 rounded-xl transition border border-stone-700 flex items-center justify-center gap-2">
                <Mail size={20} />
                {currentText.contact_btn_email}
              </a>
          </div>
          
          <div className="mt-16 pt-8 border-t border-stone-800 text-stone-500 text-sm">
            © 2024 Korean on Yun. All rights reserved. <br/>
            koreanonyun.com
          </div>
        </div>
      </section>
    </div>
  );
};

export default KoreanTutorSite;
