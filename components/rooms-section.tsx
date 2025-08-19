import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wifi, Car, Coffee, Tv, Bath, Users } from "lucide-react"

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    price: "$299",
    image: "/images/deluxe-room-1.png",
    description: "Elegant comfort with premium amenities and stunning city views.",
    features: ["King Bed", "City View", "35 sqm", "Free WiFi"],
    amenities: [Wifi, Coffee, Tv, Bath],
  },
  {
    id: 2,
    name: "Executive Suite",
    price: "$599",
    image: "/luxury-hotel-suite.png",
    description: "Spacious suite with separate living area and executive privileges.",
    features: ["Separate Living Area", "Executive Lounge Access", "65 sqm", "Premium Amenities"],
    amenities: [Wifi, Coffee, Tv, Bath, Car],
  },
  {
    id: 3,
    name: "Presidential Suite",
    price: "$1,299",
    image: "/luxury-presidential-suite.png",
    description: "Ultimate luxury with panoramic views and personalized service.",
    features: ["Panoramic Views", "Butler Service", "120 sqm", "Private Terrace"],
    amenities: [Wifi, Coffee, Tv, Bath, Car, Users],
  },
]

export function RoomsSection() {
  return (
    <section id="rooms" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Luxury Accommodations</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose from our carefully curated selection of rooms and suites, each designed to provide the ultimate in
            comfort and sophistication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={room.image || "/placeholder.svg"} alt={room.name} className="w-full h-64 object-cover" />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">{room.price}/night</Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-2xl font-serif">{room.name}</CardTitle>
                <p className="text-muted-foreground">{room.description}</p>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Amenities</h4>
                    <div className="flex gap-3">
                      {room.amenities.map((Icon, index) => (
                        <Icon key={index} className="h-5 w-5 text-muted-foreground" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90">Book This Room</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
