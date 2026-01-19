
import React, { useEffect, useState } from "react";
import { GoArrowRight } from "react-icons/go";
import { MdNoiseAware } from "react-icons/md";
import { BsGraphUpArrow } from "react-icons/bs";
import { TbCirclesRelation } from "react-icons/tb";
import { GoPlusCircle } from "react-icons/go";
import { FiMinusCircle } from "react-icons/fi";
import { FaCheckCircle } from "react-icons/fa";
import { IoPricetagsOutline } from "react-icons/io5";
import { FaPlus, FaMinus, FaAward } from "react-icons/fa";
import { Link } from "react-router-dom";
import PricingCard from "../Components/PricingCard";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay"; // You may need this for the autoplay feature
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";

const plans = [
  {
    title: "Experienced Team",
    description:
      "Our team of SMO experts has years of experience in the industry, working with a diverse range of clients across various sectors. We stay up to date on the newest social media trends and analytics to keep your brand ahead of the competition.",
  },
  {
    title: "Customized Solutions",
    description:
      "We understand that every business is unique. That’s why we offer customized SMO solutions that cater to your specific needs and objectives. Whether you’re a small business or a large enterprise, we have the expertise to help you succeed.",
  },
  {
    title: "Proven Track Record",
    description:
      "Our proven track record speaks for itself. We have supported numerous companies in India and beyond in achieving their social media goals, resulting in increased traffic, higher engagement, and improved ROI.",
  },
  {
    title: "Testing and Quality Assurance",
    description:
      "We offer affordable SMO packages that deliver value for money. Our transparent pricing ensures you know exactly what you’re paying for, with no hidden costs or surprises.",
  },
];
const SMO = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleAccordion = (index) => {
    setOpenItem(openItem === index ? null : index);
  };
  const [hoveredStep, setHoveredStep] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="mt-[60px] ">
      


      <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 to-white ">
  {/* Background pattern */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0  bg-repeat"></div>
  </div>

  <div className="lg:w-[90%]  lg:mt-8 sm:mt-2  mx-auto px-4 sm:px-6 lg:px-4 py-8  ">
    <div className="flex flex-col lg:flex-row items-center gap-12">
      {/* Left Side - Content */}
      <div className="lg:w-1/2 text-center lg:text-left z-10">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black leading-tight mb-6">
          Elevate Your Online Presence <br />
          <span className="text-blue-500">With SMO Services In India</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-black mb-8 max-w-2xl mx-auto lg:mx-0">
         In today’s digital age, where social media platforms have become the
          epicenter of communication, marketing, and customer engagement, Social
          Media Optimization (SMO) plays a crucial role in enhancing your
          brand's online visibility and reputation. At Maxify Web Solutions, we
          specialize in providing top-notch SMO services in India, helping
          businesses harness the power of social media to drive growth and
          success.
        </p>
        
        <div className="flex flex-col lg:flex-row gap-4 sm:justify-center lg:justify-start">
  {/* WhatsApp Button */}
  <a
    href="https://wa.me/918084290803"
    target="_blank"
    rel="noopener noreferrer"
    className="px-8 py-3 bg-white text-blue-800 font-semibold rounded-full shadow-lg hover:bg-blue-100 hover:shadow-xl transition-all duration-300 flex items-center justify-center"
  >
    Get Started
    <svg
      className="w-5 h-5 ml-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14 5l7 7m0 0l-7 7m7-7H3"
      />
    </svg>
  </a>

  {/* Services Button */}
  <Link
    to="/services"
    className="px-8 py-3 border-2 bg-blue-600 hover:border-blue-700 text-white font-semibold rounded-full hover:bg-white hover:text-blue-800 transition-all duration-300 text-center"
  >
    Our Services
  </Link>
</div>

      </div>

      {/* Right Side - Image */}
      <div className="lg:w-1/2 z-10 mt-12 lg:mt-0">
  <div className="relative">
    <img 
      src="https://i.ibb.co/Tx4JjdhP/smo.jpg" 
      alt="Social Media Optimization Services" 
      className="
        w-full 
        
        lg:h-auto   /* 👈 On large screens keep natural height */
        max-w-xl 
        mx-auto 
        object-contain 
        rounded-lg 
        shadow-2xl 
        transform 
        hover:scale-105 
        transition-transform 
        duration-500
      "
    />
    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
    <div className="absolute -top-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
  </div>
</div>

    </div>
  </div>

  
</div>


      {/* 2nd section */}
      <div class="p-6 flex flex-col items-center max-w-[1200px] mx-auto text-center mt-10">
        <span class="bg-[#e7effe] px-2 py-0 text-[#1351d8] rounded mb-3">
          Latest Service
        </span>
        <h3 class="sm:text-3xl md:text-5xl font-bold mb-4 mt-4">
          Why SMO Is Essential For Your{" "}
          <span class="text-[#1351d8] border-[2px] px-5 border-[#1351d8] rounded-full">
            Business
          </span>
        </h3>
        <p class="sm:text-lg md:text-xl mb-6 text-[#1351d8]">
          Social Media Optimization is the process of optimizing your social
          media profiles and content to increase brand awareness, attract more
          visitors, and engage with your target audience effectively. Unlike
          traditional marketing, SMO leverages the viral nature of social media
          platforms to spread your brand message quickly and efficiently.
        </p>
        <h2 class="sm:text-2xl md:text-4xl font-bold mb-2 mt-4 border-[2px] px-6 py-2 border-[#1351d8] rounded-full text-[#1351d8]">
          Key Benefits Of SMO:
        </h2>
      </div>
      {/* section 3 */}
      <div class="lg:px-8 sm:px-0  bg-[#f4f7fb]">
        <div className=" grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-4 gap-6 p-6 rounded-2xl  ">
               <div class="flex flex-col items-center text-center p-6  bg-white rounded-xl shadow-sm transition-transform duration-300 hover:scale-105 hover:shadow-lg">
    <div class="h-16 w-16 rounded-full bg-[#e7eefe] flex items-center justify-center mb-4">
      <img src="https://i.ibb.co/TBtNJFRm/Icon-2.png" alt="Brand Awareness Icon" class="h-10 w-10 object-contain" />
    </div>
    <h4 class="text-lg font-bold text-gray-800 mb-2">Enhanced Brand Awareness</h4>
    <p class="text-sm text-gray-600">
      SMO helps create a strong online presence, making your brand more recognizable and trustworthy.
    </p>
  </div>

  <div class="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm transition-transform duration-300 hover:scale-105 hover:shadow-lg">
    <div class="h-16 w-16 rounded-full bg-[#e7eefe] flex items-center justify-center mb-4">
      <img src="https://i.ibb.co/XZHLGHyN/Icon-1.png" alt="Traffic Icon" class="h-10 w-10 object-contain" />
    </div>
    <h4 class="text-lg font-bold text-gray-800 mb-2">Increased Traffic</h4>
    <p class="text-sm text-gray-600">
      By optimizing social media profiles and content, SMO drives more traffic to your website, improving search engine rankings.
    </p>
  </div>

  <div class="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm transition-transform duration-300 hover:scale-105 hover:shadow-lg">
    <div class="h-16 w-16 rounded-full bg-[#e7eefe] flex items-center justify-center mb-4">
      <img src="https://i.ibb.co/r2YmRH1J/Overlay-1.png" alt="Engagement Icon" class="h-10 w-10 object-contain" />
    </div>
    <h4 class="text-lg font-bold text-gray-800 mb-2">Better Engagement</h4>
    <p class="text-sm text-gray-600">
      SMO enables you to connect with your audience on a personal level, fostering loyalty and long-term relationships.
    </p>
  </div>

  <div class="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm transition-transform duration-300 hover:scale-105 hover:shadow-lg">
    <div class="h-16 w-16 rounded-full bg-[#e7eefe] flex items-center justify-center mb-4">
      <img src="https://i.ibb.co/XZHLGHyN/Icon-1.png" alt="Marketing Icon" class="h-10 w-10 object-contain" />
    </div>
    <h4 class="text-lg font-bold text-gray-800 mb-2">Cost-Effective Marketing</h4>
    <p class="text-sm text-gray-600">
      SMO is a budget-friendly strategy that delivers high returns on investment by reaching a larger audience with minimal costs.
    </p>
  </div>

        </div>
  
</div>

      {/* section 4 */}
      <section class="flex flex-col md:flex-row bg-white p-6 md:p-12 items-center md:items-stretch gap-10">
  <div class="md:w-1/2 flex flex-col justify-center space-y-6">
    <div>
      <span class="inline-block bg-blue-100 text-[#2334DE] font-semibold py-1 px-3 mb-4 rounded-lg">
        About Us
      </span>
      <h3 class="text-3xl md:text-5xl font-semibold text-gray-900 leading-snug">
        Our SMO <br />
        Services
        <span class="text-[#2334DE] border-2 border-[#2334DE] px-4 rounded-full">
          in India
        </span>
      </h3>
      <p class="text-gray-600 mt-5 text-justify">
        At Maxify Solution, we offer a comprehensive range of SMO services
        tailored to meet the unique needs of your business. Our team of
        professionals uses modern technologies and strategies to improve
        your social media presence, providing maximum visibility and
        conversation.
      </p>
    </div>

    <a href="https://wa.me/918084290803" target="_blank" rel="noopener noreferrer" class="mt-4">
      <button class="inline-flex items-center bg-transparent text-[#2334DE] border border-[#2334DE] py-2 px-6 rounded-full hover:bg-[#2334DE] hover:text-white transition-all">
        Read More
        <span class="ml-2">→</span>
      </button>
    </a>
  </div>

  <div class="md:w-1/2 grid grid-cols-2 gap-4">
    

    <div class="col-span-1 relative">
      <img src="https://i.ibb.co/Ng84Zt9X/about-three-2-png.png" alt="social media optimization" class="w-full h-full object-cover rounded-lg shadow-md" />
    </div>

    <div class="col-span-1 relative">
      <img src="https://i.ibb.co/LXdf88g3/about-three-3-png.png" alt="social media marketing" class="w-full h-full object-cover rounded-lg shadow-md" />
    </div>
  </div>
</section>




      {/* section 5 */}
      <div className="bg-[#f4f7fb] relative max-h-fit">
        <div className="absolute top-1/2 left-[10%] transform -translate-y-1/2 z-10 hidden md:block">
          <FaArrowAltCircleLeft className="text-[#2334DE] cursor-pointer swiper-button-prev" />
        </div>
        <div className="absolute top-1/2 right-[10%] transform -translate-y-1/2 z-10 hidden md:block">
          <FaArrowAltCircleRight className="text-[#2334DE] cursor-pointer swiper-button-next" />
        </div>
        <Swiper
          pagination={{ clickable: true }}
          modules={[Navigation]}
          onDurationChange={0}
          speed={500}
          autoplay={true}
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
        >
          {/* Left Side Slide */}
          <SwiperSlide>
            <div className="flex flex-col md:flex-row bg-[#f4f7fb] lg:px-[150px]">
              {/* Left Side Content */}
              <div className="w-full md:w-1/2 p-6">
                <button className="bg-blue-100 text-[#2334DE] text-sm px-2 py-1 rounded-md mb-4">
                  Ask Question
                </button>
                <h3 className="text-3xl lg:text-5xl font-bold mt-4 mb-4">
                  Social Media <br /> Profile{" "}
                  <span className="text-[#2334DE]">Optimization</span>
                </h3>
                <p className="text-gray-600 mt-4 text-justify">
                  Your social media profiles are the first impression potential
                  customers have of your brand. We optimize your profiles on
                  platforms like Facebook, Instagram, Twitter, LinkedIn, and
                  more, ensuring they are complete, professional, and aligned
                  with your brand identity.
                </p>
                
              </div>

              {/* Right Side Accordion */}
              <div className="w-full md:w-1/2 p-6 my-auto">
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(1)}
                  >
                    <h2 className="text-base md:text-lg font-semibold">
                      Keyword Integration:
                    </h2>
                    {openItem === 1 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 1
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 1 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        At Maxify Web Solutions, we optimize your website for
                        search engines through strategic keyword integration.
                        Our experts identify relevant keywords and incorporate
                        them into your website's content, meta tags, and
                        headings.
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Accordion Items */}
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(2)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      How Do You Manage Consulting Effectively?
                    </h2>
                    {openItem === 2 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 2
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 2 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        Maxify Web Solutions' consulting management system
                        streamlines your digital projects through efficient
                        client communication, project planning, and time
                        management.
                      </div>
                    )}
                  </div>
                </div>

                <div className="py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(3)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Bio And Description:
                    </h2>
                    {openItem === 3 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 3
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 3 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        Maxify Web Solutions Pvt Ltd is a leading digital agency
                        providing end-to-end solutions to propel your business
                        online. We empower your brand to thrive in the digital
                        landscape.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col md:flex-row bg-[#f4f7fb] lg:px-[150px]">
              {/* Left Side Content */}
              <div className="w-full md:w-1/2 p-6">
                <button className="bg-blue-100 text-[#2334DE] text-sm px-2 py-1 rounded-md mb-4">
                  Ask Question
                </button>
                <h3 className="text-3xl lg:text-5xl font-bold mt-4 mb-4">
                  Custom Content: Creation{" "}
                  <span className="text-[#2334DE]">Optimization</span>
                </h3>
                <p className="text-gray-600 mt-4 text-justify">
                  Content is king in the world of social media. Our creative
                  skills generate required and shareable content that connects
                  with your audience and promotes your business.
                </p>
                
              </div>

              {/* Right Side Accordion */}
              <div className="w-full md:w-1/2 p-6 my-auto">
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(1)}
                  >
                    <h2 className="text-base md:text-lg font-semibold">
                      Custom Content:
                    </h2>
                    {openItem === 1 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 1
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 1 && (
                      <li className="text-gray-600 text-sm md:text-base">
                        Our team crafts compelling content tailored to your
                        audience's needs. At Maxify Web Solutions, we help tell
                        your brand story through customized content solutions.
                      </li>
                    )}
                  </div>
                </div>

                {/* Additional Accordion Items */}
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(2)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Content Scheduling:
                    </h2>
                    {openItem === 2 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 2
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 2 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        Maxify Web Solutions' content calendar helps you
                        organize your content strategy. We schedule and
                        regularly update your content to keep your audience
                        engaged.
                      </div>
                    )}
                  </div>
                </div>

                <div className="py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(3)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Hashtag Strategy:
                    </h2>
                    {openItem === 3 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 3
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 3 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        Amplify your social media presence with our hashtag
                        strategy. We identify relevant hashtags and integrate
                        them into your posts to maximize visibility.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col md:flex-row bg-[#f4f7fb] lg:px-[150px]">
              {/* Left Side Content */}
              <div className="w-full md:w-1/2 p-6">
                <button className="bg-blue-100 text-[#2334DE] text-sm px-2 py-1 rounded-md mb-4">
                  Ask Question
                </button>
                <h3 className="text-3xl lg:text-5xl font-bold mt-4 mb-4">
                  Social Media Campaign{" "}
                  <span className="text-[#2334DE]">Management</span>
                </h3>
                <p className="text-gray-600 mt-4 text-justify">
                  Effective social media campaigns can drive significant traffic
                  and engagement. We create and manage specific promotions that
                  meet up with your business goals and produce measurable
                  outcomes.
                </p>
                
              </div>

              {/* Right Side Accordion */}
              <div className="w-full md:w-1/2 p-6 my-auto">
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(1)}
                  >
                    <h2 className="text-base md:text-lg font-semibold">
                      Campaign Strategy:
                    </h2>
                    {openItem === 1 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 1
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 1 && (
                      <li className="text-gray-600 text-sm md:text-base">
                        Our campaign strategy is centered on providing
                        data-driven, effective digital marketing solutions that
                        are customized to meet your particular business
                        objectives. To increase reach and brand visibility, we
                        combine site development, app design, graphic design,
                        and SEO best practices with targeted ad campaigns and
                        engaging content creation. By analyzing customer
                        preferences and market trends, we develop strategies
                        that boost engagement, produce results, and guarantee a
                        strong online presence—all of which help your company
                        expand in the competitive digital market of today.
                      </li>
                    )}
                  </div>
                </div>

                {/* Additional Accordion Items */}
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(2)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Ad Management:
                    </h2>
                    {openItem === 2 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 2
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 2 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        To optimize your digital reach and return on investment,
                        Maxify Web Solutions PVT. LTD. provides full-service ad
                        management services. Our team creates targeted
                        advertising campaigns on Google, Facebook, Instagram,
                        and other platforms by utilizing data-driven tactics and
                        creative optimization. To make sure your advertisements
                        reach the appropriate people and generate significant
                        engagement for your company, we take care of everything
                        from setup and audience targeting to continuous
                        management and performance analysis.
                      </div>
                    )}
                  </div>
                </div>

                <div className="py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(3)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Performance Tracking:
                    </h2>
                    {openItem === 3 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 3
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 3 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        At Maxify Web Solutions, we think that results should be
                        based on data. Using our performance tracking tools, you
                        can keep an eye on the status of your project in real
                        time, guaranteeing accountability, openness, and
                        provable progress. We keep you updated at every stage,
                        from digital marketing measurements to website
                        analytics, assisting you in optimizing strategies and
                        maximizing impact.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col md:flex-row bg-[#f4f7fb] lg:px-[150px]">
              {/* Left Side Content */}
              <div className="w-full md:w-1/2 p-6">
                <button className="bg-blue-100 text-[#2334DE] text-sm px-2 py-1 rounded-md mb-4">
                  Ask Question
                </button>
                <h3 className="text-3xl lg:text-5xl font-bold mt-4 mb-4">
                  Community Building and
                  <span className="text-[#2334DE]">Engagement</span>
                </h3>
                <p className="text-gray-600 mt-4 text-justify">
                  Building a loyal community around your brand is key to
                  long-term success. We help you foster meaningful relationships
                  with your audience through active engagement and interaction.
                </p>
                
              </div>

              {/* Right Side Accordion */}
              <div className="w-full md:w-1/2 p-6 my-auto">
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(1)}
                  >
                    <h2 className="text-base md:text-lg font-semibold">
                      Audience Interaction:
                    </h2>
                    {openItem === 1 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 1
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 1 && (
                      <li className="text-gray-600 text-sm md:text-base">
                        At Maxify Web Solutions, we foster meaningful
                        interactions with your audience and address their
                        queries promptly. Our customer support solutions
                        prioritize your needs.
                      </li>
                    )}
                  </div>
                </div>

                {/* Additional Accordion Items */}
                <div className="border-b border-gray-200 py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(2)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Community Growth:
                    </h2>
                    {openItem === 2 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 2
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 2 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        We nurture community growth through engaging content,
                        events, and campaigns. Maxify Web Solutions helps you
                        build a loyal following and expand your online presence.
                      </div>
                    )}
                  </div>
                </div>

                <div className="py-4 transition duration-300 ease-in-out bg-white mt-4 px-2 rounded-md">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(3)}
                  >
                    <h2 className="sm:text-base md:text-lg font-semibold">
                      Influencer Collaboration:
                    </h2>
                    {openItem === 3 ? (
                      <FiMinusCircle className="text-blue-500" />
                    ) : (
                      <GoPlusCircle />
                    )}
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItem === 3
                        ? "max-h-screen bg-white p-4 rounded-lg mt-2"
                        : "max-h-0"
                    }`}
                  >
                    {openItem === 3 && (
                      <div className="text-gray-600 text-sm md:text-base">
                        Partner with influential voices in your industry through
                        our strategic collaborations. Maxify Web Solutions
                        identifies and connects you with relevant influencers to
                        elevate your brand.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* section 6 */}
      <div class="flex flex-col md:flex-row items-center justify-between p-6 md:p-12 max-w-[1400px] mx-auto bg-blue-50 rounded-xl shadow-lg">
  <div class="md:w-1/2 w-full flex flex-col justify-center  md:pr-12">
    <span class="inline-block bg-blue-50 text-blue-700 font-semibold text-sm py-1 px-4 rounded-full uppercase tracking-wide">
      Why Choose Us
    </span>
    <h3 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mt-2">
      For SMO Services <span class="text-blue-600">in India?</span>
    </h3>
    
    <ul class="space-y-6 py-6">
      <li class="flex items-start group">
        <div class="flex-shrink-0 mt-1">
          <svg class="w-6 h-6 text-blue-600 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
        <div class="ml-4">
          <h4 class="text-lg font-semibold text-gray-800 transition-colors duration-300 group-hover:text-blue-600">Enhanced Brand Awareness</h4>
          <p class="text-sm text-gray-600 mt-1">
            We help in creating a strong online presence, making your brand more recognizable and trustworthy through strategic social media campaigns.
          </p>
        </div>
      </li>
      
      <li class="flex items-start group">
        <div class="flex-shrink-0 mt-1">
          <svg class="w-6 h-6 text-blue-600 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
        <div class="ml-4">
          <h4 class="text-lg font-semibold text-gray-800 transition-colors duration-300 group-hover:text-blue-600">Increased Website Traffic</h4>
          <p class="text-sm text-gray-600 mt-1">
            Our optimization strategies are designed to drive more qualified traffic to your site, leading to improved search engine rankings and conversions.
          </p>
        </div>
      </li>
      
      <li class="flex items-start group">
        <div class="flex-shrink-0 mt-1">
          <svg class="w-6 h-6 text-blue-600 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
        <div class="ml-4">
          <h4 class="text-lg font-semibold text-gray-800 transition-colors duration-300 group-hover:text-blue-600">Better Audience Engagement</h4>
          <p class="text-sm text-gray-600 mt-1">
            We help you connect with your audience on a personal level, fostering loyalty and long-term relationships through meaningful interactions.
          </p>
        </div>
      </li>
    </ul>
    
    <a href="https://wa.me/918084290803" target="_blank" rel="noopener noreferrer" class="mt-4">
      <button class="flex items-center space-x-2 px-8 py-3 font-semibold text-blue-700 bg-blue-100 rounded-full transition-colors duration-300 hover:bg-blue-200">
        <span>Learn More</span>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
        </svg>
      </button>
    </a>
  </div>
  
  <div class="md:w-1/2 w-full flex justify-center mt-8 md:mt-0 md:pl-12">
    <img
      alt="social media for brand awareness"
      src="https://i.ibb.co/PZqV2181/partnering-education-webdevelopment.jpg"
      class="rounded-xl shadow-2xl object-cover w-full h-auto max-h-[500px]"
    />
  </div>
</div>
      {/* price section  */}
      <section class="bg-white pb-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto text-center mb-12">
    <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
      <span class="inline-block bg-blue-100 text-blue-700 py-2 px-6 rounded-full tracking-wide uppercase text-sm font-semibold">
        SMO Packages
      </span>
    </h2>
    <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
      Choose a plan that fits your business needs and start growing your social media presence today.
    </p>
  </div>
  
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
    <div class="bg-gray-50 rounded-2xl p-8 flex flex-col items-center border-2 border-gray-100 transition-all duration-300 hover:border-blue-500 hover:shadow-xl">
      <h3 class="text-3xl font-bold text-gray-900 mb-2">Basic</h3>
      <div class="mt-4 mb-6">
        <span class="text-4xl font-extrabold text-gray-900">RS 19,999</span>
        <span class="text-gray-500"> / $249</span>
      </div>
      <ul class="text-left text-gray-600 space-y-3">
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>2 Social Media Accounts (FB & IG)</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>3 Posts per Week</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>Hashtag Research & Content Strategy</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>Page Optimization & Monitoring</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>Facebook & Instagram Management</span>
        </li>
      </ul>
      <a href="#" class="mt-8 w-full py-3 px-6 text-center font-bold text-lg rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300">
        Choose Plan
      </a>
    </div>

    <div class="bg-blue-600 rounded-2xl p-8 flex flex-col items-center border-2 border-blue-600 text-white shadow-2xl scale-105">
      <h3 class="text-3xl font-bold mb-2">Advanced</h3>
      <div class="mt-4 mb-6">
        <span class="text-4xl font-extrabold">RS 29,999</span>
        <span class="text-blue-200"> / $379</span>
      </div>
      <ul class="text-left space-y-3">
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>3 Social Media Accounts</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>6 Posts per Week</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>Facebook Stories & IGTV Uploads</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>Video Posting & Engagement Strategy</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>All Basic Plan Features</span>
        </li>
      </ul>
      <a href="#" class="mt-8 w-full py-3 px-6 text-center font-bold text-lg rounded-full text-blue-600 bg-white hover:bg-gray-100 transition-colors duration-300">
        Get Started
      </a>
    </div>

    <div class="bg-gray-50 rounded-2xl p-8 flex flex-col items-center border-2 border-gray-100 transition-all duration-300 hover:border-blue-500 hover:shadow-xl">
      <h3 class="text-3xl font-bold text-gray-900 mb-2">Enterpriser</h3>
      <div class="mt-4 mb-6">
        <span class="text-4xl font-extrabold text-gray-900">RS 39,999</span>
        <span class="text-gray-500"> / $499</span>
      </div>
      <ul class="text-left text-gray-600 space-y-3">
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>6 Social Media Accounts</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>10 Posts per Week</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>LinkedIn Management & Keyword Research</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>Group Sharing & Full Engagement Strategy</span>
        </li>
        <li class="flex items-center space-x-3">
          <svg class="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
          </svg>
          <span>All Advanced Plan Features</span>
        </li>
      </ul>
      <a href="#" class="mt-8 w-full py-3 px-6 text-center font-bold text-lg rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300">
        Choose Plan
      </a>
    </div>
  </div>
</section>

      {/* Section * */}
      <div class="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto text-center">
    <span class="inline-block px-4 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full mb-4">
      In the Digital Age
    </span>
    <h3 class="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900">
      Having a strong social media presence is <br class="hidden md:block" />
      <span class="text-blue-600">no longer optional</span>
    </h3>
  </div>

  <div class="mt-12 lg:px-8 sm:px-0 mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    <div class="order-2 md:order-1 flex justify-center">
      <img
        src="https://i.ibb.co/ymbZPXMw/Image-13.png"
        alt="digital marketing professional team"
        class="rounded-xl shadow-2xl object-cover w-full h-auto max-h-[500px]"
      />
    </div>

    <div class="order-1 md:order-2 bg-white p-8 rounded-xl shadow-lg transition-transform duration-300 ">
      <p class="text-lg text-gray-700 leading-relaxed text-center md:text-left">
        It’s essential. As a leading **SMO services company** in India, Maxify Web Solution is committed to helping you build and maintain a powerful online presence that drives growth and success. Whether you’re looking to enhance your brand awareness, engage with your audience, or increase website traffic, our expert team is here to help.
      </p>
      
      <div class="mt-8 text-center md:text-left">
        <a
          href="#"
          class="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-white bg-blue-600 border border-transparent rounded-full hover:bg-blue-700 transition-colors duration-300"
        >
          Get Started
        </a>
      </div>
    </div>
  </div>

  <div class="mt-12 px-8 bg-blue-600 text-white text-center py-8  rounded-xl shadow-xl">
    <p class="text-xl md:text-2xl font-semibold max-w-3xl mx-auto leading-relaxed">
      Contact us today to learn more about our SMO services and how we can help your business thrive in the competitive digital landscape.
    </p>
  </div>
</div>
    </div>
  );
};

export default SMO;
