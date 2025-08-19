import { Card, CardContent } from "@/components/ui/card"
import { Utensils, Waves, Dumbbell, Car, Wifi, Headphones, Sparkles, Shield } from "lucide-react"

const amenities = [
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Michelin-starred restaurant with world-class cuisine",
  },
  {
    icon: Waves,
    title: "Luxury Spa",
    description: "Full-service spa with rejuvenating treatments",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "24/7 state-of-the-art fitness facilities",
  },
  {
    icon: Car,
    title: "Valet Parking",
    description: "Complimentary valet parking service",
  },
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Complimentary high-speed internet throughout",
  },
  {
    icon: Headphones,
    title: "Concierge Service",
    description: "24/7 personalized concierge assistance",
  },
  {
    icon: Sparkles,
    title: "Housekeeping",
    description: "Daily housekeeping and turndown service",
  },
  {
    icon: Shield,
    title: "Security",
    description: "24/7 security and surveillance systems",
  },
]

export function AmenitiesSection() {
  return (
    <section id="amenities" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">World-Class Amenities</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Indulge in our comprehensive range of luxury amenities designed to enhance every moment of your stay with
            us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <amenity.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">{amenity.title}</h3>
                <p className="text-muted-foreground">{amenity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">Exceptional Experiences</h3>
            <p className="text-muted-foreground mb-6">
              Beyond our luxurious accommodations, Grand Luxe Hotel offers a world of experiences designed to create
              unforgettable memories. From our rooftop infinity pool with panoramic city views to our award-winning spa
              treatments.
            </p>
            <p className="text-muted-foreground">
              Our dedicated team ensures that every aspect of your stay exceeds expectations, providing personalized
              service that anticipates your every need.
            </p>
          </div>
          <div>
            <img
              src="/luxury-spa-city-view.png"
              alt="Hotel Amenities"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
