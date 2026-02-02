import { FaWhatsapp, FaFacebook, FaInstagram, FaStar, FaPhone, FaEnvelope, FaMapMarkerAlt, FaBars, FaTimes } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const programs = [
    { 
      id: 1, 
      title: "الإنجليزية المكثفة", 
      price: "150 درهم", 
      duration: "3 أشهر", 
      benefits: ["24 حصة", "مواد تعليمية", "شهادة معتمدة"],
      image: "/programs_images/english.png"
    },
    { 
      id: 2, 
      title: "الفرنسية للأعمال", 
      price: "250 درهم", 
      duration: "4 أشهر", 
      benefits: ["30 حصة", "تدريب عملي", "إعداد للسفر"],
      image: "/programs_images/french.png"
    },
    { 
      id: 3, 
      title: "الإسبانية للمحادثة", 
      price: "500 درهم", 
      duration: "2.5 شهر", 
      benefits: ["20 حصة", "نادي محادثة", "دروس صوتية"],
      image: "/programs_images/Spanish.png"
    },
    { 
      id: 4, 
      title: "الألمانية الشاملة", 
      price: "700 درهم", 
      duration: "5 أشهر", 
      benefits: ["35 حصة", "اختبارات دورية", "تدريب على الامتحانات"],
      image: "/programs_images/Alman.png"
    }
  ];

  const goals = [
    "تحسين مهارات المحادثة اليومية",
    "التأهل للوظائف الدولية",
    "التحضير للدراسة في الخارج",
    "فهم الثقافات المختلفة",
    "تنمية الثقة في استخدام اللغة",
    "تحقيق أهداف مهنية محددة"
  ];

  const features = [
    { icon: "👨‍🏫", title: "معلمون معتمدون", desc: "مدربون ذوو خبرة عالمية" },
    { icon: "📚", title: "مناهج حديثة", desc: "مواد تعليمية متطورة" },
    { icon: "💻", title: "تعليم تفاعلي", desc: "فصول افتراضية وتقليدية" },
    { icon: "🎯", title: "خطط شخصية", desc: "برامج تناسب كل طالب" }
  ];

  const testimonials = [
    { 
      name: "أحمد محمد", 
      role: "مهندس", 
      comment: "البرنامج غير مستواي في الإنجليزية بشكل ملحوظ خلال شهرين!", 
      gender: "male",
      image: "/testimonial-comments/manone.png"
    },
    { 
      name: "سارة الخالد", 
      role: "طالبة طب", 
      comment: "أفضل مركز واجهته، المعلمات محترفات والجو تعليمي رائع", 
      gender: "female",
      image: "/testimonial-comments/womanone.png"
    },
    { 
      name: "خالد الفهد", 
      role: "رجل أعمال", 
      comment: "ساعدوني في تعلم الفرنسية لأعمالي في وقت قياسي", 
      gender: "male",
      image: "/testimonial-comments/mantwo.png"
    },
    { 
      name: "نورا السعيد", 
      role: "معلمة", 
      comment: "برنامج الإسبانية كان ممتعاً وفعالاً، أنصح الجميع به", 
      gender: "female",
      image: "/testimonial-comments/womantwo.png"
    },
    { 
      name: "فيصل الراشد", 
      role: "طالب", 
      comment: "التعليم التفاعلي سهل علي الفهم والتذكر", 
      gender: "male",
      image: "/testimonial-comments/manthree.png"
    },
    { 
      name: "لمى الحربي", 
      role: "موظفة", 
      comment: "الشهادة المعتمدة فتحت لي فرص عمل جديدة", 
      gender: "female",
      image: "/testimonial-comments/womanthree.png"
    }
  ];

  const navItems = [
    { title: 'الرئيسية', link_to_nav: 'main' },
    { title: 'البرامج', link_to_nav: 'asaar' },
    { title: 'الأسعار', link_to_nav: 'asaar' },
    { title: 'اتصل بنا', link_to_nav: 'itasil_bina' }
  ];

  return (
    <div dir="rtl" className="font-['Noto_Sans_Arabic',_sans-serif] relative min-h-screen">
      {/* Background Image with Blur */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <img 
          src="/backgroundbackground.png" 
          alt="Background"
          className="w-full h-full object-cover blur-sm opacity-20"
        />
      </div>

      {/* Fixed Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gradient-to-r from-[#f4f378] to-[#b1c3f6] shadow-lg backdrop-blur-md bg-opacity-90' : 'bg-gradient-to-r from-[#f4f378] to-[#b1c3f6]'}`}>
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
          
            {/* Logo & Title */}
            <div className="text-center">
              <h1 className="text-xl md:text-2xl font-bold text-gray-800 font-['Tajawal',_sans-serif]">مركز النور لتدريس اللغات</h1>
              <p className="text-gray-700 text-xs mt-1">نور طريقك لإتقان اللغات</p>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-4">
              {navItems.map((item) => (
                <a key={item.title} href={`#${item.link_to_nav}`} className="text-gray-800 hover:text-gray-400 transition-colors text-sm font-medium">
                  {item.title}
                </a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-800 text-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Social Icons */}
            <div className="hidden md:flex gap-4">
              <a href="https://wa.me/966500000000" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                <FaWhatsapp className="text-gray-800 text-xl hover:text-green-400" />
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                <FaFacebook className="text-gray-800 text-xl hover:text-blue-600" />
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                <FaInstagram className="text-gray-800 text-xl hover:text-pink-600" />
              </a>
            </div>
            
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-3 border-t border-gray-300 pt-3">
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a 
                    key={item.title} 
                    href={`#${item.link_to_nav}`} 
                    className="text-gray-800 hover:text-gray-400 transition-colors text-sm font-medium py-2 border-b border-gray-200 last:border-b-0"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
              <div className="flex gap-4 mt-4 justify-center">
                <a href="https://wa.me/966500000000" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                  <FaWhatsapp className="text-gray-800 text-xl hover:text-green-400" />
                </a>
                <a href="#" className="hover:scale-110 transition-transform">
                  <FaFacebook className="text-gray-800 text-xl hover:text-blue-600" />
                </a>
                <a href="#" className="hover:scale-110 transition-transform">
                  <FaInstagram className="text-gray-800 text-xl hover:text-pink-600" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-12 container mx-auto px-4 relative z-10">
        {/* Part 1: Description */}
        <section id="main" className="mb-16">
          <div className="bg-gradient-to-l from-[#f4f378] via-[#b1c3f6] to-[#f9c3f6] rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="lg:w-2/3">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 font-['Tajawal',_sans-serif]">
                  مركز النور لتدريس اللغات
                </h2>
                <p className="text-gray-800 text-base leading-relaxed mb-4">
                  نقدم في مركزنا برامج تعليمية متكاملة لتعليم اللغات الإنجليزية والفرنسية والإسبانية والألمانية بأحدث المناهج وأساليب التعليم التفاعلي. 
                  نحن نؤمن بأن إتقان اللغات يفتح آفاقاً جديدة للتواصل والفرص المهنية والدراسية.
                </p>
                <div className="flex items-center gap-3">
                  <FaWhatsapp className="text-green-600 text-2xl animate-pulse" />
                  <a href="https://wa.me/966500000000" target="_blank" rel="noopener noreferrer" className="bg-white text-gray-800 px-5 py-2 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg text-sm border border-gray-300">
                    راسلنا عبر واتساب
                  </a>
                </div>
              </div>
              <div className="lg:w-1/3">
                <div className="relative w-full h-64 rounded-xl overflow-hidden">
                  <img 
                    src="/home_image/home_image.png" 
                    alt="مركز تعليم اللغات"
                    className="object-cover w-full h-full rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Part 2: Programs */}
        <section id="asaar" className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8 font-['Tajawal',_sans-serif]">
            إنضم لأقوى برامجنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {programs.map((program) => (
              <div key={program.id} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200">
                <div className="h-40 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f4f378] via-[#b1c3f6] to-[#f9c3f6] opacity-80"></div>
                  <div className="relative h-full">
                    <img 
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover mix-blend-overlay"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-gray-800 text-lg font-bold font-['Tajawal',_sans-serif]">{program.title}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xl font-bold text-gray-800">{program.price}</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">{program.duration}</span>
                  </div>
                  <ul className="space-y-1 mb-4">
                    {program.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-gray-700 text-sm">
                        <FaStar className="text-[#f4f378] ml-2 text-xs" /> {benefit}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-gradient-to-r from-[#f4f378] via-[#b1c3f6] to-[#f9c3f6] text-gray-800 py-2 rounded-lg font-bold hover:opacity-90 transition-all text-sm">
                    سجل الآن
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Part 3: Goals */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8 font-['Tajawal',_sans-serif]">
            الهدف من برامجنا
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map((goal, index) => (
              <div key={index} className="group bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-r from-[#f4f378] via-[#b1c3f6] to-[#f9c3f6] p-2 rounded-full min-w-8 min-h-8 flex items-center justify-center">
                    <span className="text-gray-800 font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-gray-800 text-base font-medium group-hover:text-[#b1c3f6] transition-colors">
                    {goal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Part 4: Features */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8 font-['Tajawal',_sans-serif]">
            مميزات برامجنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-[#f4f378] via-[#b1c3f6] to-[#f9c3f6] w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 font-['Tajawal',_sans-serif]">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Part 5: Testimonials */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8 font-['Tajawal',_sans-serif]">
            بعض الآراء
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((person, index) => (
              <div key={index} className="bg-white rounded-xl p-5 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200">
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <img 
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-gray-800">{person.name}</h4>
                    <p className="text-gray-600 text-sm">{person.role}</p>
                    <div className="flex text-[#f4f378] mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-xs" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm italic border-r-3 border-[#b1c3f6] pr-3">
                  "{person.comment}"
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#f4f378] via-[#b1c3f6] to-[#f9c3f6] text-gray-800 py-8 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-bold mb-4 font-['Tajawal',_sans-serif]">مركز النور لتدريس اللغات</h3>
              <p className="text-gray-700 text-sm">
                نفتح آفاق التواصل العالمي من خلال تعليم اللغات بأفضل المناهج العالمية.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4 font-['Tajawal',_sans-serif]">روابط سريعة</h4>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.title}>
                    <a href={`#${item.link_to_nav}`} className="hover:text-gray-400 transition-colors text-sm">{item.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div id="itasil_bina">
              <h4 className="text-lg font-bold mb-4 font-['Tajawal',_sans-serif]">اتصل بنا</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FaPhone className="text-gray-700 text-sm" />
                  <span className="text-sm">+966 12 345 6789</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-gray-700 text-sm" />
                  <span className="text-sm">info@alnoor-languages.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-gray-700 text-sm" />
                  <span className="text-sm">جدة، المملكة العربية السعودية</span>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <a href="#" className="hover:text-green-600">
                  <FaWhatsapp className="text-lg" />
                </a>
                <a href="#" className="hover:text-blue-600">
                  <FaFacebook className="text-lg" />
                </a>
                <a href="#" className="hover:text-pink-600">
                  <FaInstagram className="text-lg" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-300 mt-6 pt-6 text-center text-gray-700 text-sm">
            <p>© {new Date().getFullYear()} مركز النور لتدريس اللغات. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}