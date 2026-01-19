import React, { useState, useEffect, useRef } from "react";

// Custom arrow components are no longer needed as we'll use simple button/SVG
// GoArrowLeft and GoArrowRight are removed from imports

const GraphicSlider = () => {
  // Data for the first slide (Brand Identity Design)
  const caseStudies = [
    {
      title: false, // Indicates this is the main category description
      description:
        "Your brand identity is more than just a logo; it's how your audience perceives you. We assist you in creating a powerful brand identity that appeals to your intended audience.",
      category: "Brand Identity Design",
    },
    {
      title: "Logo Design",
      description:
        "Creating distinctive memorable logos that capture the spirit of your business.",
    },
    {
      title: "Brand Guidelines",
      description:
        "Creating comprehensive brand guidelines to ensure consistency across all channels.",
    },
    {
      title: "Stationery Crafting",
      description:
        "Making business cards, letterheads, and similar branded items.",
    },
  ];

  // Data for the second slide (Marketing Collateral Design)
  const Slid2 = [
    {
      title: false,
      description:
        "Marketing collateral is essential for promoting your products and services. We design visually appealing and persuasive marketing materials that drive engagement and conversions",
      category: "Marketing Collateral Design",
    },
    {
      title: "Brochures and Flyers:",
      description:
        "Engaging and informative designs to showcase your offerings.",
    },
    {
      title: "Posters and Banners: ",
      description:
        "Eye-catching posters and banners for events, trade shows, and promotions.",
    },
    {
      title: "Infographics:",
      description:
        "Datadriven infographics that make complex information easy to understand.",
    },
  ];

  // Data for the third slide (Website and Social Media Graphics)
  const Slid3 = [
    {
      title: false,
      description:
        "Strong visual content is key to enhancing your online presence. We create stunning website and social media graphics that attract and retain your audience.",
      category: "Website and Social Media Graphics",
    },
    {
      title: "Website Graphics:",
      description:
        "Custom graphics for websites, including banners, icons, and buttons.",
    },
    {
      title: "Social Media Posts: ",
      description:
        "Engaging social media graphics tailored for platforms like Facebook, Instagram, LinkedIn, and more",
    },
    {
      title: "Ad Creatives:",
      description:
        "Highimpact ad creatives for digital marketing campaigns, including PPC, display ads, and retargeting ads.",
    },
  ];

  // Data for the fourth slide (UI/UX Design)
  const Slid4 = [
    {
      title: false,
      description:
        "A user-centric approach to design is essential for creating intuitive and engaging digital experiences. Our UI/UX design services focus on delivering a seamless user journey.",
      category: "UI/UX Design",
    },
    {
      title: "User Interface (UI) Creation:",
      description:
        "Enhancing the visual beauty and ease of use of interfaces for websites, apps, and software.",
    },
    {
      title: "User Experience (UX) Design:",
      description:
        "Optimizing the user experience through research, wireframing, and prototyping.",
    },
    {
      title: "Interactive Prototypes: ",
      description:
        "Develop interactive prototypes to visualize the final product before development.",
    },
  ];

  // Data for the fifth slide (Packaging and Label Design)
  const Slid6 = [
    {
      title: false,
      description:
        "E-commerce businesses thrive on compelling visuals that enhance the shopping experience. We specialize in creating graphics that boost conversion rates and customer satisfaction.",
      category: "Packaging and Label Design",
    },
    {
      title: "Product Image Enhancement:",
      description:
        "Enhancing product images to showcase them in the best light.",
    },
    {
      title: "Banner Ads: ",
      description:
        "Designing attention-grabbing banners for e-commerce websites and marketplaces",
    },
    {
      title: "Category Graphics:",
      description:
        "Custom category graphics to make navigation easier and more visually appealing",
    },
  ];

  // Combine all slide data into a single array for easier iteration
  const allSlidesData = [
    caseStudies,
    Slid2,
    Slid3,
    Slid4,
    Slid6
  ];

  // Image data for each main slider category
  const slideImages = [
    {
      left: "https://i.ibb.co/NdQ3mws1/image-7.png", // Brand Identity Design
      right: "https://i.ibb.co/Vc1Zt80Z/image-6.png",
    },
    {
      left: "https://i.ibb.co/8tZ0tbY/image-8.png", // Marketing Collateral Design
      right: "https://i.ibb.co/RnhjML7/image-9.png",
    },
    {
      left: "https://i.ibb.co/5xBLGwV7/image-11.png", // Website and Social Media Graphics
      right: "https://i.ibb.co/L2f4nRn/image-12.png",
    },
    {
      left: "https://i.ibb.co/Y78fRRbP/image-13.png", // UI/UX Design
      right: "https://i.ibb.co/MxqXpYNP/image-14.png",
    },
    {
      left: "https://i.ibb.co/s0ypdpp/image-16.png", // Packaging and Label Design
      right: "https://i.ibb.co/99GJH09x/image-17.png",
    },
  ];

  // State to manage the current main slide index
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  // State to manage the current sub-content index within the active slide
  const [currentContentIndex, setCurrentContentIndex] = useState(0);

  // Ref for the auto-advance interval
  const intervalRef = useRef(null);

  // Effect to handle auto-advancing the sub-content within the current slide
  useEffect(() => {
    // Clear any existing interval to prevent multiple intervals running
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Set a new interval to cycle through the sub-content
    intervalRef.current = setInterval(() => {
      setCurrentContentIndex((prevIndex) => {
        const currentSlideData = allSlidesData[currentSlideIndex];
        return prevIndex === currentSlideData.length - 1 ? 0 : prevIndex + 1;
      });
    }, 3000); // Auto-change content every 3 seconds

    // Cleanup function to clear the interval when the component unmounts
    // or when currentSlideIndex changes (to restart content cycle for new slide)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [currentSlideIndex, allSlidesData]); // Depend on currentSlideIndex and allSlidesData

  // Handler for going to the next main slide
  const goToNextSlide = () => {
    setCurrentSlideIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % allSlidesData.length;
      setCurrentContentIndex(0); // Reset sub-content index when main slide changes
      return nextIndex;
    });
  };

  // Handler for going to the previous main slide
  const goToPrevSlide = () => {
    setCurrentSlideIndex((prevIndex) => {
      const nextIndex = (prevIndex - 1 + allSlidesData.length) % allSlidesData.length;
      setCurrentContentIndex(0); // Reset sub-content index when main slide changes
      return nextIndex;
    });
  };

  // Handler for clicking on a dot (main slide navigation) - this function is now unused if dots are hidden
  const goToSlide = (index) => {
    setCurrentSlideIndex(index);
    setCurrentContentIndex(0); // Reset sub-content index when main slide changes
  };

  // Function to render the auto-changing content within each slide
  const renderSlideContent = (slideData) => {
    const currentItem = slideData[currentContentIndex];
    const isIntro = currentItem?.title === false;

    return (
      <div className="p-4 md:p-6 relative bg-gradient-to-br from-[#37937e] to-[#2a7a68] flex flex-col items-start text-white rounded-2xl  h-full min-h-[250px] justify-between">
        <div>
          {isIntro ? (
            // Render category title for the intro item
            <h3 className="font-bold text-xl md:text-3xl text-start mb-4">
              {currentItem?.category}
            </h3>
          ) : (
            // Render specific title for sub-items
            <h4 className="font-semibold text-lg md:text-xl text-start mb-2">
              {currentItem?.title}
            </h4>
          )}
          {/* Render description for the current item */}
          <p className="text-sm md:text-lg">
            {currentItem?.description}
          </p>
        </div>

        {/* Progress indicators for the auto-changing content */}
        {/* These dots are for content within each slide, not the main slider */}
        <div className="mt-4 w-full flex justify-center">
          <div className="flex gap-1 md:gap-2">
            {slideData.map((_, idx) => (
              <div
                key={`content-dot-${idx}`}
                className={`h-1 md:h-2 rounded-full transition-all duration-500 ${
                  currentContentIndex === idx ? "bg-white w-6 md:w-8" : "bg-white/50 w-2 md:w-3"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Function to render a single desktop slide layout
  const renderDesktopSlide = (slideData, images) => {
    return (
      <div className="bg-cover w-full py-4 md:py-8">
        <div className="w-full max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Left Container (Images) */}
            <div className="flex flex-col justify-center items-center bg-white  p-4 rounded-2xl transition-all duration-300 hover:shadow-xl">
              <p className="text-lg md:text-xl font-semibold text-center mb-4 text-gray-800">
                {slideData[0]?.category}
              </p>
              <img
                src={images.left}
                alt={slideData[0]?.category || "Category image"}
                className="w-full max-w-xs h-auto rounded-lg transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>

            {/* Center Container (Auto-Changing Content) */}
            <div className="h-full min-h-[280px]">
              {renderSlideContent(slideData)}
            </div>

            {/* Right Container (Images) */}
            <div className="flex flex-col justify-center items-center">
              <img
                src={images.right}
                alt={slideData[0]?.category || "Category image"}
                className="w-full max-w-xs h-auto rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Function to render a single mobile slide layout
  const renderMobileSlide = (slideData, images) => {
    return (
      <div className="px-4 py-6">
        <div className="bg-white rounded-2xl  overflow-hidden">
          {/* Category Title */}
          <div className="bg-gradient-to-r from-[#37937e] to-[#2a7a68] p-4 text-center">
            <h3 className="text-xl font-bold text-white">
              {slideData[0]?.category}
            </h3>
          </div>

          {/* Images */}
          <div className="p-4 flex flex-col gap-4">
            <div className="flex justify-center">
              <img
                src={images.left}
                alt={slideData[0]?.category || "Category image"}
                className="w-full max-w-xs h-auto rounded-lg"
                loading="lazy"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={images.right}
                alt={slideData[0]?.category || "Category image"}
                className="w-full max-w-xs h-auto rounded-lg"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-4 min-h-[200px]">
            {renderSlideContent(slideData)}
          </div>
        </div>
      </div>
    );
  };

  // Current slide's data and images
  const currentSlideData = allSlidesData[currentSlideIndex];
  const currentSlideImages = slideImages[currentSlideIndex];

  return (
    <>
      {/* Desktop Version */}
      <div className="slider-container relative hidden md:block w-full">
        {renderDesktopSlide(currentSlideData, currentSlideImages)}

        {/* Custom Navigation Arrows */}
        <button
          className="absolute top-1/2 -left-4 md:-left-8 z-10 cursor-pointer text-xl md:text-2xl text-[#635ad9] flex justify-center items-center h-8 w-8 md:h-10 md:w-10 rounded-full border border-[#635ad9] transition-all duration-300 hover:bg-[#635ad9] hover:text-white hover:scale-110 shadow-md transform -translate-y-1/2"
          onClick={goToPrevSlide}
          aria-label="Previous slide"
        >
          {/* SVG for left arrow */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          className="absolute top-1/2 -right-4 md:-right-8 z-10 cursor-pointer text-xl md:text-2xl text-white bg-[#635ad9] flex justify-center items-center h-8 w-8 md:h-10 md:w-10 rounded-full transition-all duration-300 hover:bg-[#4f47c9] hover:scale-110 shadow-md transform -translate-y-1/2"
          onClick={goToNextSlide}
          aria-label="Next slide"
        >
          {/* SVG for right arrow */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5 15.75 12l-7.5 7.5" />
          </svg>
        </button>

        {/* Custom Dots for main slide navigation - HIDDEN */}
        {/*
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 mt-4">
          {allSlidesData.map((_, index) => (
            <button
              key={`main-dot-${index}`}
              onClick={() => goToSlide(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentSlideIndex === index ? "bg-[#635ad9] scale-125" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
        */}
      </div>

      {/* Mobile Version */}
      <div className="block md:hidden relative w-full">
        {renderMobileSlide(currentSlideData, currentSlideImages)}

        {/* Mobile Custom Navigation Arrows */}
        <button
          className="absolute top-1/2 -left-4 z-10 cursor-pointer text-xl text-[#635ad9] flex justify-center items-center h-8 w-8 rounded-full border border-[#635ad9] transition-all duration-300 hover:bg-[#635ad9] hover:text-white hover:scale-110 shadow-md transform -translate-y-1/2"
          onClick={goToPrevSlide}
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          className="absolute top-1/2 -right-4 z-10 cursor-pointer text-xl text-white bg-[#635ad9] flex justify-center items-center h-8 w-8 rounded-full transition-all duration-300 hover:bg-[#4f47c9] hover:scale-110 shadow-md transform -translate-y-1/2"
          onClick={goToNextSlide}
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5 15.75 12l-7.5 7.5" />
          </svg>
        </button>

        {/* Mobile Custom Dots for main slide navigation - HIDDEN */}
        {/*
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 mt-4">
          {allSlidesData.map((_, index) => (
            <button
              key={`mobile-main-dot-${index}`}
              onClick={() => goToSlide(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentSlideIndex === index ? "bg-[#635ad9] scale-125" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
        */}
      </div>
    </>
  );
};

export default GraphicSlider;
