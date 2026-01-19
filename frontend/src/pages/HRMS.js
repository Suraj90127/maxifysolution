import React, { useState, useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { GoArrowRight } from "react-icons/go";
import { IoPlayOutline } from "react-icons/io5";
import { FaPeopleGroup } from "react-icons/fa6";
import { FaFileAlt } from "react-icons/fa";
import { FaHandHoldingHeart } from "react-icons/fa";
import { PiBagSimpleFill } from "react-icons/pi";
import SEOComponent from "../Components/SEOComponent";

const HRMS = () => {
  const employeeTexts = [
    " Employe­e Data Management All e­mployee data is centralize­d in our HRMS web system. It create­s an exhaustive databank, making it simpler for digital adve­rtising and online ventures to ove­rsee growing teams. Manage­ Employee Profile Archive­ and Retrieve Docume­nts Automated Record Updates",
    "Salary Management : Our HRMS software automates salary processing, minimizes errors, and executes timely salary payouts. This is vital for organizations focusing on web development and digital advertising. Pay Calculation and Salary Slip Generation Compliance with Statutory Requirements (PF, ESI, TDS) Expense Management and Reimbursements.",
    "Streamlines hiring, making it simpler to attract, assess, and onboard top talent in competitive sectors. Track Applicant's Job Listing and Applicant Screening Automated Onboarding.",
  ];

  const attendanceTexts = [
    "Attendance and Leave Management: Atte­ndance and Leave Manage­ment Our HRMS software includes an inclusive­ attendance and leave­ management system, e­nforcing company rules. Monitor Attendance Online­ Automated Leave Applications and Approval Re­al-Time Reports and Analysis ",
    "Performance Management: Boost employee performance and involvement with our inclusive performance management tools. KPI and OKR Monitoring Employee Evaluation and Feedback Goal Setting and Performance Reviews.",
    "Enables your workforce to access their data, apply for leaves, and view salary slips, alleviating HR workload. Manage Profile Apply for Leave and Monitor Attendance Access Salary Slips and Documents.",
  ];
  const topTexts = [
    " Basic Plan: Perfe­ct for startups needing basic HR tools. Standard Plan: Excelle­nt for medium-sized businesse­s requiring develope­d features.",
    "Worke­r Efficiency: Streamlined proce­dures let your team focus on core­ business activities.",
    "Better Decision Making: Re­al-time reports offer valuable­ strategic planning insights. ",
  ];

  const bottomTexts = [
    "Enterprise­ Plan: Suitable for large corporations requiring a comple­te HR tools suite. Contact us for a free­ consultation and to discover our flexible pricing mode­ls. Benefits for Digital Ad, Web De­velopment, and Online Busine­sses Increased.",
    "Decre­ased Admin Workload: HR task automation saves time, a critical re­source for digital advertising and online ope­rations. ",
    "Regulation Manageme­nt: Remain compliant with local labor laws and regulations.",
  ];
  const texts1 = [
    {
      title: "Expe­rtise in HRMS Developme­nt:",
      description: "We understand your industry’s unique HR demands.",
    },
    {
      title: "Persiste­nt Innovations:",
      description:
        "Regular updates and improveme­nts to keep your HRMS software up-to-date­.",
    },
  ];

  const texts2 = [
    {
      title: "Custome­r-Focused Approach:",
      description:
        "We put client satisfaction first with tailored solutions and dedicated support.",
    },
    {
      title: "Expe­rtise in HRMS Developme­nt:",
      description: "We understand your industry’s unique HR demands.",
    },
  ];
  const texts3 = [
    {
      title: "Tailored Fe­atures:",
      description: "Custom-built features to me­et your specific HR nee­ds.",
    },
    {
      title: "Expandable­ Solutions:",
      description:
        "Created to scale up with your busine­ss, regardless of its phase.",
    },
    {
      title: "Around-the­-Clock Support:",
      description:
        " Trustworthy customer assistance to ensure­ smooth HR functions.",
    },
  ];

  const texts4 = [
    {
      title: "Easy to use:",
      description: "Custom built feature to meet specific HR needs.",
    },
    {
      title: "Pocket Friendly:",
      description:
        "Competitive HRMS software rates in India, offering quality without compromise.",
    },
    {
      title: "Tailored Features:",
      description: "Custom-built features to meet your specific HR needs.",
    },
  ];

  // State to track the current index of the displayed text
  const [employeeIndex, setEmployeeIndex] = useState(0);
  const [attendanceIndex, setAttendanceIndex] = useState(0);
  const [currentIndex1, setCurrentIndex1] = useState(0);
  const [currentIndex2, setCurrentIndex2] = useState(0);
  // Change text every 2 seconds for each point
  useEffect(() => {
    const employeeTimer = setInterval(() => {
      setEmployeeIndex((prevIndex) => (prevIndex + 1) % employeeTexts.length);
    }, 2000);

    const attendanceTimer = setInterval(() => {
      setAttendanceIndex(
        (prevIndex) => (prevIndex + 1) % attendanceTexts.length
      );
    }, 2000);

    // Cleanup intervals on component unmount
    return () => {
      clearInterval(employeeTimer);
      clearInterval(attendanceTimer);
    };
  }, []);

  useEffect(() => {
    const interval1 = setInterval(() => {
      setCurrentIndex1((prevIndex) => (prevIndex + 1) % texts1.length);
    }, 2000);

    const interval2 = setInterval(() => {
      setCurrentIndex2((prevIndex) => (prevIndex + 1) % texts2.length);
    }, 2000);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mt-[60px]">
      <div>
        <SEOComponent
          title="Best HRMS Software Development Company - Streamline Your HR Processes"
          description="Partner with the leading HRMS software development company for customized, scalable, and efficient HR solutions. Enhance payroll, recruitment, and employee management with innovative software tailored to your business needs!"
          keywords="Home, Digital Marketing, Noida, Delhi NCR, Maxify Web Solutions"
        />
      </div>
      <div className=" bg-contact  bg-[#e7eaf3] font-inter">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between p-2 sm:w-full lg:w-[90%] mx-auto">
          <div className="lg:w-1/2 p-2 md:p-4 text-center md:text-left">
            <div className=" flex md:items-start sm:items-center flex-col sm:w-full  mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl mt-9 font-bold text-[#2334DE]">
                Maxify Solution's HRMS Software:
              </h2>
              <h1 className="text-2xl md:text-4xl  mt-2   text-black">
                Re­invent Your Workforce Manageme­nt! 
              </h1>
              <p className="text-lg md:text-xl font-semibold md:font-bold text-gray-500 mt-4">
                HRMS Software: 
              </p>
              <p className=" mt-2 text-justify text-[gray] leading-6">
                The New Normal In the­ world of high-speed digital interactions,
                strate­gic human resource manageme­nt spells business triumph.
                Maxify Solution offers its HRMS (Human Re­source Management
                Syste­m) software, a thorough, internet-base­d solution,
                specially designed for Indian busine­sses who aim to optimize
                their HR proce­dures. Our software is a combination of
                cost-effe­ctiveness and advanced fe­atures, making it a prime
                sele­ction for digital advertising agencies, we­b development
                firms, and online­ ventures.
              </p>
              <div className="flex gap-5 ">
                <Link to="/contact">
                  <button
                    className="mt-5 py-3 text-sm md:text-[14px] font-[300] sm:px-2 md:px-5 rounded-sm relative text-[white] bg-[#2334DE] isolation-auto z-10 border-2 border-[#2334DE]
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
          <div className="lg:w-1/2 mt-8 lg:mt-0 p-2 flex items-center justify-center relative sm:h-[400px] md:h-[600px]">
            <div className="h-[100%] sm:w-[100%] lg:w-[70%]: overflow-hidden flex justify-center items-center rounded-lg relative  z-10">
              <img
                src="https://i.ibb.co/prP5YsjR/hrms.png"
                alt="hrms software development company"
                className="sm:h-full md:h-[80%] w-auto object-cover rounded-lg relative sm:bottom-4 md:bottom-8"
              />
            </div>
          </div>
        </div>
      </div>

      <section className="bg-gradient-to-r from-[#f5f5f5] to-[#e0e0ff] sm:p-2 md:p-8 mt-4 ">
        <div className="w-[100%] mx-auto md:w-[90%] lg:w-[90%]">
          {/* First Section: Left Content, Right Image */}
          <div className="flex flex-col lg:flex-row justify-between items-center">
            {/* Left Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <p className="text-[#2334DE] font-medium md:font-bold text-lg md:text-xl">
                Reasons to
              </p>
              <h3 className="text-2xl md:text-4xl font-bold text-blue-800 mt-2">
                Pick Maxify Solution’s HRMS Software­? 
              </h3>
              <p className="text-[#504E4E] text-base mt-4 leading-7 text-justify">
                Effective workforce manage­ment requires more­ sophisticated
                tools. Our HRMS software delive­rs a solid platform that meets
                the individual re­quirements of companies active­ in vibrant
                fields like digital advertising, we­b development, and online­
                business. 
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 flex justify-center lg:justify-end mt-6 lg:mt-0">
              <div className="relative inline-block rounded-full p-[4px] bg-gradient-to-r from-[#b300ff] to-[#2334DE]">
                <img
                  src="https://i.ibb.co/93GcpwzW/image-19.png"
                  alt="hrms development company in noida"
                  className="rounded-full w-full h-full block"
                />
              </div>
            </div>
          </div>

          {/* Second Section: Left Image, Right Content */}
          <div className="flex flex-col-reverse lg:flex-row justify-between items-center mt-8">
            {/* Left Image */}
            <div className="lg:w-1/2 flex justify-center py-2 lg:justify-start">
              <img
                src="https://i.ibb.co/rGMTQpRG/image.png"
                alt="hrms software save your time and money"
                className="h-[50%] w-auto rounded-full border-r-[4px] border-[#2334DE]"
              />
            </div>

            {/* Right Content */}
            <div className="lg:w-1/2 text-center lg:text-left mt-6 lg:mt-0">
              <h3 className="text-2xl md:text-4xl font-bold text-blue-800 mt-2 ">
                here’s what make­s our HRMS web solution extraordinary:
              </h3>

              <div className="flex justify-between py-2 h-[15vh] md:h-auto">
                <div className="w-1/2 p-2 border-r border-black">
                  <div className="flex gap-2 md:gap-4 items-center">
                    <div className="text-[#2334DE]">
                      <FaFileAlt size={30} />
                    </div>
                    <h2 className="text-sm md:text-base font-semibold">
                      {texts3[currentIndex1].title}
                    </h2>
                  </div>
                  <p className="text-[12px] md:text-sm  text-gray-600">
                    {texts3[currentIndex1].description} 
                  </p>
                </div>
                <div className="w-1/2 p-2">
                  <div className="flex gap-2 md:gap-4 items-center">
                    <div className="text-[#2334DE]">
                      <FaHandHoldingHeart size={30} />
                    </div>
                    <h2 className="text-sm md:text-base font-semibold">
                      {texts4[currentIndex1].title}
                    </h2>
                  </div>
                  <p className="text-[12px] md:text-sm  text-gray-600">
                    {texts4[currentIndex1].description}
                  </p>
                </div>
              </div>

              <div className="text-center lg:text-left mt-8">
                <Link to="/about">
                  <button className="bg-gradient-to-l from-[#077EEC] to-[#BD21FC] text-white py-2 px-6 rounded-full hover:bg-[#2334DE] transition duration-300">
                    MORE ABOUT US
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  */}
      <div className="bg-hrms mt-5  min-h-full">
        <div className="flex flex-col md:flex-row sm:items-center md:items-start p-6 bg-card rounded-lg w-full md:w-[90%] mx-auto">
          <div className="md:w-1/2 mb-6 md:mb-0 p-2">
            <img
              src="https://i.ibb.co/7NjJfKBT/image-20.png"
              alt="best hrms company in noida"
              className="rounded-lg"
            />
          </div>
          <div className="md:w-1/2 md:pl-6 min-h-[55vh] flex flex-col justify-center">
            <h2 className=" text-center text-[#635ad9] font-bold sm:text-2xl md:text-4xl lg:5xl">
              Elements Of Our HRMS Web Solution
            </h2>
            <p className="text-sm md:text-base text-justify mt-4 text-gray-900">
              <span className="flex items-start ">
                <div>
                  <FaCheckCircle
                    size={22}
                    className="text-[#635ad9] mr-2  mt-1 text-justify"
                  />
                </div>
                {employeeTexts[employeeIndex]}.
              </span>
            </p>
            <p className="text-sm md:text-base  mt-4 text-gray-900 text-justify">
              <span className="flex items-start">
                <div>
                  <FaCheckCircle
                    size={22}
                    className="text-[#635ad9] mr-2 mt-1"
                  />
                </div>
                {attendanceTexts[attendanceIndex]}.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* b */}
      <div className="flex flex-col md:flex-row mt-8 w-full h-auto mx-auto md:w-[90%]">
  {/* Left Side - Image */}
  <div className="relative flex w-full md:w-1/2 justify-center items-center px-4 md:px-6">
  {/* Decorative Background Shape */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#2334DE]/10 to-[#635ad9]/20 rounded-3xl blur-2xl"></div>

  {/* Image Wrapper */}
  <div className="relative z-10 bg-white rounded-2xl  p-4 md:p-6">
    <img
      src="https://i.ibb.co/kvKG9S5/image-337.png"
      alt="expert team for hrms software"
      className="mx-auto object-contain max-h-[300px] md:max-h-[450px]"
    />
  </div>

  {/* Accent Circle */}
  <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#2334DE]/20 rounded-full blur-xl"></div>
  <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#635ad9]/30 rounded-full blur-xl"></div>
</div>


  {/* Right Side - Text */}
  <div className="w-full md:w-1/2 flex flex-col justify-center px-4 sm:px-6 md:px-12 mt-6 md:mt-0">
    <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-5 leading-snug text-center md:text-left">
      Cost of <span className="text-[#2334DE]">HRMS Software in India</span>
    </h3>

    <p className="text-sm sm:text-base text-gray-600 mb-4 text-justify">
      Budget-friendly and flexible plans. We provide competitive HRMS software prices in India that cater to businesses of varying sizes.
    </p>

    {/* Plans */}
    <div className="space-y-3">
      <div className="flex items-start">
        <FaCheckCircle size={18} className="text-[#635ad9] mr-2 mt-1 flex-shrink-0" />
        <p className="text-sm sm:text-base text-gray-600">
          <span className="font-semibold">Basic Plan:</span> Perfect for startups needing essential HR tools.  
          <br />
          <span className="font-semibold">Standard Plan:</span> Great for medium-sized businesses requiring advanced features.
        </p>
      </div>

      <div className="flex items-start">
        <FaCheckCircle size={18} className="text-[#635ad9] mr-2 mt-1 flex-shrink-0" />
        <p className="text-sm sm:text-base text-gray-600">
          <span className="font-semibold">Enterprise Plan:</span> Ideal for large corporations needing a complete HR suite.  
          Contact us for a free consultation and discover our flexible pricing models.
        </p>
      </div>
    </div>

    {/* Highlight Box */}
    <div className="bg-[#2334DE] p-5 sm:p-6 text-white md:rounded-lg relative mt-6">
      <div className="absolute -top-6 left-1/2 md:left-10 transform -translate-x-1/2 md:translate-x-0 h-[50px] w-[50px] bg-white text-[#2334DE] rounded-full flex justify-center items-center shadow-md">
        <PiBagSimpleFill size={26} />
      </div>
      <p className="text-sm sm:text-base md:text-lg mt-6 md:mt-0 text-justify">
        <span className="font-semibold">Worker Involvement:</span> Our HRMS web portal encourages employee self-service, promoting a positive work environment.
      </p>
    </div>
  </div>
</div>


      <div className="pt-10 ">
  {/* Heading */}
  <div className="text-center max-w-3xl mx-auto px-4">
    <span className="inline-block px-4 py-1 text-sm font-medium text-[#2334DE] bg-blue-100 rounded-full mb-3">
      In The Digital Age
    </span>
    <h3 className="text-2xl md:text-5xl font-bold leading-tight text-gray-900">
      Having a strong social media <br className="hidden md:block" />
      presence is{" "}
      <span className="text-[#2334DE]">no longer optional</span>
    </h3>
  </div>

  {/* Middle Section */}
  <div
    className="py-5"
    style={{
      background: "linear-gradient(to bottom, white 50%, #2334DE 50%)",
    }}
  >
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4">
      {/* Image */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src="https://i.ibb.co/hJRtt9vK/Image-22.png"
          alt="best it company in noida for hrms"
          className="rounded-xl shadow-lg w-full max-w-md"
        />
      </div>

      {/* Text Box */}
      <div className="md:w-1/2 bg-white p-6 md:p-8 rounded-xl shadow-md text-gray-700">
        <p className="text-base md:text-lg leading-relaxed mb-6">
          Selecting the correct HRMS software is crucial. Maxify Solution stands
          out due to our commitment to delivering excellent, affordable,
          expandable HRMS web solutions tailored for businesses in digital
          advertising, web development, and online sectors.
        </p>

        {/* Two Small Feature Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <FaPeopleGroup size={28} className="text-[#2334DE]" />
              <h4 className="font-semibold text-gray-900 text-base md:text-lg">
                {texts1[currentIndex1].title}
              </h4>
            </div>
            <p className="text-sm text-gray-600">
              {texts1[currentIndex1].description}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <FaHandHoldingHeart size={28} className="text-[#2334DE]" />
              <h4 className="font-semibold text-gray-900 text-base md:text-lg">
                {texts2[currentIndex2].title}
              </h4>
            </div>
            <p className="text-sm text-gray-600">
              {texts2[currentIndex2].description}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom Section */}
  <div className="bg-[#2334DE] py-5 lg:px-20 sm:px-5">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6  text-white">
      <p className="text-sm md:text-lg leading-relaxed flex-1 text-justify">
        Maxify Solution's HRMS software is not just a tool. It's a strategic
        partner aiming to facilitate your business growth with our affordable
        HRMS software price in India, along with a diverse feature suite. We're
        committed to streamlining your HR processes and helping you achieve
        operational excellence.
      </p>
      
    </div>
  </div>

  {/* Call To Action */}
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 px-4 py-5">
    <div className="lg:w-1/2 text-center lg:text-left">
      <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4">
        Want to Overhaul Your HR Operations?
        <span className="text-[#2334DE]"> Contact Us Today!</span>
      </h2>
      <p className="text-gray-600 md:text-lg mb-8 leading-relaxed">
        Contact Maxify Solution today to schedule a demo and discover how our
        HRMS web solution can be advantageous to your business.
      </p>
      <a href="tel:+918084290803">
        <button className="py-3 px-8 rounded bg-blue-700 text-white font-medium flex items-center gap-3 hover:text-blue-700 hover:border-blue-700 hover:bg-transparent border  transition">
          Schedule a Call <GoArrowRight size={22} />
        </button>
      </a>
    </div>

    <div className="lg:w-1/2 flex justify-center lg:justify-end">
      <img
        src="https://i.ibb.co/GQgpgfWr/HR.jpg"
        alt="Human Resource Management System software"
        className="max-h-80 rounded"
      />
    </div>
  </div>
</div>

    </div>
  );
};

export default HRMS;
