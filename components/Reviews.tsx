'use client';

import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const reviews = [
  {
    text: "Ordered flowers online and they were the best bouquet! Impressed everyone around. Highly recommend this flower shop!",
    author: "Ronald Richards",
  },
  {
    text: "Beautiful flowers and very fast delivery. Everything was perfect!",
    author: "Emily Stone",
  },
  {
    text: "Amazing service and stunning bouquets. Will order again.",
    author: "Daniel Cooper",
  },
];

export default function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Handle scroll to update active dot
  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollLeft = scrollRef.current.scrollLeft;
        const width = scrollRef.current.offsetWidth;
        const newIndex = Math.round(scrollLeft / width);
        setActiveIndex(newIndex);
      }
    };

    const scrollContainer = scrollRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Function to scroll to specific review
  const scrollToReview = (index: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: width * index,
        behavior: 'smooth',
      });
    }
  };

  const goToPrevious = () => {
    if (activeIndex > 0) {
      scrollToReview(activeIndex - 1);
    }
  };

  const goToNext = () => {
    if (activeIndex < reviews.length - 1) {
      scrollToReview(activeIndex + 1);
    }
  };

  return (
    <section className="border-t py-24 px-6 border-r border-l">
      
      {/* Google Logo */}
      <div className="flex flex-col items-center mb-8">
        <Image
          src="/images/google-logo.png"   
          alt="Google Reviews"
          width={90}
          height={30}
        />
        <span className="text-xs tracking-widest text-gray-500 mt-1">
          REVIEWS
        </span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-12">
        Our Clients say
      </h2>

      {/* Navigation container with arrows */}
      <div className="relative max-w-5xl mx-auto">
        {/* Left Arrow */}
        <button
          onClick={goToPrevious}
          disabled={activeIndex === 0}
          className={`
            absolute left-0 top-1/2 -translate-y-1/2 z-10
            w-10 h-10 rounded-full border bg-white
            flex items-center justify-center
            transition-all duration-200
            ${activeIndex === 0 
              ? 'opacity-30 cursor-not-allowed' 
              : 'hover:bg-black hover:text-white hover:border-black'}
          `}
          aria-label="Previous review"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={goToNext}
          disabled={activeIndex === reviews.length - 1}
          className={`
            absolute right-0 top-1/2 -translate-y-1/2 z-10
            w-10 h-10 rounded-full border bg-white
            flex items-center justify-center
            transition-all duration-200
            ${activeIndex === reviews.length - 1 
              ? 'opacity-30 cursor-not-allowed' 
              : 'hover:bg-black hover:text-white hover:border-black'}
          `}
          aria-label="Next review"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

      {/* Swipe container */}
      <div
        ref={scrollRef}
        className="
          flex overflow-x-auto scroll-smooth snap-x snap-mandatory
          pb-6 scrollbar-hide
        "
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {reviews.map((review, index) => (
          <div
            key={index}
            className="
              snap-center snap-always shrink-0 w-full
              text-center px-4
            "
          >
            <p className="text-lg sm:text-xl italic leading-relaxed mb-6">
              “{review.text}”
            </p>

            <p className="text-sm text-gray-600">
              – {review.author}
            </p>
          </div>
        ))}
      </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToReview(i)}
            className={`
              w-1.5 h-1.5 rounded-full transition-all duration-300
              ${activeIndex === i ? 'bg-black w-6' : 'bg-gray-300'}
            `}
            aria-label={`Go to review ${i + 1}`}
          />
        ))}
      </div>

      {/* CTA */}
      <div className="flex justify-center mt-12">
        <button className="border px-10 py-3 text-sm hover:bg-black hover:text-white transition">
          READ REVIEWS
        </button>
      </div>
    </section>
  );
}
