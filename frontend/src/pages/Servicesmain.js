import React, { useEffect, useState } from "react";
import { FaCirclePlay } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { MdMonitor, MdEdit, MdChatBubble } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import v1 from "../Assets/VID-20241025-WA0042.mp4";

const Servicesmain = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [showContentA, setShowContentA] = useState(true);

  // Toggle content for the 3D Modeling section
  useEffect(() => {
    const interval = setInterval(() => {
      setShowContentA((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleWatchDemoClick = () => {
    setShowVideo(true);
  };

  const progressData = [
    { percentage: "88", title: "Completed Project" },
    { percentage: "98", title: "Financial Skill" },
    { percentage: "98", title: "Reliable & Hardworking" },
  ];

  const servicesData = [
    {
      title: "Digital Marketing",
      tag: "#growonline",
      description: "Our full suite of digital marketing services ensures a strong online presence for your business, from SEO to social media.",
      subServices: [
        {
          heading: "SEO Services",
          items: [
            { icon: <MdMonitor />, title: "On-Page SEO", desc: "Keyword Optimization, Meta Tags, and Content Enhancement." },
            { icon: <FaInstagram />, title: "Off-Page SEO", desc: "Quality Backlinks, Social Bookmarking, and Guest Posting." },
            { icon: <MdEdit />, title: "Technical SEO", desc: "Website Speed Optimization, Mobile-Friendliness, and Schema Markup." },
          ]
        },
        {
          heading: "SMO Services",
          items: [
            { icon: <MdMonitor />, title: "Profile Optimization", desc: "Optimizing your social media profiles for better visibility." },
            { icon: <FaInstagram />, title: "Content Strategy", desc: "Creating and scheduling engaging content for your audience." },
            { icon: <MdEdit />, title: "Social Media Campaigns", desc: "Strategic campaigns for product launches and promotions." },
          ]
        },
        {
          heading: "PPC Management",
          items: [
            { icon: <MdMonitor />, title: "Google Ads", desc: "Keyword research, ad creation, and bid management for Google Ads." },
            { icon: <FaInstagram />, title: "Social Media Ads", desc: "Creating campaigns on Facebook, Instagram, and LinkedIn." },
            { icon: <MdEdit />, title: "Remarketing", desc: "Targeting previous visitors to bring them back to your website." },
          ]
        },
      ]
    },
    {
      title: "Website Development",
      tag: "#webcreation",
      description: "We build responsive, user-friendly, and SEO-optimized websites that perfectly align with your business goals.",
      listItems: [
        { mainTitle: "Custom Website Development", subItems: ["Front-end Development", "Back-end Development", "E-commerce Solutions"] },
        { mainTitle: "Website Maintenance and Support", subItems: ["Regular Updates", "Content Updates", "24/7 Support"] }
      ],
      image: "https://i.ibb.co/4gTJDfbT/image.png"
    },
    {
      title: "HRMS Software",
      tag: "#hrsolutions",
      description: "Our tailor-made HRMS web solution is perfect for businesses that want to streamline their HR operations.",
      listItems: [
        { mainTitle: "HRMS Pricing Plans", subItems: ["Basic Plan (for small businesses)", "Standard Plan (for medium businesses)", "Enterprise Plan (for large organizations)"] },
        { mainTitle: "Key Features", subItems: ["Employee Management", "Automated Tracking", "Payroll Processing", "Performance Management"] }
      ],
      image: "https://i.ibb.co/7x1tdRHp/Group-1171275267.png"
    },
    {
      title: "Graphic Design",
      tag: "#creative",
      description: "Our creative design solutions ensure your brand story is told effectively across all platforms and media.",
      listItems: [
        { mainTitle: "Branding and Identity", subItems: ["Logo Design", "Brand Guidelines", "Marketing Collateral"] },
        { mainTitle: "Web and Social Media Graphics", subItems: ["Website Banners", "Social Media Posts", "Infographics"] }
      ],
      image: "https://i.ibb.co/j9K7pwNQ/Group-1171275259.png"
    }
  ];

  return (
    <div className="overflow-hidden  bg-gray-100">
      {/* Hero Section */}
      <div className="bg-white px-4 sm:py-10 mt-12">
  <div className="mx-auto lg:px-10 sm:px-0 flex flex-col lg:flex-row items-center justify-between gap-16">
    {/* Left Side Content */}
    <div className="lg:w-1/2 space-y-2 text-center lg:text-left">
      <span className="inline-block text-sm md:text-base text-green-700 bg-green-100 px-4 py-2 rounded-full font-medium shadow-sm">
        #growtogether
      </span>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
        <span className="text-blue-600">Maxify Solution:</span> Digital Business Growth Specialists
      </h1>
      <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
        A top-notch digital agency offering comprehensive services in Digital Marketing, Website Development, HRMS Solutions, Graphic Design, and 3D Modeling.
      </p>
      <div className="flex flex-col lg:flex-row gap-4 mt-8 items-center justify-center lg:justify-start">
        <Link to="/contact">
          <button className="px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105">
            Get Started
          </button>
        </Link>
        {!showVideo && (
          <button
            onClick={handleWatchDemoClick}
            className="px-6 py-3 text-lg font-medium text-gray-800 flex items-center justify-center gap-2 hover:text-blue-600 transition-colors duration-300 transform hover:scale-105"
          >
            <FaCirclePlay className="text-xl text-red-500" />
            Watch Demo
          </button>
        )}
      </div>
    </div>

    {/* Right Side Image/Video */}
    <div className="lg:w-1/2 flex justify-center items-center lg:p-4 sm:p-0 ">
      <div className="relative w-full max-w-xl overflow-hidden">
        {!showVideo ? (
          <img
            src="https://i.ibb.co/G3ss2svD/services-first.png"
            alt="Best customer support at Maxify Solutions"
            className="w-full h-full object-contain rounded-xl "
          />
        ) : (
          <video autoPlay loop muted className="w-full h-auto object-contain rounded-xl shadow-md">
            <source src={v1} type="video/mp4" />
          </video>
        )}
      </div>
    </div>
  </div>
</div>


      

      {/* Services Section */}
      <div className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto lg:px-10  sm:px-0 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Comprehensive Services</h2>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a full spectrum of digital services to grow your business and build a strong online presence.
          </p>
        </div>
        <div className="mx-auto lg:px-10  sm:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {/* Digital Marketing Card */}
          <div className="bg-white rounded-3xl p-8   transition-shadow duration-300">
            <span className="inline-block text-sm text-green-700 bg-green-100 px-4 py-2 rounded-full font-medium mb-6">
              #growonline
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Digital Marketing</h3>
            <p className="text-lg text-gray-600 mb-8">
              Our full suite of digital marketing services ensures a strong online presence for your business, from SEO to social media.
            </p>
            <div className="space-y-6">
              {servicesData[0].subServices.map((service, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h4 className="font-bold text-gray-900 text-xl mb-3">{service.heading}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.items.map((item, subIdx) => (
                      <div key={subIdx} className="flex items-start gap-3">
                        <div className="text-blue-600 text-xl mt-1">{item.icon}</div>
                        <div>
                          <h5 className="font-semibold text-gray-800">{item.title}</h5>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Website Development Card */}
          <div className="bg-white rounded-3xl p-8   transition-shadow duration-300">
            <span className="inline-block text-sm text-pink-700 bg-pink-100 px-4 py-2 rounded-full font-medium mb-6">
              #webcreation
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Website Development</h3>
            <p className="text-lg text-gray-600 mb-8">
              We build responsive, user-friendly, and SEO-optimized websites that perfectly align with your business goals.
            </p>
            <div className="mb-8">
              <img src={servicesData[1].image} alt="Website development" className="w-full h-auto rounded-2xl " />
            </div>
            <div className="space-y-6">
              {servicesData[1].listItems.map((list, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h4 className="font-bold text-gray-900 text-xl mb-3">{list.mainTitle}</h4>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    {list.subItems.map((item, subIdx) => (
                      <li key={subIdx}><span className="font-medium text-gray-800">{item}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      

      {/* HRMS & Graphic Design Section */}
      <div className="bg-gray-50 py-5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto lg:px-10  sm:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {/* HRMS Software Card */}
          <div className="bg-white rounded-3xl p-8   transition-shadow duration-300">
            <span className="inline-block text-sm text-indigo-700 bg-indigo-100 px-4 py-2 rounded-full font-medium mb-6">
              #hrsolutions
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">HRMS Software</h3>
            <p className="text-lg text-gray-600 mb-8">
              Our tailor-made HRMS web solution is perfect for businesses that want to streamline their HR operations.
            </p>
            <div className="mb-8">
              <img src={servicesData[2].image} alt="HRMS software" className="w-full h-auto rounded-2xl " />
            </div>
            <div className="space-y-6">
              {servicesData[2].listItems.map((list, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h4 className="font-bold text-gray-900 text-xl mb-3">{list.mainTitle}</h4>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    {list.subItems.map((item, subIdx) => (
                      <li key={subIdx}><span className="font-medium text-gray-800">{item}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          
          {/* Graphic Design Card */}
          <div className="bg-white rounded-3xl p-8   transition-shadow duration-300">
            <span className="inline-block text-orange-700 bg-orange-100 px-4 py-2 rounded-full font-medium mb-6">
              #creative
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Graphic Design</h3>
            <p className="text-lg text-gray-600 mb-8">
              Our creative design solutions ensure your brand story is told effectively across all platforms and media.
            </p>
            <div className="mb-8">
              <img src={servicesData[3].image} alt="Graphic design" className="w-full h-auto rounded-2xl " />
            </div>
            <div className="space-y-6">
              {servicesData[3].listItems.map((list, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h4 className="font-bold text-gray-900 text-xl mb-3">{list.mainTitle}</h4>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    {list.subItems.map((item, subIdx) => (
                      <li key={subIdx}><span className="font-medium text-gray-800">{item}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      

      {/* 3D Modeling Section */}
      <div className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto lg:px-10  sm:px-0 flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/2 bg-white p-8 rounded-3xl ">
            <div className="mb-8 flex justify-center">
              <img
                src="https://i.ibb.co/5hGtrx5r/Figure.png"
                alt="custom app development"
                className="w-full max-w-xs"
              />
            </div>
            <div className="space-y-6">
              {progressData.map((item, index) => (
                <div key={index} className="w-full">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.title}</span>
                    <span className="text-sm font-semibold text-gray-900">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-gray-100 p-6 rounded-2xl shadow-inner">
              <p className="text-gray-600 font-semibold mb-3">
                {showContentA ? "A. 3D Product Modeling" : "B. Architectural 3D Modeling"}
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {showContentA ? (
                  <>
                    <li><span className="font-semibold text-gray-900">Product Visualization:</span> High-quality 3D renders for marketing and sales.</li>
                    <li><span className="font-semibold text-gray-900">Prototype Development:</span> Visualizing new products before they go into production.</li>
                    <li><span className="font-semibold text-gray-900">AR/VR Models:</span> Immersive experiences for users.</li>
                  </>
                ) : (
                  <>
                    <li><span className="font-semibold text-gray-900">Interior and Exterior Design:</span> Realistic renderings for homes and commercial spaces.</li>
                    <li><span className="font-semibold text-gray-900">Walkthrough Animations:</span> Virtual tours for real estate marketing.</li>
                    <li><span className="font-semibold text-gray-900">3D Floor Plans:</span> Detailed layouts for better visualization.</li>
                  </>
                )}
              </ul>
            </div>
          </div>
          <div className="lg:w-1/2 flex flex-col gap-8">
            <div className="bg-white p-8 rounded-3xl ">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                3D Modeling <span className="text-blue-600">and Design</span>
              </h2>
              <p className="text-lg text-gray-600 mt-4">
                Our online 3D modeling services offer top-end designs for various industries, bringing your concepts to life.
              </p>
            </div>
            <div className="flex-grow rounded-3xl overflow-hidden ">
              <img
                src="https://i.ibb.co/zVLw4p1y/Figure-educator-img12-500px-jpg.png"
                alt="3d animation company"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      

      {/* Why Choose Us Section */}
      <div className="bg-gray-50 py-5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto lg:px-10  sm:px-0 bg-white rounded-3xl overflow-hidden ">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-8 flex items-center justify-center bg-blue-50">
              <img
                src="https://i.ibb.co/35tb5wZS/image-2.png"
                alt="3d animation company in noida"
                className="w-full max-w-md rounded-2xl "
              />
            </div>
            <div className="lg:w-1/2 p-8 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Why <span className="text-blue-600">Choose Us?</span>
              </h2>
              <div className="space-y-4 text-lg">
                <p className="text-gray-700"><span className="font-bold text-gray-900">1. Expertise Across Domains:</span> We offer a diverse portfolio of services, with experts in every field.</p>
                <p className="text-gray-700"><span className="font-bold text-gray-900">2. Client-Centric Approach:</span> All our solutions are customized to your unique business needs.</p>
                <p className="text-gray-700"><span className="font-bold text-gray-900">3. Affordable Pricing:</span> Our competitive pricing across all services doesn't compromise on quality.</p>
                <p className="text-gray-700"><span className="font-bold text-gray-900">4. Demonstrated Performance:</span> An impressive track record of completed projects and happy customers.</p>
                <p className="text-gray-700">Let Maxify Solution help you achieve your digital goals. <span className="font-bold text-blue-600">Contact us today!</span></p>
              </div>
              <Link to="/contact">
                <button className="px-8 py-3 text-lg font-semibold bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-300  transform hover:scale-105">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicesmain;