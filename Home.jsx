import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-scroll';
import { ChevronLeft, ChevronRight, Phone, Mail, Instagram, MapPin, Clock, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

// Lazy load heavy components
const ContactForm = lazy(() => import('../components/ContactForm'));
const ProductGallery = lazy(() => import('../components/ProductGallery'));
const CustomOrderSection = lazy(() => import('../components/CustomOrderSection'));
const CatalogsSection = lazy(() => import('../components/CatalogsSection'));

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const heroImages = [
    'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/m9jgt62k_Web-1.jpeg',
    'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/yft0bub8_Web-2.jpeg',
    'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/vtj82edj_Web-3.jpeg',
    'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/y31tyozm_Web-4.jpeg',
    'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/e2spc1gy_Web-5.jpeg'
  ];

  useEffect(() => {
    setIsVisible(true);
    // Preload first image
    const img = new Image();
    img.src = heroImages[0];
    img.onload = () => setImagesLoaded(true);
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const whyChooseUs = [
    { icon: <Check className="w-6 h-6" />, title: '500+ Designs', desc: 'Extensive collection of unique patterns' },
    { icon: <Check className="w-6 h-6" />, title: 'Premium Finish', desc: 'High-quality craftsmanship guaranteed' },
    { icon: <Check className="w-6 h-6" />, title: 'Custom Orders', desc: 'Your designs, our manufacturing' },
    { icon: <Check className="w-6 h-6" />, title: 'Bulk Capacity', desc: 'Large-scale production ready' },
    { icon: <Check className="w-6 h-6" />, title: 'Specialization', desc: 'Spiritual & decorative expertise' },
    { icon: <Check className="w-6 h-6" />, title: 'Trust & Quality', desc: 'Serving builders and dealers' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/e68ypd7r_rhadeshyam%20border.jpg" 
                alt="Radheshyam Border" 
                className="h-14 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Radheshyam Border Tiles</h1>
                <p className="text-xs text-gray-600">Premium Tile Manufacturing</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link to="home" smooth duration={500} className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors font-medium">Home</Link>
              <Link to="about" smooth duration={500} className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors font-medium">About</Link>
              <Link to="products" smooth duration={500} className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors font-medium">Products</Link>
              <Link to="catalogs" smooth duration={500} className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors font-medium">Catalogs</Link>
              <Link to="custom-orders" smooth duration={500} className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors font-medium">Custom Orders</Link>
              <Link to="contact" smooth duration={500} className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors font-medium">Contact</Link>
            </nav>
            <div className="flex items-center space-x-3">
              <a href="tel:9313703143" className="hidden sm:flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">93137 03143</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          {heroImages.map((img, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img src={img} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
            </div>
          ))}
        </div>
        
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className={`relative z-10 text-center px-4 max-w-4xl transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Radheshyam Border Tiles
          </h1>
          <p className="text-2xl md:text-3xl text-white/95 mb-4 font-light">
            Beautiful Borders, Devotional Designs
          </p>
          <p className="text-lg md:text-xl text-white/90 mb-10">
            Premium Quality Decorative Border Line Tiles & God Photo Tiles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="products" smooth duration={500}>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                View Designs
              </Button>
            </Link>
            <Link to="contact" smooth duration={500}>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg">
                Contact for Bulk Orders
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Radheshyam Border Tiles</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading manufacturer of decorative border tiles and devotional designs in Morbi, Gujarat
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Under the visionary leadership of <span className="font-semibold text-gray-900">Chintan Kukarvadiya</span>, 
                  Radheshyam Border Tiles has established itself as a premier manufacturer of decorative border line tiles 
                  and spiritual God photo tiles.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Located in the heart of India's ceramic capital, Morbi, Gujarat, we combine traditional craftsmanship 
                  with modern manufacturing excellence to create tiles that transform spaces into works of art.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Manufacturing excellence with attention to detail</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Creative and innovative tile designs</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Customer satisfaction and long-term relationships</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Timely delivery for bulk orders</span>
                  </li>
                </ul>
              </div>
            </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Product Collection</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">500+ Available Designs</p>
          </div>
          <Suspense fallback={<div className="text-center py-12"><div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>}>
            <ProductGallery />
          </Suspense>
        </div>
      </section>

      {/* Catalogs Section */}
      <section id="catalogs" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <Suspense fallback={<div className="text-center py-12"><div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>}>
          <CatalogsSection />
        </Suspense>
      </section>

      {/* Application Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Real-Life Applications</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">See how our tiles transform spaces</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1696884396249-522841700c2f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwd2FsbCUyMHRpbGVzfGVufDB8fHx8MTc2OTY3NTIwNXww&ixlib=rb-4.1.0&q=85&w=600" 
                  alt="Kitchen Application"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width="600"
                  height="400"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Kitchen Walls</h3>
                <p className="text-gray-600">Beautiful border tiles add elegance to modern kitchens</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/8293686/pexels-photo-8293686.jpeg?auto=compress&w=600" 
                  alt="Door Frame"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width="600"
                  height="400"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Door Frames</h3>
                <p className="text-gray-600">Decorative borders create stunning entrance designs</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1582667407868-07060cb5e61f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwzfHxraXRjaGVuJTIwd2FsbCUyMHRpbGVzfGVufDB8fHx8MTc2OTY3NTIwNXww&ixlib=rb-4.1.0&q=85&w=600" 
                  alt="Interior Design"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width="600"
                  height="400"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Interior Design</h3>
                <p className="text-gray-600">Transform any space with our premium tile designs</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Custom Orders */}
      <section id="custom-orders" className="py-20 bg-white">
        <Suspense fallback={<div className="text-center py-12"><div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>}>
          <CustomOrderSection />
        </Suspense>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Radheshyam Border Tiles</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, idx) => (
              <Card key={idx} className="text-center p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-blue-100">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">Contact us for bulk orders and inquiries</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Phone Numbers</h3>
                    <p className="text-gray-600">+91 93137 03143</p>
                    <p className="text-gray-600">+91 90339 24246</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                    <a href="mailto:kukrvadiyachintan@gmail.com" className="text-blue-600 hover:underline">
                      kukrvadiyachintan@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Factory Location</h3>
                    <p className="text-gray-600">
                      Shivay Estate, Plot no. 6, road,<br />
                      behind Nayara Petrolpump,<br />
                      Jetpar, Pipli, Morbi, Gujarat 363641
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Business Hours</h3>
                    <p className="text-gray-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow bg-gradient-to-br from-pink-50 to-white">
                <div className="flex items-start space-x-4">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <Instagram className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Follow Us on Instagram</h3>
                    <a 
                      href="https://www.instagram.com/radheshyamborder?igsh=ZjEwNzh5ZnIwbGZt" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:underline font-medium"
                    >
                      @radheshyamborder
                    </a>
                  </div>
                </div>
              </Card>

              <a 
                href="https://wa.me/919313703143" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg">
                  <Phone className="w-5 h-5 mr-2" />
                  WhatsApp for Quick Response
                </Button>
              </a>
            </div>

            <Suspense fallback={<div className="text-center"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/e68ypd7r_rhadeshyam%20border.jpg" 
                alt="Radheshyam Border" 
                className="h-16 w-auto mb-4 bg-white p-2 rounded"
              />
              <h3 className="text-xl font-bold mb-2">Radheshyam Border Tiles</h3>
              <p className="text-gray-400">Premium Decorative Border Line Tiles & God Photo Tiles</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="home" smooth duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Home</Link></li>
                <li><Link to="about" smooth duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">About Us</Link></li>
                <li><Link to="products" smooth duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Products</Link></li>
                <li><Link to="catalogs" smooth duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Catalogs</Link></li>
                <li><Link to="custom-orders" smooth duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Custom Orders</Link></li>
                <li><Link to="contact" smooth duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>+91 93137 03143</li>
                <li>+91 90339 24246</li>
                <li>kukarvadiyachintan@gmail.com</li>
                <li>Morbi, Gujarat 363641</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">© 2024 Radheshyam Border Tiles. All rights reserved.</p>
            <p className="text-gray-500 text-sm mt-2">Designed & Manufactured with Excellence by Chintan Kukarvadiya</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
