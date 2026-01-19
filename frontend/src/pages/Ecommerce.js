import React, { useEffect } from "react";
import { FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { MdShoppingCart, MdDesignServices, MdSecurity, MdDevices } from "react-icons/md";
import { Link } from "react-router-dom";
import SEOComponent from "../Components/SEOComponent";
import EcomSlider from "../Components/EcomSlider";

const Ecommerce = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: <MdShoppingCart className="text-4xl text-blue-500" />,
      title: "Custom E-commerce Design",
      description: "Tailored designs that reflect your brand identity and resonate with your target audience."
    },
    {
      icon: <MdDevices className="text-4xl text-blue-500" />,
      title: "Responsive Development",
      description: "Mobile-friendly websites providing seamless experience across all devices."
    },
    {
      icon: <MdSecurity className="text-4xl text-blue-500" />,
      title: "Secure Payment Gateways",
      description: "Safe and reliable payment solutions that build trust and encourage repeat business."
    },
    {
      icon: <MdDesignServices className="text-4xl text-blue-500" />,
      title: "SEO Optimization",
      description: "E-commerce websites optimized for search engines to drive organic traffic and boost sales."
    }
  ];

  return (
    <div className="font-sans bg-gray-50">
      <SEOComponent
        title="Best Ecommerce Website and App Development Company in Noida"
        description="Maxify Solutions creates scalable, secure, and user-friendly ecommerce solutions to help businesses thrive online."
        keywords="ecommerce website development, online store design, ecommerce solutions"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-800 to-blue-600 text-white pt-24 pb-8">
        <div className="mx-auto w-[90%] px-0 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Transform Your Business with <span className="text-blue-300">E-commerce Solutions</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Powerful, user-friendly e-commerce websites that convert visitors into customers
            </p>
            <div className="flex flex-col lg:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                to="/contact" 
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300"
              >
                Get Started
              </Link>
              <Link 
                to="/services" 
                className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 text-center"
              >
                Our Services
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <img
              src="https://i.ibb.co/RpJcBZJC/ecommerce.jpg"
              alt="Ecommerce solutions"
              className="rounded-lg  w-[95%] max-w-2xl"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-white">
        <div className="mx-auto w-[90%] px-0">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 relative">
              <img
                src="https://i.ibb.co/mVLs43RV/why-choose-us.jpg"
                alt="Ecommerce development"
                className="rounded-lg shadow-md w-full"
              />
              
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Why Choose <span className="text-blue-500">Maxify Solutions</span>?
              </h2>
              <div className="bg-white rounded-lg">
                <h3 className="text-2xl font-semibold text-gray-600 mb-4">Expertise You Can Trust</h3>
                <p className="text-gray-600 mb-6">
                  Maxify Solutions has established itself as a trusted name in e-commerce development. 
                  We create websites that are visually appealing and functionally robust, ensuring a 
                  seamless shopping experience for your customers.
                </p>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300"
                >
                  Explore More <FiArrowRight className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solutions Section */}
      <section className="py-5 bg-gray-50">
        <div className="mx-auto w-[90%] px-0">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="lg:w-1/2 relative">
              <img
                src="https://i.ibb.co/xVdBCWc/img5.png"
                alt="Custom ecommerce solutions"
                className="rounded-lg  w-full"
              />
              <img
                src="https://i.ibb.co/cjRbRY2/img6.png"
                alt="Ecommerce design"
                className="absolute -bottom-8 -left-8 w-56 h-auto rounded-lg shadow-xl border-4 border-white"
              />
            </div>
            <div className="lg:w-1/2">
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-600 mb-4">Custom Solutions Tailored to Your Needs</h3>
              <p className="text-gray-600 mb-6">
                Every business is unique. We work closely with you to understand your goals, 
                target audience, and requirements to create a customized e-commerce platform 
                that aligns perfectly with your brand.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center mb-2">
                      {feature.icon}
                      <h4 className="text-lg font-semibold ml-2">{feature.title}</h4>
                    </div>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* End-to-End Development Section */}
      <section className="py-5 bg-white">
        <div className="mx-auto w-[90%] px-0">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="https://i.ibb.co/6Jn7bVMm/img7.png"
                alt="End-to-end ecommerce development"
                className="rounded-lg  w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                <span className="text-blue-500">End-to-End</span> E-Commerce Development
              </h2>
              <p className="text-gray-600 mb-6">
                From concept to launch, we offer comprehensive services that cover every aspect of your online store:
              </p>
              <ul className="space-y-4">
                {[
                  "Custom designs reflecting your brand identity",
                  "Mobile-friendly responsive development",
                  "Secure payment gateway integration",
                  "SEO optimization for better visibility",
                  "Easy-to-use CMS integration",
                  "Ongoing support and maintenance"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <FiCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* User-Centric Design Section */}
      <section className="py-8 bg-gray-900 text-white">
        <div className="mx-auto w-[90%] px-0">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <img
                  src="https://i.ibb.co/7dvqYf2F/Untitled-1500-x-700-px.png"
                  alt="User-centric design"
                  className="rounded-lg shadow-xl w-full"
                />
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  <span className="text-blue-300">User-Centric</span> Design Approach
                </h2>
                <p className="text-blue-100 mb-6">
                  We believe the success of an e-commerce website lies in its ability to provide 
                  a seamless shopping experience. Our design philosophy combines aesthetics with 
                  functionality to create websites that perform exceptionally well.
                </p>
                <div className="flex flex-wrap gap-4">
                  {[
                    "Intuitive navigation",
                    "Fast loading speeds",
                    "Mobile optimization",
                    "Accessibility compliance",
                    "Conversion-focused layout"
                  ].map((item, index) => (
                    <span key={index} className="bg-blue-300  bg-opacity-50 px-4 py-2 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Framework Section */}
      <section className="py-5 bg-white">
  <div className="mx-auto w-[90%] px-0">
    <div className="flex flex-col lg:flex-row items-center gap-12">
      
      {/* Left images */}
      <div className="lg:w-1/2 relative flex justify-center">
        <img
          src="https://i.ibb.co/xt5rdKcd/img9.png"
          alt="Solid development framework"
          className="rounded-lg w-full"
        />
        <img
          src="https://i.ibb.co/6R1L8Tr1/img10.png"
          alt="Ecommerce technology"
          className="absolute sm:bottom-[-20px] sm:right-2 lg:-bottom-8 lg:-right-8 
                     w-28 sm:w-32 lg:w-48 h-auto rounded-lg border-4 border-white"
        />
      </div>

      {/* Right content */}
      <div className="lg:w-1/2">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Solid <span className="text-blue-500">Development Framework</span>
        </h2>
        <p className="text-gray-600 mb-6">
          Our team uses the latest technologies to build e-commerce websites that are:
        </p>
        <ul className="space-y-3 mb-8">
          {[
            "Fast and high-performing",
            "Secure and PCI compliant",
            "Scalable for business growth",
            "Easy to manage and update",
            "Integrated with essential tools"
          ].map((item, index) => (
            <li key={index} className="flex items-start">
              <FiCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <Link 
          to="/contact" 
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300"
        >
          Explore Our Framework <FiArrowRight className="ml-2" />
        </Link>
      </div>
    </div>
  </div>
</section>



      

      {/* Digital Marketing Section */}
      <section className="py-5 bg-gray-50 relative">
  <div className="mx-auto sm:w-full  lg:w-[90%] px-4 lg:px-8 sm:px-0">
    <div className="flex flex-col lg:flex-row-reverse items-center lg:items-stretch gap-12">
      
      {/* Image Side */}
      <div className="lg:w-1/2 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src="https://i.ibb.co/KHWP1Nn/img11.png"
            alt="Digital marketing for ecommerce"
            className="rounded-xl  w-full h-full object-cover"
          />
          <img
            src="https://i.ibb.co/cmgdv0X/img12.png"
            alt="Marketing solutions"
            className="absolute -bottom-6 -left-6 w-32 sm:w-40 md:w-48 rounded-xl border-4 border-white "
          />
        </div>
      </div>

      {/* Text Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center bg-white rounded-xl p-6 sm:p-8 md:p-12">
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">
    Integrated <span className="text-blue-600">Digital Marketing</span>
  </h2>

  <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
    We offer comprehensive marketing services to help you reach your audience 
    and maximize online sales with impactful, data-driven strategies.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {[
      { title: "SEO", desc: "Higher search rankings" },
      { title: "PPC", desc: "Targeted ad campaigns" },
      { title: "Social Media", desc: "Engage your audience" },
      { title: "Content Marketing", desc: "Valuable, shareable content" }
    ].map((item, index) => (
      <div
        key={index}
        className="bg-gray-50 p-4 sm:p-5 rounded-lg border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
      >
        <h4 className="text-base sm:text-lg font-semibold text-blue-600">{item.title}</h4>
        <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
      </div>
    ))}
  </div>
</div>

      
    </div>
  </div>
</section>



      {/* Portfolio Slider */}
      <section className="py-5 bg-grey-100">
        <div className="mx-auto w-[90%] px-0">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-5">
            Our <span className="text-blue-500">E-commerce Projects</span>
          </h2>
          <EcomSlider />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-2 bg-gradient-to-r from-blue-800 to-blue-600 text-white">
  <div className="container mx-auto px-4">
    <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-10">
      
      {/* Image on Left */}
      <div className="w-full lg:w-1/3 flex justify-center lg:justify-start">
        <img
          src="https://i.ibb.co/qMdL2DD0/img14.png"
          alt="Get started with ecommerce"
          className="rounded-lg w-[250px] md:w-[300px] lg:w-[100%] max-w-[350px]"
        />
      </div>

      {/* Text on Right */}
      <div className="w-full lg:w-2/3 text-center lg:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to <span className="text-blue-300">Launch Your Store</span>?
        </h2>
        <p className="text-lg md:text-xl mb-6">
          Contact us today to discuss your project and learn how we can help your business grow.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-300"
        >
          Get Started Today
        </Link>
      </div>
    </div>
  </div>
</section>


    </div>
  );
};

export default Ecommerce;