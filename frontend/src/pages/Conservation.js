import React, { useEffect } from "react";
import { BsTelephoneFill, BsArrowUpRight } from "react-icons/bs";
import { BiLogoTelegram } from "react-icons/bi";
import { FiMapPin } from "react-icons/fi";
import { IoMail } from "react-icons/io5";
import { FaPlay } from "react-icons/fa";
import SEOComponent from "../Components/SEOComponent";

const Conservation = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mt-[70px]  bg-gray-50 text-gray-800">
      <SEOComponent
        title="Maxify-conservation"
        description="Maxify Web Solutions offers digital marketing services in Noida and Delhi NCR. We help businesses grow with AI-powered marketing strategies."
        keywords="Home, Digital Marketing, Noida, Delhi NCR, Maxify Web Solutions"
      />

      {/* Hero Section */}
      <div className="lg:px-16 mx-auto px-4 md:px-8 py-5">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image */}
          <div className="lg:w-1/2">
            <img
              src="https://i.ibb.co/prkfT5Js/contact-us.jpg"
              alt="easy to share with others"
              className="rounded w-full transition-transform duration-300   object-cover"
            />
          </div>
          {/* Text Content */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight text-center md:text-left mb-6">
              <span className="text-blue-600">Let’s Start a Conversation</span> and Help Your Business Thrive
            </h1>
            <p className="text-base text-gray-600 mb-8 leading-relaxed text-justify">
              At Maxify Solutions, we believe that great partnerships start with a simple conversation. Whether you’re ready to elevate your digital presence, optimize your website, or launch a targeted marketing campaign, we’re here to assist you every step of the way.
            </p>
            <div className="flex flex-col lg:flex-row justify-center md:justify-start gap-6">
              <a
                href="tel:+91 8084290803"
                className="flex items-center  whitespace-nowrap gap-3 text-lg text-gray-700 transition-colors hover:text-blue-600"
              >
                <span className="bg-blue-100 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center flex-shrink-0">
                  <BsTelephoneFill className="text-xl" />
                </span>
                +91 8084290803
              </a>
              <p className="flex items-center gap-3 text-lg text-gray-700">
                <span className="bg-blue-100 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center flex-shrink-0">
                  <BiLogoTelegram className="text-xl" />
                </span>
                support@maxifysolution.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Maxify Solutions Section */}
      <div className="py-5 bg-white">
  <div className="lg:px-16 mx-auto px-4 md:px-8">
    {/* Heading */}
    <h2 className="text-center text-blue-600 text-3xl md:text-4xl font-bold mb-5">
      Why Reach Out to <span className="text-purple-600">Maxify Solutions?</span>
    </h2>

    {/* Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          title: "Customized Solutions",
          text: "We take the time to understand your unique challenges and goals. Our experts will create customized strategies that deliver measurable results.",
        },
        {
          title: "Expert Guidance",
          text: "Maxify Solutions is a leader in digital marketing and web development. Our team of seasoned professionals provides expert guidance to help you succeed online.",
        },
        {
          title: "Quick Communication",
          text: "We value your time and ensure quick responses to your queries, giving you the support you need, when you need it.",
        },
      ].map((card, index) => (
        <div
          key={index}
          className="relative group p-8 rounded-xl border border-gray-200 shadow-md hover:shadow-xl overflow-hidden transition duration-300"
        >
          {/* Top Icon Badge */}
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-bl-3xl rounded-tr-lg flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300">
            <BsArrowUpRight className="text-white text-xl" />
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-bold text-center mb-4 text-gray-800 relative z-10 group-hover:text-white transition">
            {card.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-center relative z-10 group-hover:text-white transition">
            {card.text}
          </p>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-0 group-hover:scale-100 transition-transform duration-500 z-0"></div>
        </div>
      ))}
    </div>
  </div>
</div>


      {/* Detailed Solutions Section */}
      <div className="py-5">
        <div className="lg:px-16 mx-auto px-4 md:px-8">
          {/* Solution 1 */}
          <div className="grid md:grid-cols-2 gap-16 items-center ">
            <div>
              <h3 className="text-3xl md:text-5xl font-bold mb-4">
                Customized Solutions for Every Business
              </h3>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed text-justify">
                At Maxify Solutions, we take the time to understand your unique challenges and goals. Our team of experts will work closely with you to create customized strategies that deliver measurable results. Reach Us today to discover how we can tailor our services to meet your specific needs.
              </p>
              <a href="tel:+918084290803" target="blank" rel="noopener noreferrer">
                <button
                  className="mt-8 py-3 px-8 rounded text-white bg-black hover:bg-white hover:text-black border-2 border-black transition-all duration-300"
                >
                  Schedule Call
                </button>
              </a>
            </div>
            <div className="relative flex justify-center">
              <img
                src="https://i.ibb.co/HLf3rLHY/Group-427320839.png"
                alt="Top 5 web development company in noida"
                className="w-full md:w-[80%] rounded-xl shadow-2xl"
              />
            </div>
          </div>

          {/* Solution 2 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative flex justify-center ">
              <img
                src="https://i.ibb.co/yBMV3XM4/Group-427320840.png"
                alt="Affordable Website development company"
                className="w-full md:w-[80%] rounded-xl shadow-2xl"
              />
            </div>
            <div className="md:order-1">
              <h3 className="text-3xl md:text-5xl font-bold mb-4">
                Expert Guidance from Industry Leaders
              </h3>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed text-justify">
                Maxify Solutions has established itself as a leader in the digital marketing and web development industry. Our team of seasoned professionals is here to provide you with the expert guidance you need to succeed online.
              </p>
              <a href="tel:+918084290803" target="blank" rel="noopener noreferrer">
                <button
                  className="mt-8 py-3 px-8 rounded text-white bg-black hover:bg-white hover:text-black border-2 border-black transition-all duration-300"
                >
                  Schedule Call
                </button>
              </a>
            </div>
          </div>

          {/* Solution 3 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-5xl font-bold mb-4">
                Quick and Easy Communication
              </h3>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed text-justify">
                We value your time and understand the importance of quick and efficient communication. That’s why we’ve made it easy for you to Email Us or Send Your Enquiry through our user-friendly contact form.
              </p>
              <a href="tel:+918084290803" target="blank" rel="noopener noreferrer">
                <button
                  className="mt-8 py-3 px-8 rounded text-white bg-black hover:bg-white hover:text-black border-2 border-black transition-all duration-300"
                >
                  Schedule Call
                </button>
              </a>
            </div>
            <div className="relative flex justify-center">
              <img
                src="https://i.ibb.co/qtJmP7K/Group-427320841.png"
                alt="low cost web development company in delhi"
                className="w-full md:w-[80%] rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section with Gradient */}
      <section className="bg-gradient-to-r from-[#e5e5ff] to-[#edd6fb] py-5">
        <div className="lg:px-16 mx-auto px-4 md:px-8 ">
          {/* Phone */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h3 className="text-3xl md:text-5xl font-bold text-blue-600 mb-4">
                Contact Us via Phone
              </h3>
              <p className="text-gray-700 leading-relaxed text-justify mb-8">
                Prefer to speak with us directly? Give us a call, and one of our helpful staff members will be pleased to help you. We’re here to answer your questions, discuss your project, and help you explore the best solutions for your business.
              </p>
              <a href="tel:+918084290803" target="blank" rel="noopener noreferrer">
                <button className="relative pl-12 pr-6 py-3 rounded-full text-white bg-gradient-to-r from-blue-600 to-purple-500 shadow-lg">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full flex justify-center items-center bg-white text-blue-600">
                    <BsTelephoneFill className="text-xl" />
                  </span>
                  +91 8084290803
                </button>
              </a>
            </div>
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="p-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-500">
                <img
                  src="https://i.ibb.co/fVr2ZDHb/image-311.png"
                  alt="best customer support for beginners"
                  className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 py-3 flex justify-center lg:justify-start">
              <div className="p-1 rounded-full border-r-4 border-blue-600">
                <img
                  src="https://i.ibb.co/GyvzPZS/image-8.png"
                  alt="custom web solutions"
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2 text-center lg:text-left">
              <h3 className="text-3xl md:text-5xl font-bold text-blue-600 mb-4">
                Email Us for Detailed Inquiries
              </h3>
              <p className="text-gray-700 leading-relaxed text-justify mb-8">
                Please email us if you have more specific questions or would rather communicate by letter. Whether you have questions about our services, need a quote, or want to discuss a potential collaboration, our team is ready to provide you with the information you need.
              </p>
              <button className="relative pl-12 pr-6 py-3 rounded-full text-white bg-gradient-to-r from-blue-600 to-purple-500 shadow-lg">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full flex justify-center items-center bg-white text-blue-600">
                  <IoMail className="text-xl" />
                </span>
                support@maxifysolution.com
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Online Enquiry Section */}
      <div className="lg:px-16 mx-auto px-4 md:px-8 py-5">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2">
            <img
              src="https://i.ibb.co/kVxVFcMZ/Group.png"
              alt="technical support for web development services"
              className="w-full rounded-xl shadow-2xl"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-blue-600 mb-4">
              Send Your Enquiry Online
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Our online contact form is a convenient way to Send Your Enquiry directly to us. Simply fill out the form with your details, and we’ll get back to you as soon as possible. Whether you’re interested in Website Development, SEO, or PPC Ads, we’re here to help.
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="lg:px-16 mx-auto px-4 md:px-8 pb-2">
        <div className="bg-white px-5 rounded-xl  grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side: Video Preview */}
          <div className="relative w-full h-80 rounded-lg overflow-hidden group">
            <img
              src="https://i.ibb.co/Df4tzfmw/contact-us.jpg"
              alt="quality check list"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            
          </div>

          {/* Right Side: Form */}
          <div className="p-4">
            <h2 className="text-2xl font-semibold text-blue-600 mb-6">
              Get In Touch
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-4 bg-gray-100 rounded-lg outline-none border-2 border-transparent focus:border-blue-600 transition-colors"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-4 bg-gray-100 rounded-lg outline-none border-2 border-transparent focus:border-blue-600 transition-colors"
              />
              <textarea
                placeholder="Write Message . . ."
                className="w-full p-4 bg-gray-100 rounded-lg outline-none border-2 border-transparent focus:border-blue-600 transition-colors"
                rows="4"
              ></textarea>
            </div>
            <div className="flex items-center space-x-4 mt-6">
              <button className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                SEND MESSAGE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Commitment Section */}
      <div className="py-5">
        <div className="lg:px-16 mx-auto px-4 md:px-8">
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://i.ibb.co/Y7tCCsq2/our-commitment.png"
              alt="our commitment"
              className="w-full h-auto"
            />
            <div className="lg:absolute lg:right-0 lg:bottom-0 p-8 sm:w-full lg:w-2/3 xl:w-1/2 bg-gradient-to-tl to-[#430243] from-black text-white rounded-tr-none rounded-br-2xl rounded-bl-none rounded-tl-2xl">
              <h3 className="text-2xl font-bold mb-4">
                Our Commitment to You: Excellence in Every Interaction
              </h3>
              <p className="text-sm text-justify">
                At Maxify Solutions, our commitment to excellence extends beyond the services we offer. Our goal is to deliver outstanding customer service at every point of contact. When you Contact Us, you can expect:
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-5">
            {/* Commitment Card 1 */}
            <div className="bg-white p-6 rounded-lg shadow-xl text-center flex flex-col items-center">
              <img
                src="https://i.ibb.co/HphbQs0K/blog-post-img.png"
                alt="chat gpt for quick service"
                className="rounded-t-lg object-cover w-full mb-4"
              />
              <h3 className="text-lg font-bold mb-3">Prompt Responses</h3>
              <p className="text-sm text-gray-600">
                We know your time is valuable. So we make it a priority to respond to your inquiries quickly and efficiently.
              </p>
            </div>
            {/* Commitment Card 2 */}
            <div className="bg-white p-6 rounded-lg shadow-xl text-center flex flex-col items-center">
              <img
                src="https://i.ibb.co/vvcqrsCh/blog-post-img-1.png"
                alt="teamwork for project"
                className="rounded-t-lg object-cover w-full mb-4"
              />
              <h3 className="text-lg font-bold mb-3">Clear Communication</h3>
              <p className="text-sm text-gray-600">
                We’re here to make your experience as seamless as possible. We’ll provide clear, straightforward answers to your questions and keep you informed every step of the way.
              </p>
            </div>
            {/* Commitment Card 3 */}
            <div className="bg-white p-6 rounded-lg shadow-xl text-center flex flex-col items-center">
              <img
                src="https://i.ibb.co/JFysBHRk/blog-post-img-2.png"
                alt="teamwork for project"
                className="rounded-t-lg object-cover w-full mb-4"
              />
              <h3 className="text-lg font-bold mb-3">Dedicated Support</h3>
              <p className="text-sm text-gray-600">
                Our team is passionate about helping your business succeed. When you reach us, you’ll be connected with professionals dedicated to understanding your needs and delivering the best possible solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gray-100 py-5">
        <div className="lg:px-16 mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Take the Next Step?{" "}
            <span className="text-blue-600">Contact Us Today!</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-3xl mx-auto">
            One step will get you started on the path to digital success. Reach out today, and let’s start working together to create a powerful online presence for your business. Whether you’re just starting out or looking to take your existing digital strategy to the next level, Maxify Solutions is here to help.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Conservation;