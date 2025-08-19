import { Card, CardContent } from "@/components/ui/card"
import { Award, Star, Users, Clock } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">About Grand Luxe</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            For over a century, Grand Luxe Hotel has been synonymous with exceptional hospitality, timeless elegance,
            and uncompromising luxury. Our commitment to excellence has made us a destination of choice for discerning
            travelers worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="p-6">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-semibold mb-2">Award Winning</h3>
              <p className="text-muted-foreground">Recognized globally for excellence in hospitality</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Star className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-semibold mb-2">5-Star Service</h3>
              <p className="text-muted-foreground">Personalized attention to every detail</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-semibold mb-2">Expert Staff</h3>
              <p className="text-muted-foreground">Dedicated professionals at your service</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-semibold mb-2">24/7 Concierge</h3>
              <p className="text-muted-foreground">Round-the-clock assistance for all your needs</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src="/elegant-hotel-interior.png" alt="Hotel Interior" className="rounded-lg shadow-lg w-full h-auto" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">A Legacy of Excellence</h3>
            <p className="text-muted-foreground mb-6">
              Since 1923, Grand Luxe Hotel has been a beacon of sophistication and refinement. Our historic property
              combines timeless architecture with modern amenities, creating an atmosphere of unparalleled luxury.
            </p>
            <p className="text-muted-foreground">
              Every room, every service, and every moment at Grand Luxe is crafted to exceed your expectations. From our
              world-class spa to our Michelin-starred restaurant, we offer experiences that create lasting memories.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
