import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import { FiCheckCircle } from "react-icons/fi";
import { HiOutlineLightBulb, HiOutlineUserGroup, HiOutlineShieldCheck } from "react-icons/hi";
import { MdOutlineSupportAgent } from "react-icons/md";
import SEOComponent from "../Components/SEOComponent";

const Education = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      title: "Personalized Education Website Development",
      description: "A well-designed website is necessary for any type of school or online discovery system. At Maxify Service, we offer custom education website development services that surpass simply aesthetic appeal.",
      image: "https://i.ibb.co/B56zQjNZ/image-3.png",
      features: [
        "Receptive and Mobile-Optimized Layouts for all devices",
        "SEO-Friendly Framework following best practices",
        "Interactive Learning Features like quizzes and forums"
      ]
    },
    {
      title: "E-Learning Website Development",
      description: "The need for Internet education has escalated, and having a durable e-learning website development strategy is important. We focus on platforms that satisfy various instructional demands.",
      image: "https://i.ibb.co/B56zQjNZ/image-3.png",
      features: [
        "Custom Learning Paths for different styles",
        "Gamification Elements like badges and leaderboards",
        "Secure Payment Portals for course enrollments"
      ]
    },
    {
      title: "Learning Website Development",
      description: "A specific understanding of learning website development methods is vital for producing interesting, useful, and obtainable sites for educational purposes.",
      image: "https://i.ibb.co/B56zQjNZ/image-3.png",
      features: [
        "Accessible Design meeting WCAG standards",
        "User-friendly Content Management Systems",
        "Multi-Language Support for diverse students"
      ]
    },
    {
      title: "Online Learning Platform Development",
      description: "Our online learning platform development solutions are customized to produce scalable and interactive platforms that foster learning and cooperation.",
      image: "https://i.ibb.co/B56zQjNZ/image-3.png",
      features: [
        "Virtual Classrooms with video conferencing",
        "Course Management Systems for educators",
        "Data Analytics for tracking performance"
      ]
    },
    {
      title: "Education Mobile Application Development",
      description: "With the growing usage of smart devices, having a devoted mobile app for your academic platform can significantly improve involvement.",
      image: "https://i.ibb.co/B56zQjNZ/image-3.png",
      features: [
        "Interactive Learning Applications with multimedia",
        "Real-Time Notifications for assignments",
        "Offline Accessibility for learning materials"
      ]
    }
  ];

  const benefits = [
    {
      title: "Enhanced Learning Experience",
      description: "Interactive digital systems that deliver exceptional learning experiences",
      icon: <HiOutlineLightBulb className="text-blue-600 text-3xl" />
    },
    {
      title: "Operational Efficiency",
      description: "Streamlined administrative processes reducing manual tasks",
      icon: <MdOutlineSupportAgent className="text-blue-600 text-3xl" />
    },
    {
      title: "Data Security & Compliance",
      description: "Priority on data protection complying with regulations",
      icon: <HiOutlineShieldCheck className="text-blue-600 text-3xl" />
    },
    {
      title: "Increased Engagement",
      description: "Higher student engagement and retention rates",
      icon: <HiOutlineUserGroup className="text-blue-600 text-3xl" />
    }
  ];

  return (
    <div className="font-sans bg-gray-50">
      <SEOComponent
        title="Best Education Web Development Company in Noida - Empowering e-Learning"
        description="Maxify Solutions is a leading education web development company in Noida, creating innovative and user-friendly websites and platforms for schools, colleges, and e-learning businesses. Build your digital future with us!"
        keywords="Home, Digital Marketing, Noida, Delhi NCR, Maxify Web Solutions"
      />

      {/* Hero Section - Kept as is */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white sm:py-10 mt-12">
  <div className="lg:w-[90%] mx-auto px-4 flex flex-col lg:flex-row items-center gap-10">
    
    {/* Text Section */}
    <div className="lg:w-1/2 text-center lg:text-left">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
        <span className="text-blue-200">Education Website</span><br />
        Development Solutions
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl mb-8 text-blue-100">
        by Maxify Solution
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
        <Link
          to="/contact"
          className="bg-white text-blue-600 hover:bg-blue-50 px-6 md:px-8 py-3 rounded-full font-semibold text-base md:text-lg transition-all duration-300 text-center"
        >
          Get Started
        </Link>
        <a
          href="tel:+918084290803"
          className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-6 md:px-8 py-3 rounded-full font-semibold text-base md:text-lg transition-all duration-300 text-center"
        >
          Call Now
        </a>
      </div>
    </div>

    {/* Image Section */}
    <div className="lg:w-1/2 flex justify-center relative">
      <img
        src="https://i.ibb.co/QFb7Lq7f/education.jpg"
        alt="Education web development"
        className="rounded-lg shadow-xl w-[80%] sm:w-[100%] md:w-[80%] max-w-sm"
      />
      <img
        src="https://i.ibb.co/1fsM5gwJ/image-2.png"
        alt="Students collaborating"
        className="absolute -right-2 sm:-right-4 top-1/3 w-1/4 sm:w-1/5 rounded-lg shadow-lg hidden md:block"
      />
    </div>
  </div>
</section>




      {/* Introduction Section */}
      <section className="py-12 bg-gray-50">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl max-w-5xl mx-auto -mt-16 relative z-10 border-t-4 border-blue-600">
            <p className="text-gray-700 text-center text-lg leading-relaxed">
              In today's electronic age, education and learning have transcended the traditional classroom. Institutions,
              instructors, and EdTech companies need a robust online presence to reach and engage students worldwide. At Maxify Service, we
              focus on education website development tailored to satisfy the unique needs of schools, universities, and e-learning platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-gray-100">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Why Choose Maxify for Education Website Development?
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Maxify Service brings over 15 years of experience in digital transformation within the education field. We understand the
              unique challenges faced by universities and online learning systems. Our solutions are designed to help you build
              an interactive, secure, and scalable digital platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container">
  {/* Card 1 */}
  <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
    <div className="h-48 w-full rounded-t-2xl overflow-hidden">
      <img
        src="https://i.ibb.co/23mp7JrR/container.png"
        alt="Custom designs"
        className="h-full w-full object-cover"
      />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        Custom Designs for Enhanced Learning
      </h3>
      <p className="text-gray-600 mb-3 text-sm">
        Our sites are designed to mirror the unique branding and instructional
        approach of each institution.
      </p>
      <Link to="/web-development-company-in-noida">
        <button className="bg-[#2334de] text-white hover:bg-secondary/80 mt-4 rounded px-4 py-2">
          Know More
        </button>
      </Link>
    </div>
  </div>

  {/* Card 2 */}
  <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
    <div className="h-48 w-full rounded-t-2xl overflow-hidden">
      <img
        src="https://i.ibb.co/GvqLvTCd/container.png"
        alt="User friendly"
        className="h-full w-full object-cover"
      />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        User-Friendly Interfaces
      </h3>
      <p className="text-gray-600 mb-3 text-sm">
        We focus on ease of navigation to ensure trainees, educators, and
        parents can access information rapidly.
      </p>
      <Link to="/web-development-company-in-noida">
        <button className="bg-[#2334de] text-white hover:bg-secondary/80 mt-4 rounded px-4 py-2">
          Know More
        </button>
      </Link>
    </div>
  </div>

  {/* Card 3 */}
  <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
    <div className="h-48 w-full rounded-t-2xl overflow-hidden">
      <img
        src="https://i.ibb.co/d02xpcYD/container.png"
        alt="Secure platforms"
        className="h-full w-full object-cover"
      />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        Secure and Certified Platforms
      </h3>
      <p className="text-gray-600 mb-3 text-sm">
        We follow data security guidelines and execute sophisticated security
        procedures to guard sensitive information.
      </p>
      <Link to="/web-development-company-in-noida">
        <button className="bg-[#2334de] text-white hover:bg-secondary/80 mt-4 rounded px-4 py-2">
          Know More
        </button>
      </Link>
    </div>
  </div>
</div>

        </div>
      </section>

      {/* Services Slider */}
      <section className="py-5 bg-white">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="text-center mb-5">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Our Comprehensive Education Web Development Solutions
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              We offer a full suite of services to meet the diverse needs of modern educational institutions.
            </p>
          </div>

          <div className="relative">
            <Swiper
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              modules={[Navigation, Autoplay]}
              className="mySwiper"
            >
              {services.map((service, index) => (
                <SwiperSlide key={index}>
                  <div className="flex flex-col lg:flex-row items-center bg-gray-100 rounded-3xl p-6 lg:p-8 shadow-inner">
                    <div className="lg:w-1/2 mb-6 lg:mb-0 lg:pr-8">
                      <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-3">{service.title}</h3>
                      <p className="text-gray-700 text-base mb-4">{service.description}</p>
                      <ul className="space-y-3 mb-6">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <FiCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0 text-xl" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link to="/about" className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold transition-colors duration-300 transform hover:scale-105">
                        Learn More <BsArrowRight className="ml-2" />
                      </Link>
                    </div>
                    <div className="lg:w-1/2 flex justify-center">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="lg:rounded-lg  sm:rounded shadow-xl max-h-80 w-full object-cover"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-5 bg-gray-50">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                Advanced Technologies We Use in Education
              </h2>
              <p className="text-gray-700 mb-6 text-lg">
                At Maxify Service, we leverage the most up-to-date technical advancements to provide sophisticated education website development services.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4">
                    <HiOutlineLightBulb className="text-blue-600 text-3xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">AI and Machine Learning</h3>
                    <p className="text-gray-600 text-sm">
                      Implement AI-driven chatbots for instant student support and personalized learning experiences.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4">
                    <HiOutlineShieldCheck className="text-blue-600 text-3xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">Blockchain Technology</h3>
                    <p className="text-gray-600 text-sm">
                      Ensure secure and transparent educational transactions and credentials using blockchain.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4">
                    <HiOutlineUserGroup className="text-blue-600 text-3xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">Cloud-Based Solutions</h3>
                    <p className="text-gray-600 text-sm">
                      Use scalable cloud solutions for data storage and easy access to educational resources.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2  lg:mt-0">
              <img
                src="https://i.ibb.co/M52XpkX3/eductaion1.jpg"
                alt="Education technology"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-5 bg-white">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 order-2 lg:order-1  lg:mt-0">
              <img
                src="https://i.ibb.co/PZqV2181/partnering-education-webdevelopment.jpg"
                alt="Education benefits"
                className="rounded-2xl  w-full"
              />
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                Advantages of Partnering with Maxify Solution
              </h2>
              
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-xl mr-4">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{benefit.title}</h3>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="lg:w-[90%]  mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Your Trusted Partner in Education Website Development</h2>
            <p className="text-xl mb-6">
              At Maxify Service, we are dedicated to providing education website development solutions that prepare schools for future challenges.
            </p>
            <div className="flex flex-col lg:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Get Started
              </Link>
              <a
                href="tel:+918084290803"
                className="border-2 border-white hover:bg-white hover:text-blue-600 px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Call Now: +91 8084290803
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education;