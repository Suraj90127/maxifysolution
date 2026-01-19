import React, { useEffect, useState } from "react";
import { FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { MdWeb, MdSecurity, MdSyncAlt, MdBarChart, MdContacts } from "react-icons/md";
import { Link } from "react-router-dom";
import SEOComponent from "../Components/SEOComponent";
import { BsArrowRight } from "react-icons/bs";
import { GoArrowUpRight } from "react-icons/go";
import { FaCheckCircle } from "react-icons/fa";

const Banking = () => {
  const [activeService, setActiveService] = useState("Digital Marketing");

  const services = {
    "Digital Marketing": {
      title: "Digital Marketing for Banking and Finance",
      description: "The banking and financial market is highly competitive. We provide specialized digital marketing solutions to help financial institutions grow their brand, engage customers, and drive growth.",
      features: [
        "SEO strategies tailored for banking sector",
        "Content marketing that builds trust",
        "Social media marketing for better engagement",
        "Personalized email marketing campaigns"
      ],
      icon: <MdWeb className="text-5xl text-blue-600" />
    },
    "Website Development": {
      title: "Website Development for Financial Institutions",
      description: "A professional and user-friendly website is essential for financial institutions to establish credibility and provide excellent user experience.",
      features: [
        "Responsive and mobile-friendly designs",
        "Secure platforms with robust security",
        "Custom development for unique needs",
        "Integration with financial tools"
      ],
      icon: <MdSecurity className="text-5xl text-blue-600" />
    },
    "E-Commerce Solutions": {
      title: "E-Commerce Solutions for Banking",
      description: "As banking moves towards digitalization, e-commerce platforms play a crucial role in enabling online transactions and financial product sales.",
      features: [
        "Secure digital banking portals",
        "Payment gateway integration",
        "Comprehensive investment platforms",
        "Financial product catalogs"
      ],
      icon: <MdSyncAlt className="text-5xl text-blue-600" />
    },
    "Custom Software": {
      title: "Custom Software for Financial Services",
      description: "We offer customized software solutions for the banking industry, helping organizations improve efficiency and customer service.",
      features: [
        "Core banking solutions",
        "Risk management software",
        "CRM systems for financial institutions",
        "Financial reporting tools"
      ],
      icon: <MdBarChart className="text-5xl text-blue-600" />
    },
    "Digital Transformation": {
      title: "Digital Transformation for Banks",
      description: "We offer end-to-end digital transformation solutions to help financial institutions adapt to the changing landscape.",
      features: [
        "Fintech integration",
        "Cloud-based solutions",
        "AI and machine learning",
        "Blockchain solutions"
      ],
      icon: <MdContacts className="text-5xl text-blue-600" />
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const serviceKeys = Object.keys(services);
      setActiveService(prev => {
        const currentIndex = serviceKeys.indexOf(prev);
        const nextIndex = (currentIndex + 1) % serviceKeys.length;
        return serviceKeys[nextIndex];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [services]);

  const handleServiceClick = (service) => {
    setActiveService(service);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="font-sans text-gray-800 antialiased bg-gray-50">
      <SEOComponent
        title="Leading Banking Website Development Company - Secure & User-Friendly Solutions"
        description="Maxify Solutions is a top banking website development company, offering secure, responsive, and custom websites tailored for the financial sector."
        keywords="banking website development, financial services digital solutions, secure banking platforms"
      />

      {/* Hero Section */}
      <section className="relative bg-[#2151CC] pt-24 py-10">
        <div className="absolute inset-0 bg-white opacity-90 -z-10 transform skew-y-12 scale-150 -translate-y-1/2 rounded-full blur-3xl" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 0 100%)' }}></div>
        <div className="w-[90%] mx-auto px-4 flex flex-col lg:flex-row items-center relative z-10">
          <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-[#BFDBFE]">
              <span className="text-white">Banking & Financial</span><br />
              Digital Solutions
            </h1>
            <p className="text-lg md:text-xl text-[#BFDBFE] mb-8 max-w-lg mx-auto lg:mx-0">
              Transform your financial services with cutting-edge technology and a seamless user experience.
            </p>
            <div className="flex flex-col lg:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg"
              >
                Get Started
              </Link>
              <a
                href="tel:+918084290803"
                className="border-2 border-white hover:bg-white hover:text-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 text-center"
              >
                Call Now
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center relative">
            <div className="relative w-full max-w-xl">
              <div className="absolute inset-0 bg-white opacity-20 rounded-md transform rotate-3 scale-95 transition-transform duration-300 group-hover:rotate-0"></div>
              <img
                src="https://i.ibb.co/HD9BCb2z/image-Photoroom-18-1.png"
                alt="Banking digital solutions"
                className="relative z-10 rounded-md shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-gray-50">
        <div className="w-[90%] mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 relative">
              <img
                src="https://i.ibb.co/4ZqHxcyG/2.jpg"
                alt="Banking solutions"
                className="w-[90%]  h-auto rounded-md transform  transition-transform duration-500"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 leading-tight">
                Why Partner with Maxify for Banking Solutions?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Domain Expertise</h3>
                    <p className="text-gray-600">
                      Years of experience in the digital landscape with a deep understanding of banking complexities.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Customized Solutions</h3>
                    <p className="text-gray-600">
                      Tailored digital solutions addressing the unique needs of your financial services institution.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Cutting-edge Technology</h3>
                    <p className="text-gray-600">
                      Leveraging the latest technologies to keep your bank ahead of the curve in a fast-paced market.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Client-Centric Approach</h3>
                    <p className="text-gray-600">
                      We focus on building lasting partnerships that enhance growth and ensure complete satisfaction.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-5 bg-white">
        <div className="w-[90%] mx-auto px-4">
          <div className="text-center mb-5">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Our Banking Solutions
            </h2>
            <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-5">
            {Object.keys(services).map((service) => (
              <button
                key={service}
                onClick={() => handleServiceClick(service)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 text-sm md:text-base ${
                  activeService === service
                    ? "bg-blue-600 text-white shadow-md transform scale-105"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {service}
              </button>
            ))}
          </div>

          <div className="bg-gray-100 rounded-md overflow-hidden p-8">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-6 lg:p-10">
                <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
                  {services[activeService].title}
                </h3>
                <p className="text-gray-700 text-lg mb-6">{services[activeService].description}</p>
                <ul className="space-y-4 mb-8">
                  {services[activeService].features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <FiCheckCircle className="text-blue-600 mt-1 mr-3 flex-shrink-0 text-xl" />
                      <span className="text-gray-700 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-medium transition-colors duration-300 shadow-lg"
                >
                  Learn More <FiArrowRight className="ml-3 text-lg" />
                </Link>
              </div>
              <div className="lg:w-1/2 flex items-center justify-center p-8 bg-blue-50">
                <div className="bg-white p-10 rounded-full shadow-2xl transition-transform duration-500 hover:scale-110">
                  {services[activeService].icon}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-5 bg-gray-50">
        <div className="w-[90%] mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="https://i.ibb.co/gZFG17mB/1.jpg"
                alt="Banking benefits"
                className="rounded-md w-[90%] transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 leading-tight">
                Key Benefits of Partnering With Us
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Enhanced Customer Experience</h3>
                    <p className="text-gray-600">
                      Deliver exceptional digital experiences that meet the high expectations of modern customers.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Operational Efficiency</h3>
                    <p className="text-gray-600">
                      Streamline your internal operations and reduce costs with our customized, efficient solutions.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Regulatory Compliance</h3>
                    <p className="text-gray-600">
                      Our solutions are meticulously designed to comply with the latest and most stringent banking regulations.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Future-Ready Solutions</h3>
                    <p className="text-gray-600">
                      Prepare your institution for the future of digital banking with scalable and innovative technologies.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Digital Section */}
      <section className="py-5 bg-gray-900 text-white">
        <div className="w-[90%] mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="https://i.ibb.co/wZC7k3mD/banking-and-financialservice.jpg"
                alt="Digital banking solutions"
                className="rounded-md w-full transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                Why Choose Digital Solutions with Maxify?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-500 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Proven Experience</h3>
                    <p className="text-gray-300">
                      We are seasoned professionals with years of expertise in banking and financial technology.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-500 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Innovative Approach</h3>
                    <p className="text-gray-300">
                      We offer cutting-edge solutions that are designed to drive growth and efficiency for your business.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-500 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Client-Centric Method</h3>
                    <p className="text-gray-300">
                      Our solutions are meticulously aligned with your specific business objectives for maximum value.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-500 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FiCheckCircle className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Competitive Pricing</h3>
                    <p className="text-gray-300">
                      We provide affordable, high-quality solutions without compromising on performance or security.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* section 9 */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Client-Centric Method Card */}
        <div className="bg-[#eff3fe] rounded-lg shadow-lg p-6">
          <img
            src="https://i.ibb.co/Tx5DsKyv/Container-1.png"
            alt="Client-Centric Method"
            className="rounded-md w-full h-52 object-cover mb-4"
          />

          <h2 className="text-blue-600 text-3xl font-semibold mb-2 uppercase font-syne">
            Client-Centric Method:
          </h2>

          <p className="text-xl font-bold text-gray-800 mb-4">
            Our approach is always client-focused, ensuring that our solutions
          </p>
          <p className="text-gray-500 py-2 border-b-2">
            Align with your business objectives and deliver maximum value in the
            banking and finance sector.
          </p>

          <ul className="flex flex-wrap gap-6 mb-4 mt-4">
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Collaboration Tools
            </li>
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Requirement
            </li>
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Smart Reminders
            </li>
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Task Management
            </li>
          </ul>
          {/* Button */}
          <div className="flex justify-end">
            <button className="bg-[#1351d8] text-white p-3 rounded-full">
              <GoArrowUpRight />
            </button>
          </div>
        </div>

        <div className="bg-[#eff3fe] rounded-lg shadow-lg p-6">
          <img
            src="https://i.ibb.co/C5xYWFJY/Container-2.png"
            alt="Competitive Pricing"
            className="rounded-md w-full h-52 object-cover mb-4"
          />

          <h2 className="text-[#1351d8] text-3xl font-semibold mb-2 uppercase font-syne">
            Competitive Pricing
          </h2>

          <p className="text-xl font-bold text-gray-800 mb-4">
            Our approach is always client-focused, ensuring that our solutions
          </p>
          <p className="text-gray-500 py-2 border-b-2">
            We offer affordable prices without compromising on the quality of
            our banking and financial services.
          </p>

          <ul className="flex flex-wrap gap-6 mb-4 mt-4">
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Collaboration Tools
            </li>
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Requirement
            </li>
            <li className="flex items-center">
              <FaCheckCircle className="mr-2 text-[#1351d8]" /> Smart Reminders
            </li>
          </ul>
          {/* Button */}
          <div className="flex justify-end">
            <button className="bg-[#1351d8] text-white p-3 rounded-full">
              <GoArrowUpRight />
            </button>
          </div>
        </div>
      </section>

      {/* 6th */}
      <div className="flex flex-col md:flex-row items-center bg-background p-6 rounded-lg shadow-lg bg-black text-white">
        <div className="md:w-1/2 flex gap-3 sm:p-4 md:p-16 lg:p-20">
          <img
            alt="SEO graphics"
            src="https://i.ibb.co/S4SmcWcV/feature-img-1-png.png"
            className="rounded-lg w-1/2"
          />
          <img
            alt="SEO graphics"
            src="https://i.ibb.co/4yHDbHh/feature-img-2-png.png"
            className="rounded-lg w-1/2"
          />
        </div>
        <div className="relative md:w-1/2 py-6 sm:mt-6 md:mt-0 sm:px-4 md:px-10 lg:px-[5%]">
          <h2 className="sm:text-2xl md:text-4xl font-[400] text-center md:text-left">
            Transform{" "}
            <span className="font-bold">
              Your Financial and Finance Procedures
            </span>{" "}
            with Maxify Solutions
          </h2>
          <p className="text-justify text-gray-300 mt-6">
            At Maxify Solution, we recognize that the banking and finance field
            is swiftly advancing, and staying ahead requires innovation,
            dexterity, and know-how. Whether you need a robust digital
            advertising strategy, a safe and user-friendly website, or
            custom-made software solutions for your banks, we have you covered
            in banking and financial services in India.
          </p>
          <div className="flex items-center mt-2">
            <Link to="/about">
              <button
                className="py-3 md:text-[14px] font-[500] px-8 rounded-full relative text-blue-700 bg-[#e9f2f7] isolation-auto z-10 border-2 border-[#e9f2f7]
                before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-right-full before:hover:right-0 before:rounded-full before:bg-blue-700 before:-z-10 before:aspect-square before:hover:scale-150 overflow-hidden before:hover:duration-700 hover:text-[#e9f2f7]"
              >
                About us
              </button>
            </Link>
            
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <section className="py-5 bg-white">
        <div className="w-[90%] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">
            Transform Your Banking Operations Today
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Ready to take your financial services to the next level with cutting-edge digital solutions?
          </p>
          <div className="flex flex-col lg:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg"
            >
              Get a Free Consultation
            </Link>
            <a
              href="tel:+918084290803"
              className="border-2 border-gray-300 hover:bg-gray-100 text-gray-800 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 text-center"
            >
              Call Now: +91 8084290803
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banking;