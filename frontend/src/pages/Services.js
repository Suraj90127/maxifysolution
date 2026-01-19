
import React, { useEffect, useState } from "react";
import "./main.css";
import { BiPhoneCall } from "react-icons/bi";
import { FaArrowRight } from "react-icons/fa";
import PricingCard from "../Components/PricingCard";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const Services = () => {

   const plans = [
    {
      title: "STARTUP BUSINESS",
      price: "₹14999 / $199",
      highlight: false,
      color: "text-blue-600",
      button: "Get Started",
      features: [
        "Up-to 5 Pages",
        "Logo",
        "Slider",
        "Dynamic Website",
        "Domain – 1st Year Free (.com or .in )",
        "Hosting Free For 1st Year",
        "1 Email – 500 MB Quota",
        "Free SSL",
        "Gallery Section",
        "Mobile Responsive",
      ],
    },
    {
      title: "SMALL BUSINESS",
      price: "₹24999 / $319",
      highlight: true,
      color: "text-yellow-400",
      button: "Choose Plan",
      features: [
        "10 Pages",
        "Logo",
        "Slider",
        "Dynamic Website",
        "Domain – 1st Year Free (.com or .in )",
        "Hosting Free For 1st Year",
        "2 Emails – 500 MB Quota",
        "Free SSL",
        "Gallery Section",
        "Mobile Responsive",
      ],
    },
    {
      title: "E-COMMERCE",
      price: "₹34999 / $449",
      highlight: false,
      color: "text-blue-600",
      button: "Start Selling",
      features: [
        "Up to 50 Products",
        "Logo",
        "3 Contact Forms",
        "WhatsApp Chat Integration",
        "Payment Gateway",
        "Social Media Integration",
        "Revisions – 2",
        "Mobile Responsive",
      ],
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const serviceData = [
    {
      imageSrc: "https://i.ibb.co/kg9qj7Z9/7.webp",
      title: "Custom Website Design And Development",
      alt: "Website Design & Development Services",
      description:
        "Our custom website design and development services set us apart as the best website development company in Noida. We do not believe in universally applicable solutions. Instead, we take the time to understand your company's goals, target audience, and brand identity while designing a website that represents your concept.",
      hoverText: "Learn More",
      key1: "Tailored Designs: We create unique, visually appealing designs that resonate with your brand.",
      key2: "Responsive Development: Our websites are fully responsive, ensuring a seamless user experience across all devices.",
      key3: "User-Centric Approach: We focus on creating websites that are not only attractive but also easy to navigate, keeping your audience engaged.",
    },
    {
      imageSrc: "https://i.ibb.co/twqJdGbq/8.webp",
      title: "E-Commerce Website Development",
      alt: "best website designing company in delhi",
      description:
        "In the modern age of online purchasing, a reputable e-commerce platform is necessary. As the best web development company in Noida, we offer top-notch e-commerce website development services that help you sell your products online with ease.",
      hoverText: "Discover More",
    key1: "We integrate secure payment gateways, ensuring customer transactions remain safe, reliable, and fully protected online.",  
key2: "Our custom shopping cart solutions deliver smooth checkout experiences, boosting user satisfaction and conversion rates."  ,
key3: "We design smart inventory systems to efficiently manage stock, prevent shortages, and avoid costly overstock issues."  

 
    },
    {
      imageSrc: "https://i.ibb.co/1fx5pdYv/9.webp",
      title: "CMS Development",
      alt: "cms website development cost",
      description:
        "Content Management Systems (CMS) make it easy for you to update your website content without needing technical expertise. At Maxify Solutions, the leading website development company in Noida, we specialize in CMS development that empowers you to manage your site effectively.",
      hoverText: "Explore Features",
      key1: "User-Friendly Interface: Our CMS platforms are designed with simplicity in mind, allowing you to make updates with ease.",
      key2: "Custom Modules: We develop custom modules tailored to your specific business needs.",
      key3: "SEO-Friendly: Our CMS solutions are optimized for search engines, helping you rank higher in search results.",
    },
    {
      imageSrc: "https://i.ibb.co/hFcGGnh2/10.webp",
      title: "Website Maintenance And Support",
      alt: "website maintenance services",
      description:
        "A website is never truly finished; it requires regular updates and maintenance to stay relevant and functional. As the best web development company in Noida, we offer ongoing maintenance and support services to keep your website running smoothly.",
      hoverText: "Check Details",
      key1: "Regular Updates: We ensure your website is always up-to-date with the latest features and security patches.",
      key2: "24/7 Support: Our team is available around the clock to address any issues or concerns you may have.",
      key3: "Performance Optimization: We continuously monitor your website's performance and make necessary adjustments to improve speed and reliability.",
    },
  ];

  const services1 = [
    {
      id: 1,
      title: "responsive website design",
      description:
        "Our success as the best website development company in Noida is backed by a strong portfolio of satisfied clients across various industries. We take pride in delivering websites that exceed our clients' expectations.",
      image: "https://i.ibb.co/TMRRD9q9/2.webp",
    },
    {
      id: 2,
      title: "website design services",
      description:
        "At Maxify Solutions, we believe that your success is our success. We focus on understanding your needs and goals to deliver a website that is more than just a website; it is an invaluable resource for your company.",
      image: "https://i.ibb.co/69Rdypw/3.webp",
    },
    {
      id: 3,
      title: "website design services in delhi",
      description:
        "We stay ahead of the curve by using the latest technologies and tools in web development. Our commitment to innovation ensures that your website is future-proof and ready to adapt to new trends and changes.",
      image: "https://i.ibb.co/bpxFjz0/6.webp",
    },
  ];

  const [showMore, setShowMore] = useState(null);

  const handleClick = (i) => {
    if (showMore === i) {
      setShowMore(null);
    } else {
      setShowMore(i);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center bg-gray-50 min-h-screen pt-[60px] md:pt-[70px] lg:px-16 sm:px-2  ">
        <div className="md:w-1/2 mb-8 md:mb-0 px-4 md:px-6 lg:px-8">
          <div className="bg-[#2334DE] uppercase text-white tracking-wider text-xs flex items-center sm:mt-5 w-fit px-2 py-[2px]">
            <span>Why Your </span>
            <span className="ml-2 w-10">
              <hr className="border-t border-white" />
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 leading-tight mt-4">
            <p>Business Needs The Best</p>
            <p className="text-[#2334DE]">Website Development</p>
          </h1>
          <h2 className="text-lg md:text-xl text-gray-700 mt-2 font-bold">
            Company In Noida
          </h2>
          <p className="text-gray-600 mt-6 leading-relaxed text-sm">
            In today's digital era, your website is more than just an online
            brochure—it's the face of your business, a powerful tool that can
            attract customers, build credibility, and drive growth. Whether
            you're a startup or a well-known company, maintaining an optimized
            website is important. This is where finding the best website
            development company in Noida becomes essential. Maxify Solutions,
            recognized as a leading website development company in Noida, is
            here to help you create a website that not only looks great but also
            delivers outstanding performance.
          </p>
          <Link to="/contact">
            <button className="bg-[#2334DE] text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300 mt-6">
              Get Started Now
            </button>
          </Link>
        </div>

        <div className="md:w-1/2 flex justify-center p-4 md:p-6 lg:p-8">
          <img
            src="https://i.ibb.co/BVKw3Xxj/1.webp"
            alt="web development company in noida, Delhi NCR"
            className="rounded-2xl w-full h-auto object-contain"
          />
        </div>
      </div>

      

      {/* Why Choose Us Section */}
      <div className="bg-white py-12 px-4 md:px-8 lg:px-16">
        <div className="flex flex-col md:flex-row items-center max-w-7xl mx-auto md:space-x-12">
          <div className="md:w-1/2 w-full flex justify-center mb-8 md:mb-0">
            <div className="relative w-full max-w-md">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#2334DE]"></div>
              <img
                src="https://i.ibb.co/hRNfXf9K/Background.png"
                alt="circle"
                className="w-1/2 h-auto absolute bottom-1/2 left-20 transform -translate-x-1/2 translate-y-1/2 z-0"
              />
              <img
                src="https://i.ibb.co/xN0HMrN/5.webp"
                alt="web developer in delhi ncr"
                className="w-3/4 h-auto object-cover shadow-sm relative z-10"
              />
              <img
                src="https://i.ibb.co/XkjcmyXG/4.webp"
                alt="roi driven website development agency"
                className="w-1/2 h-auto absolute bottom-0 right-0 transform translate-x-4 translate-y-4 shadow-sm z-20"
              />
            </div>
          </div>

          <div className="md:w-1/2 w-full mt-8 md:mt-0">
            <div className="flex items-center text-sm text-gray-500 uppercase tracking-wide mb-2">
              <span>Why Choose Us?</span>
              <span className="w-8 ml-2">
                <hr className="border-[#2334DE]" />
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              The Best Website Development <br />
              Company in Noida
            </h2>

            <div className="bg-white shadow-sm p-6 border-b-[2px] border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                <span className="inline-block w-2 h-2 bg-[#2334DE] rounded-full mr-2"></span>
                Expertise in Custom Web Development
              </h3>
              <p className="text-gray-700 text-sm">
                As the best web development company in Noida, we specialize in
                creating tailor-made websites that align perfectly with your
                business needs. Our team of experienced developers and designers
                work with you to make your dream a reality. From the initial
                concept to the final launch, we ensure that every aspect of your
                website is crafted to perfection.
              </p>
            </div>
            <div className="bg-white shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                <span className="inline-block w-2 h-2 bg-[#2334DE] rounded-full mr-2"></span>
                Comprehensive Range of Services
              </h3>
              <p className="text-gray-700 text-sm">
                Maxify Solutions, a top-rated website development company in
                Noida, offers a comprehensive suite of services that cover all
                aspects of web development. Whether you need a simple
                informational website or a complex e-commerce platform, we have
                the expertise to deliver high-quality solutions.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 mt-8">
              <Link to="/contact">
                <button className="bg-[#2334DE] text-white font-normal px-6 py-3 w-full md:w-auto hover:bg-blue-700 transition duration-300">
                  Discover More
                </button>
              </Link>
              <div className="flex items-center space-x-2">
                <span className="text-2xl text-white bg-[#2334DE] p-3 rounded-full">
                  <BiPhoneCall />
                </span>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-gray-900">+91 8084 290 803</p>
                  <p className="text-sm text-gray-500">Call Us Anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section - Desktop */}
      <div className="hidden md:block lg:px-16">
        <div className="bg-[#2334DE] pt-12 pb-1 px-4 md:px-16">
          <h3 className="text-white text-center text-sm">// Our Services:</h3>
          <div className="md:w-[60%] mx-auto">
            <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-12">
              What Makes Us the Best Web Development Company in Noida
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceData.map((service, index) => (
              <div key={index} className="bg-white shadow-sm rounded-lg overflow-hidden">
                <img
                  src={service.imageSrc}
                  alt={service.alt}
                  className="w-full h-48 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="px-4 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 -mt-10">
            {serviceData.map((service, index) => (
              <div key={index} className="relative">
                <div
                  className={`p-4 w-[90%] h-auto mx-auto z-10 bg-white flex flex-col justify-between shadow-sm`}
                >
                  <div className={showMore === index ? `hidden` : `block`}>
                    <div className="flex justify-between">
                      <h3 className="text-xs bg-[#2334DE]  text-white rounded-lg px-3 py-1 mb-4 w-[70%]">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-gray-700 text-xs text-justify mb-6">
                      {service.description}
                    </p>
                  </div>
                  <div
                    className={showMore === index ? "hidden" : "flex h-[2rem]"}
                    onClick={() => handleClick(index)}
                  >
                    <div className="flex flex-col justify-end">
                      <div className="flex items-center cursor-pointer">
                        <span className="text-xs font-medium text-gray-900 mr-2">
                          Key Features:
                        </span>
                        <button className="text-white p-1 rounded-full bg-blue-800 transition duration-300">
                          <FaArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={
                    showMore === index
                      ? "absolute top-0 left-0 right-0 p-6 w-[90%] h-[21rem] mx-auto z-10 bg-white flex flex-col justify-between shadow-sm"
                      : "hidden"
                  }
                  onClick={() => handleClick(null)}
                >
                  <ul className="text-gray-700 text-xs flex flex-col gap-3 list-disc pl-4">
                    <li>{service.key1}</li>
                    <li>{service.key2}</li>
                    <li>{service.key3}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section - Mobile */}
      <div className="md:hidden">
        <div className="bg-[#2334DE] pt-12 pb-1 px-4">
          <h3 className="text-white text-center text-sm">// Our Services:</h3>
          <div className="w-[95%] mx-auto">
            <h2 className="text-xl font-semibold text-white text-center mb-12">
              What Makes Us the Best Web Development Company in Noida
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8">
            {serviceData.map((service, index) => (
              <div key={index} className="bg-white border shadow-sm rounded-lg overflow-hidden">
                <img
                  src={service.imageSrc}
                  alt={service.alt}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between">
                    <h3 className="text-xs bg-[#2334DE] text-center text-white rounded-lg px-3 py-1 mb-4 w-[70%]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 text-xs text-justify mb-6">
                    {service.description}
                  </p>
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => handleClick(index)}
                  >
                    <span className="text-xs font-medium text-gray-900 mr-2">
                      Key Features:
                    </span>
                    <button className="text-white p-1 rounded-full bg-blue-800 transition duration-300">
                      <FaArrowRight size={12} />
                    </button>
                  </div>
                  {showMore === index && (
                    <ul className="text-gray-700 text-xs flex flex-col gap-3 list-disc pl-4 mt-4">
                      <li>{service.key1}</li>
                      <li>{service.key2}</li>
                      <li>{service.key3}</li>
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What Sets Us Apart Section */}
      <div className="bg-white py-5 px-4">
        <div className="text-center mb-8 md:mb-12 max-w-2xl mx-auto">
          <p className="text-gray-500 text-sm">What Sets Us Apart:</p>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Why We Are the Best Website Development Company in Noida
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services1.map((service) => (
            <div
              key={service.id}
              className="bg-white border rounded-sm flex flex-col items-center shadow-sm"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold mb-2 capitalize">
                  {service.title}
                </h3>
                <p className="text-gray-700 text-sm mb-4">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white pb-4 px-4">
        <div className="max-w-2xl mx-auto border-[1px] border-[#2334DE] p-2 flex flex-col md:flex-row justify-between items-center">
          <div className="text-xs md:text-sm text-center md:text-left mb-4 md:mb-0">
            <span className="text-gray-700">
              Need digital marketing solutions & services?{" "}
            </span>
            <span className="text-purple-700">
              Send a request now
            </span>
          </div>
          <Link to="/digital-marketing-agency-noida">
            <button className="bg-[#2334de] px-4 md:px-6 py-2 text-white text-xs md:text-sm">
              Learn More
            </button>
          </Link>
        </div>
      </div>

      {/* Pricing Section */}
      
      <section className="bg-gradient-to-b from-gray-50 to-gray-100  px-6 md:px-20">
      {/* Heading */}
      <div className="mx-auto max-w-3xl text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Website Packages
        </h2>
        <p className="text-gray-600 text-lg">
          Choose the best plan for your business. Flexible, transparent, and affordable pricing.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8  ">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-8 mb-2 flex flex-col ${
              plan.highlight ? "bg-black text-white scale-105" : "bg-white text-gray-900"
            }`}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
            )}
            <h3 className="text-xl font-bold mb-4">{plan.title}</h3>
            <p className={`text-3xl font-extrabold mb-6 ${plan.color}`}>
              {plan.price}
            </p>

            <ul className="space-y-2 flex-1">
              {plan.features.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <FaCheckCircle
                    className={`${
                      plan.highlight ? "text-yellow-400" : "text-blue-600"
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
                plan.highlight
                  ? "bg-yellow-400 text-black hover:bg-yellow-500"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>
    </section>

      {/* SEO Section */}
      <div className="bg-gray-100 py-5 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-[#2334DE] gap-2 px-2 bg-white w-fit mx-auto h-full flex items-center justify-center mb-3 rounded-md">
              <span className="hidden sm:block w-12">
                <hr />
              </span>
              <span className="px-2 text-sm sm:text-base">UI/UX</span>
              <span className="hidden sm:block w-12">
                <hr />
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
              SEO and User Experience
            </h2>
            <h3 className="text-lg md:text-xl font-medium mb-4">
              Why They Matter
            </h3>
            <p className="max-w-2xl mx-auto text-sm md:text-base">
              A great website is not just about looks; it's also about
              functionality and visibility. As the best website development
              company in Noida, we ensure that your website is both
              SEO-friendly and user-friendly. Here's how we do it:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img
                src="https://i.ibb.co/5xM4fRTT/13.webp"
                alt="seo services"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-4">
                  Search Engine Optimization
                </h3>
                <p className="text-gray-700 text-sm mb-6">
                  We optimize your website for search engines right from the
                  start. Our SEO strategies include keyword optimization, meta
                  tags, and proper code standards to help search engines index
                  your website.
                </p>
                <Link to="/seo-company-in-noida">
                  <button className="bg-[#2334DE] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                    Know More
                  </button>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img
                src="https://i.ibb.co/Wv6FVhZ4/12.webp"
                alt="User Experience"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-4">
                  User Experience (UX)
                </h3>
                <p className="text-gray-700 text-sm mb-6">
                  We focus on creating an intuitive and enjoyable experience
                  for your users. Our UX design principles ensure that
                  visitors can easily find what they're looking for and are
                  encouraged to take action.
                </p>
                <Link to="/graphic">
                  <button className="bg-[#2334DE] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                    Know More
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;