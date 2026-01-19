

import React, { useEffect, useState } from "react";
import { GoArrowRight } from "react-icons/go";
import { FiCheckCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import SEOComponent from "../Components/SEOComponent";

const Healthcare = () => {
  const benefits = [
    {
      title: "Full Service Digital Expertise",
      text: "Maxify provides a wide range of services, from web and app development to digital marketing and visual design, allowing for smooth brand consistency and unified digital strategy.",
      icon: <FiCheckCircle className="text-blue-500 text-xl" />
    },
    {
      title: "Customized Solutions",
      text: "Whether your objective is to increase conversions, drive traffic, or improve brand visibility, we customize each project to fit your particular business needs.",
      icon: <FiCheckCircle className="text-blue-500 text-xl" />
    },
    {
      title: "Data-Driven Initiatives",
      text: "To ensure specific targeting, outstanding results, and quantifiable outcomes, our team uses data-supported insights to improve campaigns and development initiatives.",
      icon: <FiCheckCircle className="text-blue-500 text-xl" />
    },
    {
      title: "Experienced Professionals",
      text: "With talented engineers, designers, and marketers, Maxify works creative innovation with industry knowledge to produce exceptional outcomes.",
      icon: <FiCheckCircle className="text-blue-500 text-xl" />
    }
  ];

  const services = [
    {
      title: "Custom Healthcare Website Development",
      description: "A well-designed, user-friendly website is essential for any healthcare provider. Our solutions ensure your site is a powerful tool for patient acquisition and engagement.",
      image: "https://i.ibb.co/JRhw1LQf/img1.png",
      features: [
        "Mobile-optimized responsive designs",
        "SEO-friendly architecture",
        "Secure patient portals"
      ]
    },
    {
      title: "Telemedicine Platform Development",
      description: "Build robust telemedicine systems enabling remote consultations and secure communication between providers and patients.",
      image: "https://i.ibb.co/m5zkzTFT/img3.png",
      features: [
        "Secure video conferencing",
        "Appointment scheduling",
        "E-prescription integration"
      ]
    }
  ];

  const [activeBenefit, setActiveBenefit] = useState(0);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBenefit(prev => (prev + 1) % benefits.length);
      setActiveService(prev => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  

  return (
    <div className="  bg-gray-50">
      <SEOComponent
        title="Healthcare Web Development | Maxify Solutions"
        description="Innovative healthcare web solutions for hospitals, clinics, and medical practices. HIPAA compliant, patient-centric designs."
        keywords="healthcare web development, medical website design, telemedicine solutions"
      />

      {/* Hero Section */}
      <section className=" bg-gradient-to-r  from-blue-600 to-blue-800 text-white sm:py-10 mt-12">
        <div className="lg:w-[90%]  mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2  md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Transforming Healthcare Through <span className="text-blue-200">Digital Innovation</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Secure, compliant, and patient-centric web solutions for modern healthcare providers.
            </p>
            <div className="flex flex-col lg:flex-row gap-4 mb-2">
              <a href="tel:+918084290803" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center">
                Get Your Design <GoArrowRight className="ml-2" />
              </a>
              <Link to="/contact" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 text-center">
                Free Consultation
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://i.ibb.co/2YLwzrHS/healthcare.jpg"
              alt="Healthcare digital solutions" 
              className="rounded-xl shadow-2xl sm:w-full lg:w-[80%]  mx-auto"
            />
          </div>
        </div>
        {/* <div className="absolute bottom-0 left-0 right-0 h-16 bg-white transform skew-y-2 -mb-8 z-10"></div> */}
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-white relative">
  <div className="lg:w-[90%]  mx-auto px-6">
    
    {/* Heading */}
    <div className="text-center ">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
        Why Healthcare Providers Choose{" "}
        <span className="text-blue-600">Maxify</span>
      </h2>
      <div className="w-20 h-1 bg-blue-500 mx-auto mt-3"></div>
    </div>

    {/* Timeline */}
    <div className="relative border-l-4 border-blue-100 ml-6">
      {benefits.map((benefit, index) => (
        <div
          key={index}
          className={`mb-10 ml-6 relative group transition-all ${
            activeBenefit === index ? "scale-[1.02]" : ""
          }`}
        >
          {/* Dot */}
          <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-blue-500 rounded-full ring-4 ring-white group-hover:scale-110 transition">
            {benefit.icon}
          </span>

          {/* Content */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-all">
            <h3 className="text-xl font-semibold text-gray-800">
              {benefit.title}
            </h3>
            <p className="text-gray-600 mt-2">{benefit.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


<div class="flex flex-col lg:flex-row items-center justify-between space-x-4 sm:w-full md:w-[90%] mx-auto  p-6">
        <div class="lg:w-1/2 relative sm:h-[320px] md:h-[400px] w-full">
          <img
            src="https://i.ibb.co/Q324RLmK/HEALTHCARE.png"
            alt="hearthcare need top it company for solutions"
            className=" object-cover h-full w-full rounded-xl mx-auto overflow-hidden"
          />
        </div>
        <div class="lg:w-1/2 relative sm:h-[320px] md:h-[300px] w-full">
          <div className="flex gap-1 justify-between items-start">
            <div className="md:w-[70%] w-full">
              <h2 className="sm:text-3xl text-center md:text-left md:text-4xl font-bold">
                Key Advantages of Partnering with{" "}
                <span className="text-[#2334DE]"> Maxify Service</span>
              </h2>
              <Link to="/contact">
                <button
                  className="mt-8 sm:mb-4 md:mb-0 py-3 text-[14px] font-[300] px-6 rounded-lg relative text-[white] bg-[#2334DE] isolation-auto z-10 border-2 border-[#2334DE]
        before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-right-full before:hover:right-0 before:rounded-full  before:bg-[white] before:-z-10  before:aspect-square before:hover:scale-150 overflow-hidden before:hover:duration-700  hover:text-[#2334DE]"
                >
                  Get Started
                </button>
              </Link>
            </div>
            <div className="w-[30%] py-4 space-y-2 flex-col items-end sm:hidden md:flex">
              <img
                src="https://i.ibb.co/LXnQBY0J/image-2.png"
                className="h-[100px]"
                alt="maxify websolution"
              />
              <img
                src="https://i.ibb.co/svgNwdqY/image-3.png"
                className="h-[100px]"
                alt="maxify websolution"
              />
            </div>
          </div>
          <div className="shadow-md bg-white p-4">
  <p className="text-sm md:text-base text-gray-600">
    <span className="font-[600] text-sm md:text-base">
      {benefits[activeBenefit].title}
    </span>{" "}
    {benefits[activeBenefit].text}
  </p>
</div>

        </div>
      </div>


      {/* Services Section */}
      <section className="py-5 bg-gray-50">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-blue-600">Healthcare Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions designed specifically for the healthcare industry
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-500 ${activeService === index ? 'ring-2 ring-blue-500' : ''}`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <FiCheckCircle className="text-green-500 mr-2" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-8 bg-white">
  {/* Title Section */}
  <div className="lg:w-[90%] flex items-center flex-col mx-auto px-4 text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">
      Advanced <span className="text-blue-600">Healthcare Technologies</span> We Use
    </h2>
    <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg max-w-2xl">
      We leverage cutting-edge technologies to build secure, scalable solutions that meet strict healthcare regulations.
    </p>
  </div>

  {/* Content Section */}
  <div className="lg:w-[90%] mx-auto px-4">
    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
      {/* Cards */}
      <div className="lg:w-1/2">
        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* HIPAA Compliance */}
          <div className="relative p-6 border border-gray-200 shadow-sm group overflow-hidden rounded-xl bg-white">
            <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-white text-center relative z-10">
              HIPAA Compliance
            </h3>
            <p className="text-gray-700 group-hover:text-white text-center relative z-10">
              Full compliance with healthcare data protection standards
            </p>
            <p className="mt-2 text-[#2334DE] group-hover:text-white text-center cursor-pointer relative z-10">
              Learn More
            </p>
            <div className="absolute inset-0 bg-[#2333def1] transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
          </div>

          {/* Telemedicine */}
          <div className="relative p-6 border border-gray-200 shadow-sm group overflow-hidden rounded-xl bg-white">
            <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-white text-center relative z-10">
              Telemedicine
            </h3>
            <p className="text-gray-700 group-hover:text-white text-center relative z-10">
              Secure video consultation platforms
            </p>
            <p className="mt-2 text-[#2334DE] group-hover:text-white text-center cursor-pointer relative z-10">
              Learn More
            </p>
            <div className="absolute inset-0 bg-[#2333def1] transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
          </div>

          {/* EHR Integration */}
          <div className="relative p-6 border border-gray-200 shadow-sm group overflow-hidden rounded-xl bg-white">
            <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-white text-center relative z-10">
              EHR Integration
            </h3>
            <p className="text-gray-700 group-hover:text-white text-center relative z-10">
              Seamless electronic health records connectivity
            </p>
            <p className="mt-2 text-[#2334DE] group-hover:text-white text-center cursor-pointer relative z-10">
              Learn More
            </p>
            <div className="absolute inset-0 bg-[#2333def1] transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
          </div>

          {/* AI Analytics */}
          <div className="relative p-6 border border-gray-200 shadow-sm group overflow-hidden rounded-xl bg-white">
            <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-white text-center relative z-10">
              AI Analytics
            </h3>
            <p className="text-gray-700 group-hover:text-white text-center relative z-10">
              Predictive analytics for better patient outcomes
            </p>
            <p className="mt-2 text-[#2334DE] group-hover:text-white text-center cursor-pointer relative z-10">
              Learn More
            </p>
            <div className="absolute inset-0 bg-[#2333def1] transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
          </div>
        </div>
      </div>

      {/* Image */}
      {/* Image */}
<div className="lg:w-1/2 sm:w-full mt-6 lg:mt-0 relative">
  <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 flex justify-center">
    <img
      src="https://i.ibb.co/Xkf1DCZ1/healthcareimg.jpg"
      alt="Technology background"
      className="w-full sm:w-full lg:w-3/4 rounded-lg  object-cover"
    />
  </div>
</div>

    </div>
  </div>
</section>




      

      {/* 7th */}
      <div class="flex flex-col lg:flex-row items-center  justify-between sm:w-full md:w-[90%] mx-auto  p-4 md:p-6">
        <div class="md:w-1/2 mb-6 md:mb-0 mt-6 md:px-6">
          <img
            src="https://i.ibb.co/rV50MVn/image-4.png"
            alt="doctos website and designinc compnay "
            class="rounded-lg"
          />
        </div>
        <div class="md:w-1/2 md:px-6">
          <h2 className="text-3xl md:text-4xl text-center md:text-left font-bold py-2 leading-10">
            <span className="text-[#2334DE]">Maxify Option:</span> Your Trusted
            Partner in Healthcare Web Growth
          </h2>
          <p class="list-disc text-justify text-sm md:text-base space-y-3 text-gray-500 leading-7">
            At Maxify Option, we are committed to supplying healthcare web
            development services that not only fulfill the present needs of the
            sector but also prepare healthcare companies for future
            difficulties. Whether you are a medical facility wanting to improve
            your electronic presence, a clinic wishing to provide telemedicine
            services, or a health-tech startup with a one-of-a-kind idea, we
            have the experience and expertise to transform your vision into
            reality.
          </p>
        </div>
      </div>


      {/* CTA Section */}
      <section className="py-5 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="lg:w-[90%]  mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Healthcare Practice?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Let's discuss how we can create a custom digital solution for your healthcare organization.
          </p>
          <div className="flex flex-col lg:flex-row justify-center gap-4">
            <a 
              href="tel:+918084290803" 
              className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-full font-semibold text-lg transition-all duration-300"
            >
              Call Now: +91 8084290803
            </a>
            <Link 
              to="/contact" 
              className="border-2 border-white hover:bg-white hover:text-blue-600 px-4 py-2 rounded-full font-semibold text-lg transition-all duration-300"
            >
              Request Free Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-gray-50">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="text-center mb-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What Our <span className="text-blue-600">Healthcare Clients</span> Say
            </h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-6">
                  "Maxify transformed our clinic's online presence. Our patient portal has reduced administrative work by 40% and improved patient satisfaction significantly."
                </p>
                <div className="flex items-center">
                  <img 
                    src={`https://randomuser.me/api/portraits/men/${item+40}.jpg`} 
                    alt="Client" 
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Dr. {['Aarav', 'Priya', 'Rohan'][item-1]} Sharma</h4>
                    <p className="text-blue-600 text-sm">Medical Director</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Healthcare;