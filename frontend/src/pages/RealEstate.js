import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { FiCheckCircle, FiSearch, FiGlobe, FiArrowRight } from "react-icons/fi";

import { MdWeb, MdHome, MdSyncAlt, MdBarChart, MdContacts, MdSecurity } from "react-icons/md";

import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import SEOComponent from "../Components/SEOComponent";
import { IoSearch } from "react-icons/io5";
import { FaGlobeAmericas } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa6";

const RealEstate = () => {
  const features = [
  {
    icon: <MdWeb className="text-4xl text-yellow-500" />,
    title: "Responsive and Mobile-Optimized Designs",
    description: "Ensuring your site looks and works perfectly across all devices with seamless user experience."
  },
  {
    icon: <MdHome className="text-4xl text-yellow-500" />,
    title: "Advanced Property Search Functionality",
    description: "Customized search options that enable users to filter properties by location, price, type, and amenities."
  },
  {
    icon: <MdSyncAlt className="text-4xl text-yellow-500" />,
    title: "Integration with MLS and IDX",
    description: "Seamless integration with Multiple Listing Service feeds to present real-time property listings."
  },
  {
    icon: <MdBarChart className="text-4xl text-yellow-500" />,
    title: "SEO-Friendly Framework",
    description: "Built with SEO best practices to help you rank higher on search engines and drive organic traffic."
  },
  {
    icon: <MdContacts className="text-4xl text-yellow-500" />,
    title: "Lead Management Tools",
    description: "Comprehensive tools to capture, track, and convert leads effectively."
  },
  {
    icon: <MdSecurity className="text-4xl text-yellow-500" />,
    title: "Secure & Scalable Platform",
    description: "Robust, future-ready architecture ensuring data security and smooth scalability as your business grows."
  }
];


  const services = [
    {
      title: "Improved Customer Experience",
      description: "Offer a seamless and engaging customer experience that keeps visitors on your website longer.",
      icon: <MdWeb className="text-3xl text-blue-600" />
    },
    {
      title: "Lead Building and Conversion",
      description: "Use effective tools and features to attract and convert more leads.",
      icon: <MdHome className="text-3xl text-blue-600" />
    },
    {
      title: "Increased Visibility",
      description: "With an SEO-optimized website, achieve higher visibility in search engine results.",
      icon: <MdBarChart className="text-3xl text-blue-600" />
    },
    {
      title: "Data Safety and Compliance",
      description: "Our sites comply with the latest security standards to protect sensitive customer data.",
      icon: <MdSyncAlt className="text-3xl text-blue-600" />
    }
  ];

  const developmentSolutions = [
    {
      title: "Custom Real Estate Website Development",
      description: "A strong online presence starts with a well-designed website tailored to show your unique branding.",
      features: [
        "Visual appeal and branding that reflects your identity",
        "Easy-to-navigate interfaces that enhance user experience",
        "Interactive property maps for better engagement"
      ],
      image: "https://i.ibb.co/qMZd7S4v/image-2.png"
    },
    {
      title: "Real Estate CRM Integration",
      description: "Client Relationship Management is crucial for any real estate business to manage leads effectively.",
      features: [
        "Central lead management from multiple sources",
        "Automated marketing campaigns to nurture leads",
        "Streamlined communication with potential clients"
      ],
      image: "https://i.ibb.co/qMZd7S4v/image-2.png"
    },
    {
      title: "Property Management System",
      description: "Enhance property management processes with our integrated PMS solutions.",
      features: [
        "Comprehensive property listings management",
        "Tenant and owner portals for better communication",
        "Maintenance request processing system"
      ],
      image: "https://i.ibb.co/qMZd7S4v/image-2.png"
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className=" bg-gray-50">
      <SEOComponent
        title="Best Real Estate Website Development Company - Build Your Online Presence"
        description="Maxify Solutions specializes in real estate website development, offering custom, user-friendly, and SEO-optimized solutions to showcase properties and attract buyers."
        keywords="real estate website development, property website design, real estate CRM integration"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-800 to-blue-600 text-white pt-24 py-10">
        <div className="w-[90%] mx-auto px-4 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              <span className="text-yellow-400">Real Estate Website</span><br />
              Development Solutions
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              by Maxify Solution
            </p>
            <div className="flex flex-col lg:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                to="/contact" 
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300"
              >
                Get Started
              </Link>
              <a 
                href="tel:+918084290803" 
                className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 text-center"
              >
                Call Now
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center relative">
            <img
              src="https://i.ibb.co/XZmdvmKr/real-estate.png"
              alt="Real estate website development"
              className="rounded-lg shadow-xl w-[70%]"
            />
          </div>
        </div>
      </section>


       

     



      <div className="bg-realestate py-12 ">
        <div className="flex flex-col lg:flex-row md:space-x-4 w-[100%] mx-auto md:w-[90%] lg:w-[90%]">
          {/* Right Side - Visible in Mobile View */}
          <div className="w-full lg:w-1/2 py-4 md:p-8 sm:px-3 space-y-4">
            <h3 className="sm:text-2xl md:text-4xl font-bold mt-4 mb-2 sm:text-center md:text-left ">
              <span className="text-gray-700">
                Why Select Maxify Solution for Real Estate Website Development?
              </span>
            </h3>
            <div className="md:flex justify-between bg-white rounded-xl p-3 sm:hidden lg:w-[800px] z-[5] relative">
              <div className="text-gray-400 font-[500] flex items-center text-xl gap-4">
                <span>
                  <IoSearch className="text-3xl text-gray-400" />
                </span>
                <span>Real Estate Website </span>
              </div>
              <div className="text-gray-400 font-[500] flex items-center text-xl gap-5">
                <span>
                  <FaGlobeAmericas className="text-2xl text-gray-400" />
                </span>
                <span>Location </span>
                <span>
                  <FaAngleDown className="text-xl text-gray-400" />
                </span>
                <button className="bg-[#f8b948] px-6 py-2 text-white rounded-lg ">
                  Find
                </button>
              </div>
            </div>
            <p className="sm:text-sm md:text-base text-justify  text-gray-600 mb-6">
              Particularly in the realty market, our approach is
              customer-centric, focusing on delivering customized options that
              satisfy the distinctive demands of each client. We recognize the
              complexities of the property market and produce internet sites
              that are more than simply electronic business cards; they are
              thorough tools for list building, client engagement, and
              organization development.
            </p>
          </div>
          {/* Left Side */}
          <div className="flex w-full lg:w-1/2 justify-start items-center p-2 relative">
            <div className="bg-white p-6 flex items-center absolute right-[20%] top-4 gap-2 rounded-lg">
              <div className="h-10 w-10 bg-[#f8b948] text-white rounded-xl flex justify-center items-center text-2xl">
                <MdWeb />
              </div>
              <div>
                <h3 className="text-xl font-[500] text-gray-600">
                  Opportunity Inc.
                </h3>
                <p className="text-gray-400 text-sm">Sofware Developer</p>
              </div>
            </div>
            <img
              src="https://i.ibb.co/tpN2YrcT/image.png"
              alt="Left Side"
              className=" object-cover mt-[100px] h-auto rounded-xl mx-auto overflow-hidden"
            />
            <img
              src="https://i.ibb.co/n8tjfvmq/image-1.png"
              alt="Left Side"
              className=" object-cover mb-[100px] h-auto rounded-xl mx-auto overflow-hidden"
            />
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-gray-50">
        <div className="w-[90%] mx-auto px-4">
          <div className="text-center mb-5">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose Maxify for Real Estate Website Development?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative group p-8 rounded-xl border border-gray-200  hover:shadow-xl overflow-hidden transition duration-300"
              >
                <div className="flex justify-center mb-4 relative z-10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-center mb-4 text-gray-800 relative z-10 group-hover:text-white transition">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center relative z-10 group-hover:text-white transition">
                  {feature.description}
                </p>
                <div className="absolute inset-0 bg-[#2333def1] transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Solutions Slider */}
      <section className="py-5 bg-gradient-to-b from-white to-gray-50">
        <div className="w-full mx-auto px-4">
          <div className="text-center ">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Comprehensive Real Estate Development Solutions
            </h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>

          

          <Swiper
  slidesPerView={1}
  spaceBetween={30}
  loop={true}
  autoplay={{
    delay: 5000,
    disableOnInteraction: false,
  }}
 
  modules={[Autoplay]}
  className="mySwiper"
  breakpoints={{
    768: { slidesPerView: 1 },
    1024: { slidesPerView: 1 }
  }}
>

            {developmentSolutions.map((solution, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col lg:flex-row items-center bg-white rounded-2xl   duration-300 p-8 ">
                  <div className="lg:w-1/2 mb-8 lg:mb-0 flex justify-center">
                    <div className="relative">
                      <img
                        src={solution.image}
                        alt={solution.title}
                        className="rounded-xl  max-h-80 object-cover border-4 border-yellow-100"
                      />
                      <span className="absolute -top-3 -right-3 bg-yellow-500 text-white text-sm px-3 py-1 rounded-full shadow">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="lg:w-1/2 lg:pl-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-yellow-600 mb-4 relative inline-block">
                      {solution.title}
                      <span className="absolute bottom-0 left-0 w-16 h-1 bg-yellow-400 rounded-full"></span>
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {solution.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {solution.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <FiCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium  hover:shadow-lg transition duration-300"
                    >
                      Learn More <FiArrowRight className="ml-2" />
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Technology Section */}
      <section className=" bg-gray-50">
        <div className="w-[90%] mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Advanced Technologies We Use
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                At Maxify Solution, we leverage cutting-edge technologies to deliver exceptional real estate websites.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiCheckCircle className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">AI and Machine Learning</h3>
                    <p className="text-gray-600">
                      Implement AI-driven chatbots for instant customer support and personalized experiences.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiCheckCircle className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Blockchain Technology</h3>
                    <p className="text-gray-600">
                      Ensure secure and transparent property transactions using blockchain.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiCheckCircle className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Cloud Solutions</h3>
                    <p className="text-gray-600">
                      Scalable cloud-based solutions for property data management and easy access.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://i.ibb.co/rRy3rjpP/Group-164554.png"
                alt="Real estate technology"
                className="rounded-xl  w-full"
              />
            </div>
          </div>
        </div>
      </section>


      

      {/* Benefits Section */}
      <section className="py-5 bg-white">
        <div className="w-[90%] mx-auto px-4">
          <div className="text-center mb-5">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Benefits of Partnering With Us
            </h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="relative group p-6 rounded-xl border border-gray-200  hover:shadow-xl overflow-hidden transition duration-300"
              >
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4 relative z-10 transition group-hover:bg-white group-hover:text-blue-600">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 relative z-10 group-hover:text-white transition">
                  {service.title}
                </h3>
                <p className="text-gray-600 relative z-10 group-hover:text-white transition">
                  {service.description}
                </p>
                <div className="absolute inset-0 bg-[#2333def1] transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* Partner Section */}
<section className="py-5 bg-blue-50 text-black relative overflow-hidden">
  <div className="w-[90%] mx-auto px-4 relative z-10">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Maxify Solution: Your Trusted Partner
      </h2>
      <p className="text-xl mb-8 opacity-90">
        We're dedicated to providing innovative real estate website solutions
        that empower professionals to succeed in the digital age.
      </p>
      <div className="flex flex-col lg:flex-row justify-center gap-4">
        <Link
          to="/contact"
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-full font-semibold text-lg transition-all duration-300"
        >
          Get Started
        </Link>
        <a
          href="tel:+918084290803"
          className="border-2 border-white hover:bg-white hover:text-blue-600 px-4 py-2 rounded-full font-semibold text-lg transition-all duration-300"
        >
          Call Now: +91 8084290803
        </a>
      </div>
    </div>
  </div>

  {/* Decorative Background */}
  <div className="absolute top-0 left-0 w-40 h-40 bg-yellow-300 opacity-10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-52 h-52 bg-white opacity-10 rounded-full blur-3xl"></div>
</section>

{/* Newsletter Section */}
<section className="py-16 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
  <div className="w-[90%] mx-auto px-6 relative z-10">
    <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
      
      {/* Left Content */}
      <div className="lg:w-2/3 w-full text-center lg:text-left">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-6 leading-tight">
          Let’s Build Your Digital Future
        </h2>
        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto lg:mx-0">
          All set to transform your property service with a powerful and interesting website? Contact Maxify Remedy today to find out more regarding our real estate website development services and just how we can help you achieve your digital objectives in the competitive real estate market.
        </p>

        {/* Form */}
        <form className="flex flex-col sm:flex-row items-center sm:items-stretch gap-3 bg-white/90 backdrop-blur-lg rounded-full shadow-xl p-2 w-full max-w-xl mx-auto lg:mx-0">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-5 py-3 rounded-full text-gray-700 focus:outline-none text-base w-full"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Right Image */}
      <div className="lg:w-1/4 sm:w-full flex justify-center relative">
        <img
          src="https://i.ibb.co/DmwY7ZQ/image-6.png"
          alt="Contact us"
          className="rounded-2xl  transform transition duration-500"
        />
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-400 opacity-20 rounded-full blur-2xl animate-pulse hidden sm:block"></div>
      </div>
    </div>
  </div>

  {/* Decorative Background */}
  <div className="absolute top-0 left-0 w-40 h-40 bg-blue-300 opacity-10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-52 h-52 bg-white opacity-10 rounded-full blur-3xl"></div>
</section>




    </div>
  );
};

export default RealEstate;