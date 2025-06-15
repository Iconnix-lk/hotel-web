export interface RoomType {
  id: string
  name: string
  type: "deluxe" | "suite" | "presidential" | "garden-view"
  image: string
  description: string
  amenities: string[]
  priceRange: string
  maxOccupancy: number
}

export interface EventPackage {
  id: string
  name: string
  type: "wedding" | "engagement" | "corporate" | "private"
  image: string
  description: string
  guestCapacity: string
  inclusions: string[]
  priceRange: string
  duration: string
}

export interface Service {
  id: string
  name: string
  icon: string
  description: string
  image: string
  features: string[]
}

export interface Testimonial {
  id: string
  name: string
  eventType: string
  rating: number
  comment: string
  image: string
  date: string
}

export const roomTypes: RoomType[] = [
  {
    id: "1",
    name: "Royal Heritage Suite",
    type: "presidential",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop",
    description: "Luxurious suite with traditional Sri Lankan décor and modern amenities",
    amenities: ["King Size Bed", "Private Balcony", "Jacuzzi", "Butler Service"],
    priceRange: "$300-500/night",
    maxOccupancy: 4,
  },
  {
    id: "2",
    name: "Garden View Deluxe",
    type: "deluxe",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&h=600&fit=crop",
    description: "Elegant rooms overlooking our tropical gardens",
    amenities: ["Queen Size Bed", "Garden View", "Mini Bar", "Free WiFi"],
    priceRange: "$150-250/night",
    maxOccupancy: 2,
  },
  {
    id: "3",
    name: "Lotus Pavilion Suite",
    type: "suite",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
    description: "Spacious suite with separate living area and cultural artwork",
    amenities: ["Separate Living Room", "Work Desk", "Premium Linens", "Room Service"],
    priceRange: "$200-350/night",
    maxOccupancy: 3,
  },
]

export const eventPackages: EventPackage[] = [
  {
    id: "1",
    name: "Royal Wedding Package",
    type: "wedding",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
    description: "Complete wedding celebration with traditional Sri Lankan elements",
    guestCapacity: "200-500 guests",
    inclusions: ["Grand Ballroom", "Bridal Suite", "Floral Decorations", "Photography", "Traditional Kandyan Dancers"],
    priceRange: "$15,000-35,000",
    duration: "Full Day",
  },
  {
    id: "2",
    name: "Garden Engagement",
    type: "engagement",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop",
    description: "Intimate engagement ceremony in our tropical gardens",
    guestCapacity: "50-150 guests",
    inclusions: ["Garden Venue", "Floral Arch", "Catering", "Sound System", "Lighting"],
    priceRange: "$5,000-12,000",
    duration: "Half Day",
  },
  {
    id: "3",
    name: "Corporate Excellence",
    type: "corporate",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop",
    description: "Professional corporate events with modern facilities",
    guestCapacity: "100-300 guests",
    inclusions: ["Conference Hall", "AV Equipment", "Business Lunch", "WiFi", "Parking"],
    priceRange: "$8,000-20,000",
    duration: "Full Day",
  },
]

export const services: Service[] = [
  {
    id: "1",
    name: "Pool & Spa",
    icon: "waves",
    description: "Elegance Meets Comfort",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
    features: ["Infinity Pool", "Ayurvedic Spa", "Massage Therapy", "Wellness Center"],
  },
  {
    id: "2",
    name: "Fine Dining",
    icon: "utensils",
    description: "Culinary Excellence",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
    features: ["Sri Lankan Cuisine", "International Menu", "Private Dining", "Chef's Table"],
  },
  {
    id: "3",
    name: "Bridal Dressing Room",
    icon: "heart",
    description: "Your Perfect Moment",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
    features: ["Luxury Amenities", "Professional Styling", "Photography Area", "Private Entrance"],
  },
  {
    id: "4",
    name: "Grand Ballroom",
    icon: "crown",
    description: "Majestic Celebrations",
    image: "https://images.unsplash.com/photo-1519167758481-83f29c8c2434?w=800&h=600&fit=crop",
    features: ["500 Guest Capacity", "Crystal Chandeliers", "Dance Floor", "Premium Sound System"],
  },
]

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya & Kasun",
    eventType: "Wedding",
    rating: 5,
    comment:
      "Our dream wedding came true at this magical venue. The traditional Sri Lankan touches made our day unforgettable.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=150&h=150&fit=crop&crop=face",
    date: "2024-01-15",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    eventType: "Corporate Event",
    rating: 5,
    comment: "Professional service and stunning venue. Our international conference was a huge success.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    date: "2024-02-20",
  },
  {
    id: "3",
    name: "Amara & Dinesh",
    eventType: "Engagement",
    rating: 5,
    comment: "The garden setting was absolutely beautiful. Every detail was perfect for our engagement celebration.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    date: "2024-03-10",
  },
]

export const galleryImages = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1519167758481-83f29c8c2434?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop",
]
