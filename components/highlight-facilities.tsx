"use client"

import { services } from "@/lib/model"
import { Card } from "@/components/ui/card"
import { Waves, Utensils, Heart, Crown, ArrowRight } from "lucide-react"

const iconMap = {
  waves: Waves,
  utensils: Utensils,
  heart: Heart,
  crown: Crown,
}

export function HighlightFacilities() {
  return (
    <section className="py-24 px-4 bg-slate-50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-medium text-slate-500 tracking-wide uppercase mb-4 block">
            Premium Facilities
          </span>
          <h2 className="text-5xl md:text-6xl font-serif font-light text-slate-900 mb-6 text-balance">
            Exceptional Experiences Await
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            Discover our world-class amenities designed to elevate every moment of your stay and celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            return (
              <Card
                key={service.id}
                className="group cursor-pointer overflow-hidden bg-white border border-slate-200 hover-minimal animate-fade-in w-full"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row w-full">
                  <div className="relative md:w-1/2 overflow-hidden">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.name}
                      className="w-full h-64 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/95 backdrop-blur-sm">
                          <IconComponent className="w-5 h-5 text-slate-800" />
                        </div>
                        <h3 className="text-xl font-serif font-normal text-white">{service.name}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="md:w-1/2 p-8 flex flex-col justify-center w-full">
                    <h4 className="text-2xl font-serif font-normal text-slate-900 mb-4">{service.description}</h4>
                    <p className="text-slate-600 mb-6 leading-relaxed font-light">
                      Experience excellence with our {service.name.toLowerCase()} facilities, designed for your comfort
                      and enjoyment.
                    </p>

                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-slate-700 font-light">
                          <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-2 text-slate-900 font-medium group-hover:gap-3 transition-all duration-200">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
