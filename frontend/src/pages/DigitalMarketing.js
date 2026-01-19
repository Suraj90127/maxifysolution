import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "react-icons/hi";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import SEOComponent from "../Components/SEOComponent";

const DigitalMarketing = () => {
  const slides = [
    "https://i.ibb.co/6c6G4QkX/3.png",
    "https://i.ibb.co/gMdhQKnN/image.png",
    "https://i.ibb.co/bjW2CN8W/Property-1-Frame-179.png",
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          dots: false
        }
      }
    ]
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mt-[70px] font-sans">
      <SEOComponent
        title="Branding Digital Marketing Agency in Noida, Maxify Solutions"
        description="Maxify Solutions, Top leading digital marketing and branding agency in Noida, specializes in SEO, SMO, and creative branding strategies. Boost your brand's online presence with our expert solutions!"
        keywords="Home, Digital Marketing, Noida, Delhi NCR, Maxify Web Solutions"
      />

      {/* Hero Section */}
      <section className="py-6 md:py-10 bg-gradient-to-r from-blue-50 to-white">
        <div className="lg:w-[95%]  mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12">
  {/* Text Content */}
  <div className="lg:w-1/2 flex flex-col justify-center text-center lg:text-left  ">
    <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-gray-900 mb-6">
      Grow Your Business with the Best{" "}
      <span className="text-blue-600">Digital Marketing Company</span> in Noida
    </h1>
    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
      In today's digital world, a strong online presence is essential for business growth. 
      As Noida's premier digital marketing agency, we craft strategies that deliver real results.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
      <Link to="/contact" className="inline-block">
        <button className="px-8 py-3 border-2  whitespace-nowrap bg-blue-600 border-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
          Get Started Now
        </button>
      </Link>
      <Link to="/services" className="inline-block">
        <button className="px-5 py-3 border-2 whitespace-nowrap border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors">
          Our Services
        </button>
      </Link>
    </div>
  </div>

  {/* Hero Image */}
  <div className="lg:w-1/2 flex">
    <img
      src="https://i.ibb.co/rfX8cwrj/Image.png"
      alt="Digital marketing services in Noida"
      className="w-full h-full object-cover rounded-xl shadow-lg"
    />
  </div>
</div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-8 bg-white">
  <div className="w-[95%] mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
      
      {/* Text Content */}
      <div>
        <span className="text-xs sm:text-sm uppercase tracking-wider text-blue-600 font-semibold mb-3 inline-block">
          Why Choose Us
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 leading-snug">
          Your Trusted <span className="text-blue-600">Digital Marketing Partner</span>
        </h2>
        
        <div className="space-y-5">
          {/* Feature 1 */}
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-1 mr-3 text-blue-600">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">Proven Expertise</h3>
              <p className="text-sm sm:text-base text-gray-600">
                With years of experience in digital marketing, we craft strategies that deliver measurable results.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-1 mr-3 text-blue-600">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">Customized Solutions</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Every business is unique. Our team provides tailored digital marketing strategies that align with your goals.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-1 mr-3 text-blue-600">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">Transparent Reporting</h3>
              <p className="text-sm sm:text-base text-gray-600">
                We provide detailed analytics and regular reports so you can track your campaign performance and ROI.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Link to="/about" className="inline-block mt-6 sm:mt-8">
          <button className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-colors text-sm sm:text-base">
            Learn More About Us
          </button>
        </Link>
      </div>

      {/* Image Slider */}
      <div className="relative rounded-xl overflow-hidden shadow-xl">
        <Slider {...sliderSettings}>
          {slides.map((slide, index) => (
            <div key={index} className="focus:outline-none">
              <img
                src={slide}
                alt={`Digital marketing showcase ${index + 1}`}
                className="w-full h-52 sm:h-64 md:h-[400px] object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  </div>
</section>


      {/* Services Section */}
      <section className="py-5 bg-gray-50">
        <div className="lg:w-[95%]  mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-5">
            <span className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2 inline-block">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Digital Marketing Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer a full spectrum of digital marketing services to help your business grow online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* SEO Service */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:-translate-y-2 duration-300 h-full flex flex-col">
              <img
                src="https://i.ibb.co/XrvdT4Tg/4.png"
                alt="SEO services in Noida"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">SEO Services</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Improve your search rankings and organic traffic with our comprehensive SEO strategies.
                </p>
                <Link to="/seo-company-in-noida" className="mt-auto">
                  <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Learn More
                  </button>
                </Link>
              </div>
            </div>

            {/* PPC Service */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:-translate-y-2 duration-300 h-full flex flex-col">
              <img
                src="https://i.ibb.co/39GpnYd6/5.png"
                alt="PPC advertising services"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">PPC Advertising</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Get immediate results with our targeted pay-per-click advertising campaigns.
                </p>
                <Link to="/ppc-services" className="mt-auto">
                  <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                    Learn More
                  </button>
                </Link>
              </div>
            </div>

            {/* SMM Service */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:-translate-y-2 duration-300 h-full flex flex-col">
              <img
                src="https://i.ibb.co/3y2p2Rcx/socialmedia-MARKETING.jpg"
                alt="Social media marketing services"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Social Media Marketing</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Build brand awareness and engage your audience with our strategic SMM campaigns.
                </p>
                <Link to="/social-media-agency-in-noida" className="mt-auto">
                  <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Learn More
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 bg-blue-600 text-white">
        <div className="lg:w-[95%]  mx-auto px-4 md:px-6 lg:px-8 max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Partner with Noida's leading digital marketing agency and start seeing real results.
          </p>
          <div className="flex flex-col lg:flex-row gap-4 justify-center w-full sm:w-auto">
  <Link to="/contact" className="w-full sm:w-auto">
    <button className="w-full sm:w-auto px-8 py-2 bg-white text-blue-600 rounded-full hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl font-semibold">
      Get Free Consultation
    </button>
  </Link>
  <a href="tel:+918084290803" className="w-full sm:w-auto">
    <button className="w-full sm:w-auto px-8 py-2 border-2 border-white text-white rounded-full hover:bg-blue-700 transition-colors font-semibold">
      Call Us Now
    </button>
  </a>
</div>

        </div>
      </section>

      {/* About Section */}
      <section className="py-5 ">
        <div className="lg:w-[95%]  mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Image */}
            <div className="lg:w-1/2">
              <img
                src="https://i.ibb.co/605NqJ92/digitalmarketing.jpg"
                alt="Digital marketing agency in Noida"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </div>

            {/* Text Content */}
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why <span className="text-blue-600">MaxifySolutions</span> Stands Out
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                As Noida's premier digital marketing company, we combine creativity with data-driven strategies to deliver exceptional results. Our team of certified professionals stays ahead of industry trends to keep your business competitive.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-4 text-blue-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">100+ satisfied clients across industries</p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-4 text-blue-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Google and Meta certified professionals</p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-4 text-blue-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Transparent pricing with no hidden costs</p>
                </div>
              </div>
              <Link to="/contact">
                <button className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                  Get Started Today
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalMarketing;