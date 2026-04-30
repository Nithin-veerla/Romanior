"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "@medusajs/icons" // Using Medusa icons if available, or use standard SVGs
import { Button } from "@medusajs/ui"

// Define your images here. You can also pass them as props if you prefer.
const slides = [
  {
    id: 1,
    url: "/images/slider-1.jpg", // Place your images in public/images/
    alt: "Slide 1",
    title: "New Collection",
    subtitle: "Discover our latest arrivals"
  },
  {
    id: 2,
    url: "/images/slider-2.jpg",
    alt: "Slide 2",
    title: "Summer Sale",
    subtitle: "Up to 50% off on selected items"
  },
  {
    id: 3,
    url: "/images/slider-3.jpg",
    alt: "Slide 3",
    title: "Exclusive Designs",
    subtitle: "Handcrafted with love"
  },
  {
    id: 4,
    url: "/images/slider-4.jpg",
    alt: "Slide 4",
    title: "Sustainable Fashion",
    subtitle: "Eco-friendly materials"
  }
]

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [currentSlide])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh] overflow-hidden group">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            {/* Background Image */}
            <Image
              src={slide.url}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0} // Load first image immediately
            />
            
            {/* Overlay for text readability */}
            {/* <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center px-4"> */}
              {/* <h2 className="text-white text-2xl sm:text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-white/90 text-sm sm:text-lg md:text-xl drop-shadow-md">
                {slide.subtitle}
              </p> */}
              {/* <Button 
                variant="secondary" 
                className="mt-6 bg-white text-black hover:bg-gray-200"
                onClick={() => console.log("CTA Clicked")}
              >
                Shop Now
              </Button> */}
            {/* </div> */}
          </div>
        ))}
      </div>

      {/* Navigation Arrows (Hidden on mobile, visible on hover/desktop) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
        aria-label="Previous Slide"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
        aria-label="Next Slide"
      >
        <ChevronRight />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              currentSlide === index ? "bg-white scale-125" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageSlider