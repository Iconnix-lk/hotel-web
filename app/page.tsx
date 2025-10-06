import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { SpacesPreview } from "@/components/spaces-preview";
import { HighlightFacilities } from "@/components/highlight-facilities";
import { PackagesSection } from "@/components/packages-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { GallerySection } from "@/components/gallery-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Header />
      <HeroSection />
      <div id="rooms">
        <SpacesPreview />
      </div>
      <div id="facilities">
        <HighlightFacilities />
      </div>
      <div id="events">
        <PackagesSection />
      </div>
      <div id="testimonials">
        <TestimonialsSection />
      </div>
      <div id="gallery">
        <GallerySection />
        <CTASection />
      </div>
      <div id="contact">
        <Footer />
      </div>
    </main>
  );
}
