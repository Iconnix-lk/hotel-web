import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-4 bg-slate-900 w-full overflow-hidden">
      <div className="max-w-4xl mx-auto text-center w-full">
        <div className="mb-8">
          <span className="inline-block px-6 py-3 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium tracking-wide uppercase">
            Ready to Begin?
          </span>
        </div>
        <h2 className="text-5xl md:text-6xl font-serif font-light text-white mb-8 text-balance">
          Let's Create Your Perfect Day
        </h2>
        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Our dedicated team is here to help you plan an extraordinary
          celebration that reflects your unique story and vision.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white text-slate-900 hover:bg-slate-50 px-8 py-6 text-base font-medium hover-minimal"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 bg-white/10 text-black border-white/80 text-white hover:bg-white hover:text-slate-900 px-8 py-6 text-base font-medium hover-minimal transition-all duration-300"
          >
            Schedule a Tour
          </Button>
        </div>
      </div>
    </section>
  );
}
