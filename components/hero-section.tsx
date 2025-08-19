import { Card, CardContent } from "@/components/ui/card"
import { BookingForm } from "@/components/booking-form"

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/luxury-hotel-lobby.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-12">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Grand Luxe Hotel</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Experience unparalleled luxury and sophistication in the heart of the city
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-background/95 backdrop-blur-sm">
            <CardContent className="p-6">
              <BookingForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
