"use client"

import { roomTypes } from "@/lib/model"
import { Card, CardContent } from "@/components/ui/card"
import { Users, ArrowRight } from "lucide-react"

export function SpacesPreview() {
  return (
    <section className="py-24 px-4 bg-white w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-medium text-slate-500 tracking-wide uppercase mb-4 block">Our Spaces</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-slate-900 mb-6 text-balance">
            Thoughtfully Designed for Every Occasion
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            Each space in our collection has been carefully curated to provide the perfect setting for your most
            important moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {roomTypes.map((room, index) => (
            <Card
              key={room.id}
              className="group cursor-pointer overflow-hidden bg-white border border-slate-200 hover-minimal animate-scale-in w-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden w-full">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-medium tracking-wide uppercase">
                    {room.type.replace("-", " ")}
                  </span>
                </div>
              </div>
              <CardContent className="p-6 w-full">
                <h3 className="text-2xl font-serif font-normal text-slate-900 mb-3">{room.name}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed font-light">{room.description}</p>

                <div className="flex items-center justify-between mb-6 w-full">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-light">Up to {room.maxOccupancy} guests</span>
                  </div>
                  <span className="text-lg font-medium text-slate-900">{room.priceRange}</span>
                </div>

                <div className="space-y-2 mb-6 w-full">
                  {room.amenities.slice(0, 3).map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-1 h-1 bg-slate-400 rounded-full flex-shrink-0"></div>
                      <span className="font-light">{amenity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-slate-900 font-medium group-hover:gap-3 transition-all duration-200">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
