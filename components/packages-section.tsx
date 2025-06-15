"use client";

import { eventPackages } from "@/lib/model";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, ArrowRight } from "lucide-react";

export function PackagesSection() {
  return (
    <section className="py-24 px-4 bg-white w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-medium text-slate-500 tracking-wide uppercase mb-4 block">
            Event Packages
          </span>
          <h2 className="text-5xl md:text-6xl font-serif font-light text-slate-900 mb-6 text-balance">
            Curated Celebrations for Every Occasion
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            From intimate gatherings to grand celebrations, our packages are
            designed to make your special day unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {eventPackages.map((pkg, index) => (
            <Card
              key={pkg.id}
              className="group cursor-pointer overflow-hidden bg-white border border-slate-200 hover-minimal animate-scale-in w-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={pkg.image || "/placeholder.svg"}
                  alt={pkg.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-medium tracking-wide uppercase">
                    {pkg.type}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-serif font-normal text-slate-900 mb-3">
                  {pkg.name}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed font-light">
                  {pkg.description}
                </p>

                <div className="flex items-center gap-6 mb-6 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className="font-light">{pkg.guestCapacity}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-light">{pkg.duration}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-medium text-slate-900 mb-3">
                    Package Includes:
                  </p>
                  <ul className="space-y-2">
                    {pkg.inclusions.slice(0, 3).map((inclusion, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-slate-600 font-light"
                      >
                        <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
                        <span>{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-medium text-slate-900">
                    {pkg.priceRange}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-200 border-2 bg-white/10 text-slate-700 hover:bg-slate-800 hover:text-white hover:border-slate-800 transition-all duration-300"
                  >
                    View Details
                    <ArrowRight className="w-3 h-3 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
