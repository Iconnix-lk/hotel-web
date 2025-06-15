"use client"

import { useState } from "react"
import { galleryImages } from "@/lib/model"
import { X } from "lucide-react"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section className="w-full overflow-hidden py-24 px-4 bg-white">
      <div className="w-full max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-medium text-slate-500 tracking-wide uppercase mb-4 block">Gallery</span>
          <h2 className="text-5xl md:text-6xl font-serif font-light text-slate-900 mb-6 text-balance">
            Moments Worth Remembering
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            A collection of beautiful moments and elegant spaces that showcase the magic of our venue.
          </p>
        </div>

        <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden bg-slate-100 hover-minimal"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-48 md:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage || "/placeholder.svg"}
                alt="Gallery preview"
                className="max-w-full max-h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 p-2 transition-all duration-200"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
