import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoPlayOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";
import { BiSolidCalendarStar } from "react-icons/bi";
import { GiHiveMind } from "react-icons/gi";
import { FaPlay } from "react-icons/fa";
import { BsPersonHearts } from "react-icons/bs";
import { Swiper, SwiperSlide } from "swiper/react";
import { GoArrowRight } from "react-icons/go";
import { FaCheckCircle } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay"; // You may need this for the autoplay feature
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import PricingCard from "../Components/PricingCard";
import SEOComponent from "../Components/SEOComponent";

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
const SEO = () => {
  const [hoveredStep, setHoveredStep] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="mt-[70px]">
      <div>
        <SEOComponent
          title="Best SEO Company in Noida - Achieve Fast Rankings on SERPs"
          description="Boost your website’s visibility with the best SEO company in Noida. We deliver fast and effective rankings on SERPs with advanced SEO strategies. Get more traffic and leads today!"
          keywords="Home, Digital Marketing, Noida, Delhi NCR, Maxify Web Solutions"
        />
      </div>
      <div className="flex flex-col-reverse bg-contact lg:flex-row items-center justify-between  bg-[#e7eaf3]">
        <div className="lg:w-1/2 p-4">
          <div className=" flex items-center flex-col sm:w-full md:w-[500px] mx-auto">
            <h2 className="lg:text-4xl md:text-3xl sm:text-2xl mt-9 font-bold text-[#2334DE] font-inter">
              Best SEO Services
            </h2>
            <h1 className="text-6xl md:text-5xl sm:text-4xl mt-2  font-bold text-black font-inter">
              Company in Noida
            </h1>
            <p className="text-sm md:text-base mt-4 text-justify text-[gray] leading-6 font-inter">
              In today's digital landscape, having a strong online presence is
              essential for any business looking to succeed. At Maxify
              solutions, we pride ourselves on being the best SEO services
              company in Noida, offering tailored solutions that drive traffic,
              boost rankings, and ultimately, increase your revenue. Whether
              you're a startup or an established business, our SEO strategies
              are designed to meet your specific needs.
            </p>
            <div className="flex gap-5 md:mt-[60px] font-inter">
              <Link to="/contact">
                <button
                  className="mt-8 py-3 text-sm md:text-[14px] font-[300] sm:px-2 md:px-5 rounded-sm relative text-[white] bg-[#2334DE] isolation-auto z-10 border-2 border-[#2334DE]
        before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-right-full before:hover:right-0 before:rounded-full  before:bg-[white] before:-z-10  before:aspect-square before:hover:scale-150 overflow-hidden before:hover:duration-700  hover:text-[#2334DE]"
                >
                  Get Started Now
                </button>
              </Link>
              {/* <button
                className="mt-8 py-3 text-sm md:text-[14px] flex items-center gap-1 font-[300] sm:px-2 md:px-5 rounded-sm relative text-[#2334DE] md:font-bold  isolation-auto z-10
        before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-right-full before:hover:right-0 before:rounded-full  before:bg-[white] before:-z-10  before:aspect-square before:hover:scale-150 overflow-hidden before:hover:duration-700  hover:text-[#2334DE]"
              >
                <IoPlayOutline />
                Watch Demo Video
              </button> */}
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 mt-8 lg:mt-0 flex items-center justify-center relative sm:h-[400px] md:h-[600px] right-seo">
          <div className="h-[70%] w-[70%] overflow-hidden flex justify-center items-center rounded-lg right-seo relative  z-10">
            <img
              src="https://i.ibb.co/Pv7CMYHT/20.webp"
              alt="seo expert in noida, delhi ncr"
              className="h-[80%] w-auto object-cover rounded-lg relative sm:bottom-4 md:bottom-8"
            />
          </div>
          <div className=" p-6 roundeded-lg shadow-md bottom-0 md:w-1/2 left-3 absolute bg-white z-30">
            <div className="flex items-center mb-4">
              <img
                className="sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white"
                src="https://i.ibb.co/hRMJpc0K/person6.jpg"
                alt="seo campany"
              />
              <img
                className="sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white -ml-4"
                src="https://i.ibb.co/XxjsRJVN/person2.jpg"
                alt="seo professionals in noida"
              />
              <img
                className="sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white -ml-4"
                src="https://i.ibb.co/twqYRfqp/images.jpg"
                alt="seo services"
              />
              <img
                className="sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white -ml-4"
                src="https://i.ibb.co/7JBMx6yW/Screenshot-2024-09-09-101724.png"
                alt="seo optimization"
              />
              <img
                className="sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white -ml-4"
                src="https://i.ibb.co/20Lcr80D/image.jpg"
                alt="google my business seo"
              />
              <div className="bg-[#2334DE] text-white text-[10px]  sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full -ml-4">
                12k+
              </div>
            </div>
            <p className="sm:text-[10px] md:text-base md:leading-6 text-gray-600">
              1200+ Clients yours succeed and grow with the use of technology.
            </p>
          </div>
          <div className="bg-white text-[#2334DE] flex gap-5 sm:text-[35px] md:text-[50px] sm:px-3 md:px-6 py-2 rounded-sm absolute sm:top-0 md:top-10 md:right-10 right-0 z-30">
            <GiHiveMind />
            <BiSolidCalendarStar />
            <FaLinkedin />
          </div>
        </div>
      </div>
      <div className="flex flex-col py-8 md:flex-row items-center bg-background rounded-lg mx-auto w-[95%] sm:w-[90%] md:w-[94%] lg:w-[95%] gap-8">
  {/* Left side content */}
  <div className="md:w-1/2 md:px-6 lg:px-8">
    <span className="text-sm bg-[#e5eeff] text-blue-500 rounded-lg px-3 py-1">
      Why
    </span>
    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black mt-4 font-sand leading-snug">
      SEO is Essential for Your{" "}
      <span className="text-[#2334DE]">Business</span>
    </h3>
    <p className="mt-4 text-gray-500 text-justify font-roboto text-sm md:text-base">
      In an era where most consumers start their buying journey with an online
      search, Search Engine Optimization (SEO) is crucial. SEO helps your
      website to rank high in search engines like Google, making it easier for
      potential customers to find you.
    </p>
    <p className="mt-2 text-gray-500 text-justify font-roboto text-sm md:text-base">
      Whereas SEO is about more than just rankings; it's about offering an
      ongoing user experience, developing trust with your audience, and
      generating genuine conversions.
    </p>
    <a href="https://wa.me/918084290803" target="blank">
      <button
        className="mt-6 md:mt-8 py-2 px-6 text-sm md:text-base font-medium rounded-full relative text-white bg-[#2334DE] border-2 border-[#2334DE] isolation-auto z-10
          before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-right-full before:hover:right-0 before:rounded-full before:bg-white before:-z-10 before:aspect-square before:hover:scale-150 overflow-hidden hover:text-[#2334DE]"
      >
        Learn More
      </button>
    </a>
  </div>

  {/* Right side with image */}
  <div className="w-full md:w-1/2 flex justify-center">
    <div className="relative w-full max-w-md">
      <img
        className="w-full rounded-lg object-cover"
        src="https://i.ibb.co/RpnGdSzk/seo.jpg"
        alt="SEO"
      />
      <div className="absolute -bottom-5 right-4 sm:right-6 bg-[#f9f9f9] rounded-lg p-4 sm:p-6 text-[#2334DE] text-4xl sm:text-6xl shadow-md">
        <BsPersonHearts />
      </div>
    </div>
  </div>
</div>


      {/*  */}
      <div className="right-banner sm:h-auto bg-blue-700 ">
        <div className="w-full md:w-[90%] lg:w-[95%] mx-auto flex sm:flex-col md:flex-row">
          <div className="md:w-1/2 flex flex-col justify-center px-2 lg:px-10 text-white">
            <h2 className="text-2xl md:text-4xl font-bold md:font-extrabold mb-5 sm:text-center md:text-left font-Mulish">
              Our Comprehensive SEO Services
            </h2>
            <p className="mb-6  text-justify font-[300] leading-6">
              At Maxify Solutions, we offer a full range of SEO services to
              ensure your website achieves the visibility it deserves. As the
              best SEO services company in Noida, we specialize in both on-page
              and off-page SEO, delivering results that go beyond just higher
              rankings.
            </p>
            <div>
              

              <a href="https://wa.me/918084290803" target="_blank" rel="noopener noreferrer" className="self-start">
            <button className="flex items-center px-8 py-3 bg-white  text-blue-600 rounded-full hover:border-blue-700 transition-colors duration-300 shadow-sm hover:shadow-xl">
               Join Us Now
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </a>
            </div>
          </div>
          <div className="lg:w-1/2 mt-8 lg:mt-0 flex items-center justify-center relative sm:h-[400px] md:h-[470px]">
            <div className=" mb flex justify-center items-center rounded-lg relative  z-10">
              <img
                src="https://i.ibb.co/k6mrpcCf/25.webp"
                alt="affordable seo for small business"
                className="sm:h-[300px] lg:h-[480px] w-auto object-cover rounded-lg relative sm:bottom-4 md:bottom-0"
              />
            </div>
          </div>
        </div>
      </div>

      {/*  */}
     <section className="w-full mx-auto  bg-gray-50">
  <Swiper
    modules={[Pagination, Autoplay, Navigation]}
    spaceBetween={30}
    slidesPerView={1}
    loop={true}
    autoplay={{ delay: 5000, disableOnInteraction: false }}
    pagination={{ 
      clickable: true,
      bulletClass: 'swiper-pagination-bullet bg-gray-300 opacity-100',
      bulletActiveClass: 'swiper-pagination-bullet-active bg-[#2334DE]'
    }}
    navigation={{
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    }}
    className="h-full"
  >
    {/* Slide 1 - On-Page SEO */}
    <SwiperSlide>
      <div className="flex flex-col lg:flex-row items-stretch p-5 sm:p-8 lg:w-[90%] sm:w-[90%] mx-auto  overflow-hidden">
        {/* Text Content */}
        <div className="lg:w-1/2  flex flex-col justify-between min-h-[500px]">
          <div>
            <span className="inline-block bg-blue-50 text-[#2334DE] font-medium py-1 px-4 rounded-full text-sm mb-6">
              On-Page Optimization
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Maximize Your Visibility with <br />
              <span className="text-[#2334DE]">Strategic On-Page SEO</span>
            </h3>
            <p className="text-gray-600 mb-6 text-lg">
              We optimize every element on your website to improve visibility and user experience, 
              making us the premier SEO service in Noida.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Content optimization with targeted keywords</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Strategic meta tags and descriptions</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Image optimization for faster loading</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Mobile-first optimization approach</p>
              </li>
            </ul>
          </div>
          <a href="https://wa.me/918084290803" target="_blank" rel="noopener noreferrer" className="self-start">
            <button className="flex items-center px-8 py-3 bg-[#2334DE] text-white rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-sm hover:shadow-xl">
              Get Started
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </a>
        </div>

        {/* Image Grid */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4 p-4">
          <div className="relative rounded-xl overflow-hidden h-full">
            <img
              src="https://i.ibb.co/Qq97r6x/2.webp"
              alt="SEO content optimization"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden">
            <img
              src="https://i.ibb.co/3mB2NXkd/7.webp"
              alt="SEO meta tags"
              className="absolute inset-0 w-full  h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden col-span-2">
            <img
              src="https://i.ibb.co/9mpbdrh8/15.webp"
              alt="Mobile SEO optimization"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </SwiperSlide>

    {/* Slide 2 - Technical SEO */}
    <SwiperSlide>
      <div className="flex flex-col lg:flex-row items-stretch p-4 sm:p-8 max-w-7xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Text Content */}
        <div className="lg:w-1/2  flex flex-col justify-between min-h-[500px]">
          <div>
            <span className="inline-block bg-blue-50 text-[#2334DE] font-medium py-1 px-4 rounded-full text-sm mb-6">
              Technical Excellence
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Advanced <span className="text-[#2334DE]">Technical SEO</span> <br />
              For Superior Performance
            </h3>
            <p className="text-gray-600 mb-6 text-lg">
              Our technical SEO ensures search engines can efficiently crawl and index your site, 
              boosting your rankings and visibility.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Website speed optimization techniques</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">XML sitemap and robots.txt optimization</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Structured data markup implementation</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Comprehensive site architecture review</p>
              </li>
            </ul>
          </div>
          <a href="https://wa.me/918084290803" target="_blank" rel="noopener noreferrer" className="self-start">
            <button className="flex items-center px-8 py-3 bg-[#2334DE] text-white rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-sm hover:shadow-xl">
              Learn More
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </a>
        </div>

        {/* Image Grid */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4 p-4">
          <div className="relative rounded-xl overflow-hidden h-full">
            <img
              src="https://i.ibb.co/bjbFZXfN/3.webp"
              alt="Technical SEO analysis"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden">
            <img
              src="https://i.ibb.co/20XdNKqR/8.webp"
              alt="Website speed optimization"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden col-span-2">
            <img
              src="https://i.ibb.co/8D1zpg9Q/14.webp"
              alt="SEO technical audit"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </SwiperSlide>

    {/* Slide 3 - Off-Page SEO */}
    <SwiperSlide>
      <div className="flex flex-col lg:flex-row items-stretch p-4 sm:p-8 max-w-7xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Text Content */}
        <div className="lg:w-1/2  flex flex-col justify-between min-h-[500px]">
          <div>
            <span className="inline-block bg-blue-50 text-[#2334DE] font-medium py-1 px-4 rounded-full text-sm mb-6">
              Authority Building
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Powerful <span className="text-[#2334DE]">Off-Page SEO</span> <br />
              & Link Building Strategies
            </h3>
            <p className="text-gray-600 mb-6 text-lg">
              We build your website's authority through strategic link acquisition 
              and digital PR, establishing you as an industry leader.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">High-authority backlink acquisition</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Strategic guest posting campaigns</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Social media amplification</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3 text-[#2334DE]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-600">Local SEO and citation building</p>
              </li>
            </ul>
          </div>
          <a href="https://wa.me/918084290803" target="_blank" rel="noopener noreferrer" className="self-start">
            <button className="flex items-center px-8 py-3 bg-[#2334DE] text-white rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-sm hover:shadow-xl">
              Boost Your Rankings
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </a>
        </div>

        {/* Image Grid */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4 p-4">
          <div className="relative rounded-xl overflow-hidden h-full">
            <img
              src="https://i.ibb.co/HMwkmZC/5.webp"
              alt="Link building strategies"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden">
            <img
              src="https://i.ibb.co/4RrCHS3D/9.webp"
              alt="SEO backlink analysis"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden col-span-2">
            <img
              src="https://i.ibb.co/9mpbdrh8/15.webp"
              alt="Digital PR for SEO"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </SwiperSlide>

    {/* Navigation Buttons */}
    
    
  </Swiper>
</section>

      {/* section 6 */}
      <div className="bg-[#e7effe]">
        <div className="flex flex-col md:flex-row items-center sm:p-3 md:p-8  md:w-[94%] lg:w-[90%] mx-auto">
          <div className="w-full md:w-1/2">
            <span className=" bg-[#ddddfd] px-3 py-1 text-sm font-bold text-[#2334DE] rounded mb-4">
              Why CHOOSE US
            </span>
            <h3 className="sm:text-3xl md:text-5xl mt-8  font-bold  font-space">
              For SEO <br /> Services{" "}
              <span className="text-[#2334DE]">in India?</span>
            </h3>
            <ul className="space-y-4 text-sm border-t border-gray-300 w-fit py-6">
              {plans.map((step, index) => (
                <li
                  key={index}
                  className="flex items-center text-base text-gray-700 cursor-pointer w-fit"
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  {hoveredStep === index ? (
                    <div className="flex items-left space-x-4 min-h-[150px]  flex-col">
                      <div className="flex items-center">
                        <FaCheckCircle className="text-[#2334DE] mr-4" />
                        <span> {step.title}</span>
                      </div>
                      <span className="text-gray-800">{step.description}</span>
                    </div>
                  ) : (
                    hoveredStep === null && (
                      <div className="flex items-center">
                        <FaCheckCircle className="text-[#2334DE] mr-4" />
                        <span> {step.title}</span>
                      </div>
                    )
                  )}
                </li>
              ))}
            </ul>
            <a href="https://wa.me/918084290803" target="blank">
              <button
                className="mt-8 rounded-full flex items-center relative px-8 py-2 text-[#2334DE] bg-white isolation-auto z-10 border-2 border-[#2334DE]
        before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-right-full before:hover:right-0 before:rounded-full  before:bg-[#2334DE] before:-z-10  before:aspect-square before:hover:scale-150 overflow-hidden before:hover:duration-700  hover:text-white"
              >
                Learn More{" "}
                <span className="ml-2">
                  <GoArrowRight />
                </span>
              </button>
            </a>
          </div>
          <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
            <img
              alt="social media optimization"
              className="md:w-[500px] sm:w-[300px] h-auto"
              src="https://i.ibb.co/PZJW8LZt/26.webp"
            />
          </div>
        </div>
      </div>

      {/* price section  */}
      <div>
        <section className="bg-white">
          <div className="py-8  mx-auto  md:px-20 sm:px-2">
            <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
              <div>
                <span className=" px-6 py-1 rounded-md text-4xl tracking-tight  font-semibold text-[#2334DE]">
                  SEO Packages
                </span>
              </div>
            </div>
            <div className="space-y-8 lg:grid lg:grid-cols-3 sm:gap-6 xl:gap-10 lg:space-y-0">
              {/* Starter Plan */}
              <PricingCard
                title="Basic"
                price="RS-19999 / $249"
                index={1}
                color="bg-[#2334DE]"
                features={[
                  "Setting Goals",
                  "Account Management – 2 (FB & IG)",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 3",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                ]}
              />
              {/* Company Plan */}
              <PricingCard
                title="Advanced"
                price="RS-29999  / $379"
                index={2}
                color="bg-black"
                features={[
                  "Setting Goals",
                  "Account Management – 3",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 6",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                  "Creation of Facebook Quiz/polls",
                  "Facebook Story Creation",
                  "Video Posting (Provide By Client)",
                  "Page Monitring",
                ]}
              />
              {/* Enterprise Plan */}
              <PricingCard
                title="Enterpriser"
                price="RS-39999 / $499"
                index={3}
                color="bg-[#2334DE]"
                features={[
                  "Setting Goals",
                  "Account Management – 6",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 10",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                  "Creation of Facebook Quiz/polls",
                  "Facebook Story Creation",
                  "Video Posting (Provide By Client)",
                  "Page Monitring",
                  "Video Posting (Provide By Client)",
                  "LinkedIn Management",
                  "YouTube Management",
                  "Creation of Showcase page",
                ]}
              />
            </div>
          </div>
        </section>
      </div>
      {/* on page price section  */}
      <div>
        <section className="bg-[#e7effe] ">
          <div className="py-8 px-20 mx-auto  md:px-20 sm:px-2">
            <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
              <div>
                <span className=" px-6  rounded-md text-4xl tracking-tight  font-semibold text-[#2334DE] ">
                  On-Page SEO Packages
                </span>
              </div>
            </div>
            <div className="space-y-8 lg:grid lg:grid-cols-3 sm:gap-6 xl:gap-10 lg:space-y-0">
              {/* Starter Plan */}
              <PricingCard
                title="Basic"
                price="RS-19999 / $249"
                index={1}
                color="bg-[#2334DE]"
                features={[
                  "Setting Goals",
                  "Account Management – 2 (FB & IG)",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 3",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                ]}
              />
              {/* Company Plan */}
              <PricingCard
                title="Advanced"
                price="RS-29999  / $379"
                index={2}
                color="bg-black"
                features={[
                  "Setting Goals",
                  "Account Management – 3",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 6",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                  "Facebook Story Creation",
                  "Video Posting (Provide By Client)",
                ]}
              />
              {/* Enterprise Plan */}
              <PricingCard
                title="Enterpriser"
                price="RS-39999 / $499"
                index={3}
                color="bg-[#2334DE]"
                features={[
                  "Setting Goals",
                  "Account Management – 6",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 10",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                  "Creation of Facebook Quiz/polls",
                  "Facebook Story Creation",
                  "Video Posting (Provide By Client)",
                  "Page Monitring",
                  "Video Posting (Provide By Client)",
                  "LinkedIn Management",
                  "YouTube Management",
                  "Creation of Showcase page",
                ]}
              />
            </div>
          </div>
        </section>
      </div>
      {/* on page price section  */}
      <div>
        <section className="bg-white ">
          <div className="py-8 px-20 mx-auto  md:px-20 sm:px-2">
            <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
              <div>
                <span className="mb-4 px-6 py-1 rounded-md text-4xl tracking-tight  font-semibold text-[#2334DE] ">
                  Technical SEO Packages
                </span>
              </div>
            </div>
            <div className="space-y-8 lg:grid lg:grid-cols-3 sm:gap-6 xl:gap-10 lg:space-y-0">
              {/* Starter Plan */}
              <PricingCard
                title="Basic"
                price="RS-19999 / $249"
                index={1}
                color="bg-[#2334DE]"
                features={[
                  "Setting Goals",
                  "Account Management – 2 (FB & IG)",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 3",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                ]}
              />
              {/* Company Plan */}
              <PricingCard
                title="Advanced"
                price="RS-29999  / $379"
                index={2}
                color="bg-black"
                features={[
                  "Setting Goals",
                  "Account Management – 3",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 6",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                  "Facebook Story Creation",
                  "Video Posting (Provide By Client)",
                ]}
              />
              {/* Enterprise Plan */}
              <PricingCard
                title="Enterpriser"
                price="RS-39999 / $499"
                index={3}
                color="bg-[#2334DE]"
                features={[
                  "Setting Goals",
                  "Account Management – 6",
                  "Hashtag Research",
                  "Content Strategy Creation",
                  "Facebook Management",
                ]}
                features2={[
                  "Page Creation",
                  "Facebook Cover",
                  "Profile Pic Creation",
                  "Page Optimization",
                  "Posting Per Week – 10",
                  "Page Monitoring",
                  "Call To Action Button Creation",
                  "Instagram Management",
                  "Engagement Strategy",
                  "IGTV Upload (Video provided by Client)",
                  "Facebook Story Creation",
                  "Video Posting (Provide By Client)",
                  "LinkedIn Management",
                ]}
              />
            </div>
          </div>
        </section>
      </div>
      <div>
        <div className="flex flex-col md:flex-row items-center bg-background  lg:px-16 sm:px-8 py-2 rounded-lg shadow-sm bg-black text-white">
  {/* Left Images */}
  <div className="md:w-1/2 flex gap-3 sm:p-2 md:p-6 lg:p-8">
    <img
      alt="seo agency noida"
      src="https://i.ibb.co/QFkffr0t/18.webp"
      className="rounded-lg w-1/2"
    />
    <img
      alt="seo company"
      src="https://i.ibb.co/nG4snXX/17.webp"
      className="rounded-lg w-1/2"
    />
  </div>

  {/* Right Content */}
  <div className="relative md:w-1/2 lg:p-8 sm:mt-4 md:mt-0 font-yan">
    <h2 className="sm:text-2xl md:text-3xl font-bold text-center md:text-left font-yan">
      Get Started with the Best SEO Services Company in Noida
    </h2>
    <p className="text-justify text-sm mt-4">
      If you're looking to improve your online visibility and drive more
      traffic to your website, Maxify Web Solution is here to help. As
      the best SEO services company in Noida, we are committed to
      delivering results that exceed your expectations.
    </p>
    <p className="relative mt-3 sm:text-sm md:text-base pl-6">
      <FaCheckCircle className="absolute left-0 top-[30%] transform -translate-y-1/2 text-[#2334DE]" />
      <span className="font-bold">Contact Us: </span>
      <span>
        to learn more about how we can help you achieve your digital
        marketing goals.
      </span>
    </p>
  </div>
</div>

      </div>
    </div>
  );
};

export default SEO;
