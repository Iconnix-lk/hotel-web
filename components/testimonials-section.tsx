"use client"

import { useState, useEffect } from "react"
import { testimonials } from "@/lib/model"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 px-4 bg-slate-50 w-full overflow-hidden">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-20">
          <span className="text-sm font-medium text-slate-500 tracking-wide uppercase mb-4 block">Testimonials</span>
          <h2 className="text-5xl md:text-6xl font-serif font-light text-slate-900 mb-6 text-balance">
            Stories from Our Guests
          </h2>
          <p className="text-xl text-slate-600 font-light">
            Hear from couples and guests who celebrated their most precious moments with us
          </p>
        </div>

        <div className="relative">
          <Card className="bg-white border border-slate-200 overflow-hidden minimal-shadow-lg w-full">
            <CardContent className="p-12 md:p-16">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    index === currentTestimonial
                      ? "opacity-100 transform translate-x-0"
                      : "opacity-0 transform translate-x-full absolute inset-0 p-12 md:p-16"
                  }`}
                >
                  <div className="text-center">
                    <div className="flex justify-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-slate-800 text-slate-800" />
                      ))}
                    </div>

                    <blockquote className="text-2xl md:text-3xl font-serif font-light text-slate-900 mb-8 leading-relaxed text-balance">
                      "{testimonial.comment}"
                    </blockquote>

                    <div className="flex items-center justify-center gap-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="text-left">
                        <h4 className="font-medium text-slate-900">{testimonial.name}</h4>
                        <p className="text-slate-500 text-sm font-light">{testimonial.eventType}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Navigation */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white border border-slate-200 p-3 hover:bg-slate-50 transition-colors duration-200 minimal-shadow"
          >
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white border border-slate-200 p-3 hover:bg-slate-50 transition-colors duration-200 minimal-shadow"
          >
            <ChevronRight className="w-4 h-4 text-slate-600" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 transition-all duration-200 ${
                  index === currentTestimonial ? "bg-slate-800 w-6" : "bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
