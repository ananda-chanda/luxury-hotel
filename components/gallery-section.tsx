"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    id: 1,
    src: "/luxury-hotel-sunset.png",
    alt: "Hotel Exterior",
    category: "exterior",
  },
  {
    id: 2,
    src: "/luxury-hotel-lobby.png",
    alt: "Grand Lobby",
    category: "interior",
  },
  {
    id: 3,
    src: "/luxury-presidential-suite.png",
    alt: "Presidential Suite",
    category: "rooms",
  },
  {
    id: 4,
    src: "/placeholder-vgrh2.png",
    alt: "Fine Dining Restaurant",
    category: "dining",
  },
  {
    id: 5,
    src: "/luxury-spa-treatment-room.png",
    alt: "Spa Treatment Room",
    category: "spa",
  },
  {
    id: 6,
    src: "/placeholder-zo9bc.png",
    alt: "Rooftop Pool",
    category: "amenities",
  },
  {
    id: 7,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Executive Suite Living Area",
    category: "rooms",
  },
  {
    id: 8,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Grand Ballroom",
    category: "events",
  },
]

const categories = [
  { id: "all", label: "All" },
  { id: "exterior", label: "Exterior" },
  { id: "interior", label: "Interior" },
  { id: "rooms", label: "Rooms" },
  { id: "dining", label: "Dining" },
  { id: "spa", label: "Spa" },
  { id: "amenities", label: "Amenities" },
  { id: "events", label: "Events" },
]

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredImages =
    activeCategory === "all" ? galleryImages : galleryImages.filter((image) => image.category === activeCategory)

  return (
    <section id="gallery" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore the elegance and sophistication of Grand Luxe Hotel through our curated collection of images
            showcasing our finest spaces and experiences.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={activeCategory === category.id ? "bg-primary hover:bg-primary/90" : ""}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <Card key={image.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="relative overflow-hidden">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
