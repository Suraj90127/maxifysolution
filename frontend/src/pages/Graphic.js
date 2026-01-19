import React, { useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import { BsFillCreditCard2BackFill, BsArrowUpRight } from "react-icons/bs";
import GraphicSlider from "../Components/GraphicSlider";
import { Link } from "react-router-dom";
import SEOComponent from "../Components/SEOComponent";

function Graphic() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mt-[70px]">
      {/* SEO Component */}
      <SEOComponent
        title="Professional Graphic Design Services | Maxify"
        description="Maxify offers premium graphic design services including branding, logo design, and marketing materials. Elevate your visual identity with our creative team."
        keywords="graphic design, branding, logo design, marketing materials, visual identity"
      />

      {/* Hero Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-20 bg-gradient-to-r from-[#f8f9ff] to-[#e8ebff]">
        <div className="w-full mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              <span className="text-[#2334DE]">Elevate Your Brand</span> with Professional Graphic Design
            </h1>
            <p className="text-lg text-gray-600">
              We create visually stunning designs that communicate your brand's essence and captivate your audience.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#2334DE] hover:bg-[#1a2bb5] text-white px-8 py-3 rounded-lg font-medium transition-colors ">
                Get Started
              </button>
              <button className="border-2 border-[#2334DE] text-[#2334DE] hover:bg-[#f0f2ff] px-8 py-3 rounded-lg font-medium transition-colors">
                View Portfolio
              </button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://i.ibb.co/9krQpGqn/graphic-design.jpg" 
              alt="Graphic design examples" 
              className="rounded-xl shadow-2xl w-full"
            />
            
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-5 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="w-full mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our <span className="text-[#2334DE]">Design</span> Advantages
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              We combine creativity with strategy to deliver designs that make an impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Experienced Designers",
                description: "Our team brings diverse industry experience to create designs that resonate.",
                icon: <BsFillCreditCard2BackFill className="text-[#2334DE] text-xl" />
              },
              {
                title: "Comprehensive Services",
                description: "From logos to complete brand systems, we cover all your design needs.",
                icon: <BsFillCreditCard2BackFill className="text-[#2334DE] text-xl" />
              },
              {
                title: "Strategic Approach",
                description: "We create designs that align with your business objectives and audience.",
                icon: <BsFillCreditCard2BackFill className="text-[#2334DE] text-xl" />
              }
            ].map((item, index) => (
              <div key={index} className="bg-[#f8f9ff] p-6 rounded-xl border border-gray-100 hover:border-[#2334DE] transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#2334DE] bg-opacity-10 p-3 rounded-full">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-20 bg-[#f8f9ff]">
        <div className="w-full mx-auto">
          <div className="mb-5">
            <div className="flex items-center justify-center mb-4">
              <div className="w-3 h-3 bg-[#2334DE] rounded-full mr-2"></div>
              <span className="text-gray-500 font-medium">OUR SERVICES</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-center">
              Graphic Design <span className="text-[#2334DE]">Services</span>
            </h2>
          </div>

          <GraphicSlider />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="w-full mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our <span className="text-[#2334DE]">Design Process</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              A structured approach to transform your vision into reality
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <img 
                src="https://i.ibb.co/fd9dwNwv/image-1.png" 
                alt="Design process illustration" 
                className="rounded-xl shadow-sm w-full"
              />
            </div>
            <div className="space-y-6 md:space-y-8">
              {[
                {
                  step: "1. Discovery & Research",
                  description: "We start by understanding your brand, audience, and objectives through in-depth research.",
                  icon: "https://i.ibb.co/gZ19vPtJ/image-329.png"
                },
                {
                  step: "2. Concept Development",
                  description: "Our team creates multiple design concepts aligned with your brand strategy.",
                  icon: "https://i.ibb.co/fV21Kvy8/image-2.png"
                },
                {
                  step: "3. Design & Refinement",
                  description: "We develop the chosen concept, incorporating your feedback through revisions.",
                  icon: "https://i.ibb.co/4Rc74QqY/image-4.png"
                },
                {
                  step: "4. Final Delivery",
                  description: "You receive final files in all required formats, ready for implementation.",
                  icon: "https://i.ibb.co/4wHwbMyD/image-5.png"
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-4 md:gap-6">
                  <div className="flex-shrink-0">
                    <div className="bg-[#2334DE] bg-opacity-10 p-3 rounded-lg w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
                      <img src={item.icon} alt="" className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.step}</h3>
                    <p className="text-gray-600 mt-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-20 bg-gradient-to-r from-[#f0f2ff] to-[#e8ebff]">
        <div className="w-full mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">
              Why Invest in <span className="text-[#2334DE]">Professional Design</span>?
            </h2>
            <ul className="space-y-4 md:space-y-6">
              {[
                "Enhanced brand recognition and consistency across all platforms",
                "Higher engagement and conversion rates with compelling visuals",
                "Competitive advantage with unique, professional designs",
                "Scalable solutions that grow with your business",
                "Strategic designs that communicate your brand values effectively"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <div className="bg-[#2334DE] bg-opacity-10 p-1 rounded-full mr-3 mt-1">
                    <div className="bg-[#2334DE] w-2 h-2 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-8 md:mt-10 bg-[#2334DE] hover:bg-[#1a2bb5] text-white px-8 py-3 rounded-lg font-medium transition-colors  flex items-center gap-2">
              Schedule a Consultation <GoArrowRight />
            </button>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://i.ibb.co/39jTtVkX/Group-427320841.png" 
              alt="Design benefits illustration" 
              className="max-w-md w-full rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="w-full mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Industries We <span className="text-[#2334DE]">Serve</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              We have experience creating impactful designs for diverse sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="https://i.ibb.co/k2hdd6bV/Group-164555.png" 
                alt="Industries we serve" 
                className="max-w-md w-full mx-auto rounded-lg"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {["Healthcare", "Real Estate", "Education", "E-commerce", "Hospitality", "Finance"].map((industry, index) => (
                  <div key={index} className="bg-[#f8f9ff] p-4 rounded-lg border border-gray-100 hover:border-[#2334DE] transition-all">
                    <div className="flex items-center">
                      <div className="bg-[#2334DE] w-2 h-2 rounded-full mr-3"></div>
                      <h3 className="font-medium">{industry}</h3>
                    </div>
                  </div>
                ))}
              </div>
              <Link 
                to="/about" 
                className="inline-block mt-6 md:mt-8 bg-gradient-to-r from-[#2334DE] to-[#4a5df5] text-white py-3 px-8 rounded-lg font-medium  hover:opacity-90 transition-opacity"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-20 bg-[#2334DE] text-white">
        <div className="w-full mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Power of Professional Design
            </h2>
            <p className="text-lg opacity-90 max-w-3xl mx-auto">
              Great design is strategic communication that builds trust, enhances recognition, and drives business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Brand Recognition",
                description: "Consistent, high-quality visuals build strong brand recognition and recall.",
                image: "https://i.ibb.co/k6mx8PXN/blog-post-img.png"
              },
              {
                title: "Higher Conversions",
                description: "Well-designed graphics influence buying decisions and boost conversions.",
                image: "https://i.ibb.co/HTw7BYvB/blog-post-img-1.png"
              },
              {
                title: "Competitive Edge",
                description: "Stand out in crowded markets with distinctive, professional designs.",
                image: "https://i.ibb.co/p7Y4Pnf/blog-post-img-2.png"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm">
                <img src={item.image} alt="" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#2334DE] mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-20 bg-white">
        <div className="w-full mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <span className="text-sm bg-[#e5e5ff] text-[#2334DE] rounded px-3 py-1 inline-block mb-4">
              Ready to Begin?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Create Something <span className="text-[#2334DE]">Remarkable</span>
            </h2>
            <p className="text-gray-600 mb-6 md:mb-8">
              Our design team is ready to transform your brand visuals. Whether you need a complete rebrand or specific marketing materials, we deliver exceptional results.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="tel:+918084290803"
                className="bg-[#2334DE] hover:bg-[#1a2bb5] text-white px-8 py-3 rounded-lg font-medium transition-colors  inline-block"
              >
                Call Us Now
              </a>
              <a 
                href="https://wa.me/918084290803" 
                target="_blank" 
                rel="noopener noreferrer"
                className="border-2 border-[#2334DE] text-[#2334DE] hover:bg-[#f0f2ff] px-8 py-3 rounded-lg font-medium transition-colors inline-block"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://i.ibb.co/d4HPQ9kG/Background-Border-Shadow.png" 
              alt="Contact our design team" 
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
     

    </div>
  );
}

export default Graphic;