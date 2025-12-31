import React, { useState, useEffect, useRef } from 'react';
import { Star, Shield, Headphones, Truck, RotateCcw, Settings, Mail, Phone, Send, ChevronDown } from 'lucide-react';

const App = () => {
  const [language, setLanguage] = useState('en');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const carouselRef = useRef(null);
  const scrollbarRef = useRef(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Language translations
  const translations = {
    en: {
      title: "SGTworld",
      heroTitle: "Worn by thousands worldwide",
      heroSubtitle: "Look Fresh. Feel Confident. Without Breaking the Bank.",
      shopNow: "SHOP NOW",
      guarantee: "30-DAY SATISFACTION GUARANTEE",
      viralOutfitsTitle: "VIRAL OUTFITS",
      brandMessage1: "Sick of overpriced streetwear that doesn’t fit your vibe?",
      brandMessage2: "has you covered. Get affordable, stylish pieces that actually look good, feel good, and make you stand out.",
      brandMessage3: "Join a crew that's all about real style, real people, real confidence — no stress, no overpriced hype, just streetwear that works for you.",
      testimonialsTitle: "Worn by thousands customers!",
      trustpilot: "Rated 4.5/5 on Trustpilot",
      faqTitle: "FREQUENTLY ASKED QUESTIONS",
      customerService: "24/7 Customer Service",
      orderTime: "How long does it take to get my order?",
      orderTimeAnswer: "Orders are processed within 1–3 business days to ensure fast delivery. Depending on your location, delivery takes only 7–12 business days for orders processed locally. You will receive detailed delivery information, including a track & trace link, as soon as possible in your confirmation email.",
      returnRules: "What are the return rules?",
      returnRulesAnswer: "Yes, we offer a 30-day money-back guarantee, no questions asked. Check our refund policy for more information if needed.",
      worldwideShipping: "Do you ship worldwide?",
      worldwideShippingAnswer: "Yes, we ship worldwide with free shipping on all orders.",
      inquiries: "How can I contact customer support?",
      inquiriesAnswer: "You can reach us via email at lagrainisaad42@gmail.com or through our contact form below. Our team responds within 24 hours.",
      joinCrew: "Ready to join the crew?",
      shopCollection: "SHOP THE COLLECTION",
      contactUs: "CONTACT US",
      sendEmail: "Send Email",
      emailLabel: "Your Email",
      messageLabel: "Your Message",
      contactInfo: "Contact Information",
      companyInfo: "SGTworld is a premium streetwear brand dedicated to providing high-quality, affordable fashion that makes you stand out from the crowd.",
      newsletter: "JOIN OUR NEWSLETTER",
      enterEmail: "Enter your email",
      subscribe: "Subscribe",
      quickLinks: "QUICK LINKS",
      privacyPolicy: "Privacy Policy",
      terms: "Terms of Service",
      shipping: "Shipping Policy",
      returns: "Returns & Exchanges",
      followUs: "FOLLOW US",
      phone: "+34 613 46 04 76",
      language: "Language"
    },
    es: {
      title: "SGTworld",
      heroTitle: "Usado por miles en todo el mundo",
      heroSubtitle: "Luce fresco. Siéntete seguro. Sin gastar demasiado.",
      shopNow: "COMPRAR AHORA",
      guarantee: "GARANTÍA DE SATISFACCIÓN DE 30 DÍAS",
      viralOutfitsTitle: "OUTFITS VIRALES",
      brandMessage1: "¿Cansado de la ropa urbana sobrevalorada que no encaja con tu estilo?",
      brandMessage2: "te tiene cubierto. Consigue piezas asequibles y elegantes que realmente se ven bien, se sienten bien y te hacen destacar.",
      brandMessage3: "Únete a una comunidad que se trata de estilo real, personas reales, confianza real — sin estrés, sin hype sobrevalorado, solo ropa urbana que funciona para ti.",
      testimonialsTitle: "¡Usado por miles de clientes!",
      trustpilot: "Valorado 4.5/5 en Trustpilot",
      faqTitle: "PREGUNTAS FRECUENTES",
      customerService: "Servicio al Cliente 24/7",
      orderTime: "¿Cuánto tiempo tarda en llegar mi pedido?",
      orderTimeAnswer: "Los pedidos se procesan en 1–3 días hábiles para garantizar una entrega rápida. Dependiendo de tu ubicación, la entrega tarda solo 7–12 días hábiles para pedidos procesados localmente. Recibirás información detallada de entrega, incluyendo un enlace de seguimiento, tan pronto como sea posible en tu correo de confirmación.",
      returnRules: "¿Cuáles son las reglas de devolución?",
      returnRulesAnswer: "Sí, ofrecemos una garantía de devolución de dinero de 30 días, sin preguntas. Consulta nuestra política de reembolso para obtener más información si es necesario.",
      worldwideShipping: "¿Envían a todo el mundo?",
      worldwideShippingAnswer: "Sí, enviamos a todo el mundo con envío gratuito en todos los pedidos.",
      inquiries: "¿Cómo puedo contactar con el servicio de atención al cliente?",
      inquiriesAnswer: "Puedes contactarnos por correo electrónico a lagrainisaad42@gmail.com o a través de nuestro formulario de contacto a continuación. Nuestro equipo responde en 24 horas.",
      joinCrew: "¿Listo para unirte a la comunidad?",
      shopCollection: "COMPRAR LA COLECCIÓN",
      contactUs: "CONTÁCTANOS",
      sendEmail: "Enviar Correo",
      emailLabel: "Tu Correo Electrónico",
      messageLabel: "Tu Mensaje",
      contactInfo: "Información de Contacto",
      companyInfo: "SGTworld es una marca de ropa urbana premium dedicada a proporcionar moda de alta calidad y asequible que te hace destacar entre la multitud.",
      newsletter: "ÚNETE A NUESTRO BOLETÍN",
      enterEmail: "Ingresa tu correo electrónico",
      subscribe: "Suscribirse",
      quickLinks: "ENLACES RÁPIDOS",
      privacyPolicy: "Política de Privacidad",
      terms: "Términos de Servicio",
      shipping: "Política de Envío",
      returns: "Devoluciones e Intercambios",
      followUs: "SÍGUENOS",
      phone: "+34 613 46 04 76",
      language: "Idioma"
    }
  };

  const t = translations[language];

  // Deduplicated viral outfits from the actual website
  const viralOutfits = [
    "https://www.noircrew.com/cdn/shop/files/9142015ed1193cc7be641f340ebba557.jpg?v=1762789475",
    "https://www.noircrew.com/cdn/shop/files/c7d7f7cc504fbe9ee007e503f8e86a1f.jpg?v=1762789474",
    "https://www.noircrew.com/cdn/shop/files/9b01a5148ddcd41d96d765fe47aba534.jpg?v=1762789475",
    "https://www.noircrew.com/cdn/shop/files/49683dc4d616bef24b5ed831b2864d1f.jpg?v=1762789476",
    "https://www.noircrew.com/cdn/shop/files/a9a256d2193117d7ecbab05f43f11975.jpg?v=1762789475",
    "https://www.noircrew.com/cdn/shop/files/Ontwerp_zonder_titel_-_2025-08-24T041120.376.webp?v=1762300586",
    "https://www.noircrew.com/cdn/shop/files/ROPE_LACED.webp?v=1762300650",
    "https://www.noircrew.com/cdn/shop/files/Ontwerp_zonder_titel_-_2025-08-24T041042.599.webp?v=1762300713",
    "https://www.noircrew.com/cdn/shop/files/Ontwerp_zonder_titel_-_2025-08-24T041051.832.webp?v=1762300669",
    "https://www.noircrew.com/cdn/shop/files/b5876e8f47aba9ae5f4b8f0ae4be30b8.jpg?v=1762300904",
    "https://www.noircrew.com/cdn/shop/files/65afa56e22af6325cdaf11a6a1c0855a.jpg?v=1762300904",
    "https://www.noircrew.com/cdn/shop/files/5b43b0ca66ed2920d3131d2201709e33.jpg?v=1762301809",
    "https://www.noircrew.com/cdn/shop/files/4e74fc2dfbf59de97f4b543bd9090c86.jpg?v=1762301808",
    "https://www.noircrew.com/cdn/shop/files/111a49cfe5ba5a03360ccf5bb2a4409d.jpg?v=1762301808"
  ];

  // High quality hero image from the actual website
  const heroImage = "https://www.noircrew.com/cdn/shop/files/c0fbdc3e9c341f036b34301466e050de-modified_32b7a485-ff69-4ae4-9e6e-c3f8c9e2b95b.webp?v=1762614329&width=1920";

  // Show only 6 unique reviews (deduplicated from website)
  const reviews = [
    {
      name: "Moha B",
      text: language === 'en' 
        ? "First time ordering and the quality blew me away. Heavy fabric, clean details — feels like luxury but still street." 
        : "Primera vez que pido y la calidad me sorprendió. Tela pesada, detalles limpios — se siente como lujo pero sigue siendo urbano."
    },
    {
      name: "Jayden K",
      text: language === 'en'
        ? "SGTworld got me hooked. The hoodie fits perfect, doesn't lose shape after washing, and honestly feels better than most big brands I've tried."
        : "SGTworld me enganchó. La sudadera queda perfecta, no pierde forma después de lavarla, y honestamente se siente mejor que la mayoría de las marcas grandes que he probado."
    },
    {
      name: "Rashid T",
      text: language === 'en'
        ? "Wearing SGTworld feels like being part of something real. It's not just clothes, it's identity. Proud to rep the crew."
        : "Usar SGTworld se siente como formar parte de algo real. No son solo ropa, es identidad. Orgulloso de representar a la comunidad."
    },
    {
      name: "Dylan M",
      text: language === 'en'
        ? "Fast shipping and a perfect fit. Exactly what I wanted, simple but powerful."
        : "Envío rápido y ajuste perfecto. Exactamente lo que quería, simple pero poderoso."
    },
    {
      name: "Samir A",
      text: language === 'en'
        ? "Finally found a brand that mixes minimal design with strong character. You can feel the quality the moment you put it on."
        : "Finalmente encontré una marca que mezcla diseño minimalista con carácter fuerte. Puedes sentir la calidad en el momento en que te la pones."
    },
    {
      name: "Luca V",
      text: language === 'en'
        ? "SGTworld delivers style and comfort in one. I've been wearing the set non-stop, it's become my go-to fit."
        : "SGTworld ofrece estilo y comodidad en uno. He estado usando el conjunto sin parar, se ha convertido en mi look favorito."
    }
  ];

  const features = [
    {
      icon: <RotateCcw className="w-8 h-8" />,
      title: language === 'en' ? "30-DAY REFUND OPTION" : "OPCIÓN DE REEMBOLSO DE 30 DÍAS",
      description: language === 'en' ? "Changed your mind? Contact us." : "¿Cambiaste de opinión? Contáctanos."
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: language === 'en' ? "24/7 CUSTOMER SERVICE" : "SERVICIO AL CLIENTE 24/7",
      description: language === 'en' ? "Our team is always ready — customer satisfaction is our top priority." : "Nuestro equipo está siempre listo — la satisfacción del cliente es nuestra máxima prioridad."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: language === 'en' ? "PAY SAFELY AND SECURELY" : "PAGA DE FORMA SEGURA",
      description: language === 'en' ? "Safe payments — your security and privacy come first." : "Pagos seguros — tu seguridad y privacidad son lo primero."
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: language === 'en' ? "FREE WORLDWIDE SHIPPING" : "ENVÍO GRATUITO MUNDIAL",
      description: language === 'en' ? "We ship worldwide for FREE!" : "¡Enviamos a todo el mundo GRATIS!"
    }
  ];

  const faqItems = [
    {
      question: t.orderTime,
      answer: t.orderTimeAnswer
    },
    {
      question: t.returnRules,
      answer: t.returnRulesAnswer
    },
    {
      question: t.worldwideShipping,
      answer: t.worldwideShippingAnswer
    },
    {
      question: t.inquiries,
      answer: t.inquiriesAnswer
    }
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' 
      ? 'Thank you for your message! We will contact you soon at lagrainisaad42@gmail.com' 
      : '¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto en lagrainisaad42@gmail.com'
    );
    setEmail('');
    setMessage('');
  };

  // Handle touch events for mobile swipe
  const handleTouchStart = (e) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const diff = touchStart - touchEnd;
    const minSwipeDistance = 50;
    
    if (Math.abs(diff) > minSwipeDistance) {
      if (diff > 0) {
        // Swiped left - scroll right
        if (carouselRef.current) {
          carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
      } else {
        // Swiped right - scroll left
        if (carouselRef.current) {
          carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
      }
    }
  };

  // Sync carousel scroll with scrollbar position
  const handleCarouselScroll = () => {
    if (!carouselRef.current || !scrollbarRef.current) return;
    
    const carousel = carouselRef.current;
    const scrollbar = scrollbarRef.current;
    const scrollRatio = carousel.scrollLeft / (carousel.scrollWidth - carousel.clientWidth);
    const maxScrollbarLeft = scrollbar.clientWidth - scrollbar.firstElementChild.clientWidth;
    scrollbar.firstElementChild.style.left = `${scrollRatio * maxScrollbarLeft}px`;
  };

  // Handle scrollbar drag
  const handleScrollbarMouseDown = (e) => {
    const scrollbar = scrollbarRef.current;
    const thumb = scrollbar.firstElementChild;
    const startX = e.clientX;
    const startLeft = parseInt(thumb.style.left) || 0;
    const maxLeft = scrollbar.clientWidth - thumb.clientWidth;
    
    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      let newLeft = startLeft + deltaX;
      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      
      thumb.style.left = `${newLeft}px`;
      
      // Sync carousel
      const scrollRatio = newLeft / maxLeft;
      const maxCarouselScroll = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
      carouselRef.current.scrollLeft = scrollRatio * maxCarouselScroll;
    };
    
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Prevent image dragging and context menu
  useEffect(() => {
    const preventDefault = (e) => e.preventDefault();
    
    // Add event listeners to prevent image selection and context menu
    document.addEventListener('contextmenu', preventDefault);
    document.addEventListener('dragstart', preventDefault);
    document.addEventListener('selectstart', preventDefault);
    
    // Set global styles to prevent text selection
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
    document.body.style.mozUserSelect = 'none';
    document.body.style.msUserSelect = 'none';
    
    return () => {
      document.removeEventListener('contextmenu', preventDefault);
      document.removeEventListener('dragstart', preventDefault);
      document.removeEventListener('selectstart', preventDefault);
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
      document.body.style.mozUserSelect = '';
      document.body.style.msUserSelect = '';
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans select-none">
      {/* Navigation Bar */}
      <nav className="border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div 
              className="font-serif text-2xl font-bold tracking-wider cursor-default"
              onDragStart={(e) => e.preventDefault()}
            >
              SGTworld
            </div>
            
            {/* Full-width search bar */}
            <div className="flex-1 mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder={language === 'en' ? "Search..." : "Buscar..."}
                  className="w-full px-6 py-3 rounded-full text-sm bg-gray-100 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300"
                />
              </div>
            </div>
            
            {/* Settings Menu */}
            <div className="relative">
              <button 
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="p-3 rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-110"
              >
                <Settings className="w-5 h-5" />
              </button>
              
              {showLanguageMenu && (
                <div className="absolute right-0 top-12 bg-white border border-gray-200 rounded-lg shadow-xl py-3 w-48 z-50 transition-all duration-200">
                  <div className="px-4 py-2">
                    <h4 className="font-semibold text-sm mb-2 opacity-80">{t.language}</h4>
                    <button
                      onClick={() => {
                        setLanguage('en');
                        setShowLanguageMenu(false);
                      }}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded hover:bg-gray-100 transition-colors ${
                        language === 'en' ? 'font-semibold' : ''
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => {
                        setLanguage('es');
                        setShowLanguageMenu(false);
                      }}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded hover:bg-gray-100 transition-colors ${
                        language === 'es' ? 'font-semibold' : ''
                      }`}
                    >
                      Español
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="w-full h-[80vh] relative">
          <img 
            src={heroImage} 
            alt="Hero Image - Three friends sitting"
            className="w-full h-full object-cover"
            loading="eager"
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black bg-opacity-40">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white animate-fade-in">
              {t.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mb-8 text-white animate-fade-in-delay">
              {t.heroSubtitle}
            </p>
            <a 
              href="https://sgtworld-jj.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 bg-white hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105 hover:shadow-xl inline-block"
            >
              {t.shopNow}
            </a>
          </div>
        </div>
      </div>

      {/* Guarantee Banner */}
      <div className="bg-black py-3 text-center font-semibold text-white">
        {t.guarantee}
      </div>

      {/* Viral Outfits Section - Working Synced Scrollbar with Touch Support */}
      <div className="py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-8 animate-fade-in">{t.viralOutfitsTitle}</h2>
        
        {/* Main Carousel */}
        <div 
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="flex overflow-x-hidden space-x-8 pb-4 touch-pan-x touch-pan-y"
          style={{ 
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x'
          }}
        >
          {viralOutfits.map((img, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 w-80 h-96 transform transition-transform duration-300 hover:scale-105"
              style={{
                clipPath: 'polygon(0% 0%, 100% 10%, 100% 90%, 0% 100%)',
                WebkitClipPath: 'polygon(0% 0%, 100% 10%, 100% 90%, 0% 100%)'
              }}
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            >
              <img 
                src={img} 
                alt={`Viral Outfit ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>
          ))}
        </div>
        
        {/* Single Working Scrollbar */}
        <div className="mt-6 w-full h-3 bg-gray-300 rounded relative" ref={scrollbarRef} onMouseDown={handleScrollbarMouseDown}>
          <div className="absolute top-0 h-full bg-black rounded w-20" style={{ left: '0px' }}></div>
        </div>
      </div>

      {/* Brand Message */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 animate-fade-in">{t.brandMessage1}</h2>
          <p className="text-lg md:text-xl mb-6">
            <strong>SGTworld</strong> {t.brandMessage2}
          </p>
          <p className="text-lg">
            {t.brandMessage3}
          </p>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 px-4 bg-white">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">{t.testimonialsTitle}</h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-gray-600">{t.trustpilot}</span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <p className="mb-4 italic opacity-90">"{review.text}"</p>
              <p className="font-semibold">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="bg-black text-white p-4 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="font-bold text-lg mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ - Collapsible */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6 animate-fade-in">{t.faqTitle}</h2>
          <p className="text-center text-gray-700 mb-8">{t.customerService}</p>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className="rounded-lg overflow-hidden transition-all duration-300 border border-gray-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center transition-colors duration-300 bg-gray-50 hover:bg-gray-100"
                >
                  <h3 className="font-bold text-lg">{item.question}</h3>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform duration-300 ${expandedFaq === index ? 'rotate-180' : ''}`} 
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-6 py-4 transition-all duration-500 bg-white">
                    <p className="text-gray-700">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in">{t.contactUs}</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-6">{t.contactInfo}</h3>
              <p className="mb-8 text-gray-300">{t.companyInfo}</p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-red-500" />
                  <span>lagrainisaad42@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-red-500" />
                  <span>{t.phone}</span>
                </div>
              </div>
            </div>
            
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">{t.emailLabel}</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t.messageLabel}</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder={language === 'en' ? "Your message..." : "Tu mensaje..."}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.sendEmail}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-black py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white animate-fade-in">{t.joinCrew}</h2>
        <a 
          href="https://sgtworld-jj.vercel.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-xl inline-block"
        >
          {t.shopCollection}
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">SGTworld</h3>
              <p className="text-sm opacity-80">{t.companyInfo}</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">{t.newsletter}</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder={t.enterEmail}
                  className="px-4 py-2 bg-gray-800 text-white text-sm rounded-l-lg focus:outline-none w-full"
                />
                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-r-lg text-sm font-medium transition-colors">
                  {t.subscribe}
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">{t.quickLinks}</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">{t.privacyPolicy}</a></li>
                <li><a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">{t.terms}</a></li>
                <li><a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">{t.shipping}</a></li>
                <li><a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">{t.returns}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">{t.followUs}</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/sgtworld/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm opacity-70">
            <p>&copy; {new Date().getFullYear()} SGTworld. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.2s forwards;
        }
        /* Prevent image selection and dragging */
        img {
          -webkit-user-drag: none;
          -khtml-user-drag: none;
          -moz-user-drag: none;
          -o-user-drag: none;
          user-drag: none;
          pointer-events: none;
        }
        img:hover {
          pointer-events: auto;
        }
        /* Prevent text selection */
        .select-none {
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          user-select: none;
        }
        /* Enable touch scrolling on mobile */
        .touch-pan-x {
          touch-action: pan-x;
        }
        .touch-pan-y {
          touch-action: pan-y;
        }
      `}</style>
    </div>
  );
};

export default App;
