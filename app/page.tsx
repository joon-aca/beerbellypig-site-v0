import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Heart, Camera, Plane, Globe, Star, Users } from "lucide-react"

export default function Home() {
  const adventures = [
    {
      location: "Italy",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/beerbelly%20in%20Italy%20-%201%20of%201-cZMPeNPVlYboQWsv48q0q9roKrPDjX.jpeg",
      description: "Soaking up the Mediterranean vibes by the beautiful Italian coast",
      flag: "🇮🇹",
    },
    {
      location: "Brazil",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/beerbelly%20in%20Brazil%20-%201%20of%203-c2yGgSMnHBJRj1qHbjQehwtYPlugj1.jpeg",
      description: "Meeting Christ the Redeemer in Rio - what a view!",
      flag: "🇧🇷",
    },
    {
      location: "Cuba",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Results%20for-%20beerbelly%20-%202%20of%207-QyrPJhcZ7aqI65GxdGJURzxoUEtYiN.jpeg",
      description: "Belle and I exploring the colorful streets of Havana",
      flag: "🇨🇺",
    },
    {
      location: "Mexico",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Results%20for-%20beerbelly%20-%204%20of%207-moHolV9MpcJHOjF4fy00gWWwELJRu9.jpeg",
      description: "Discovering historic San Miguel de Allende with Belle",
      flag: "🇲🇽",
    },
    {
      location: "Tropical Paradise",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Results%20for-%20beerbelly%20-%207%20of%207-ISJewIzELb5LEHsgdAI6OkJBCWYM7Z.jpeg",
      description: "Living my best life on pristine beaches",
      flag: "🏝️",
    },
    {
      location: "New England",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Results%20for-%20beerbelly%20-%206%20of%207-o7y2YH6YZOrI87Ru4CDfX4ldUQgXOh.jpeg",
      description: "Waving hello from a charming New England town",
      flag: "🇺🇸",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-pink-500 rounded-full flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-heading font-bold text-2xl bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
              Beerbelly Pig
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#adventures"
              className="text-foreground hover:text-primary transition-all duration-300 font-medium"
            >
              Adventures
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-all duration-300 font-medium">
              About
            </a>
            <a href="#family" className="text-foreground hover:text-primary transition-all duration-300 font-medium">
              Family
            </a>
          </nav>
          <Button className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 shadow-lg">
            <Heart className="w-4 h-4 mr-2" />
            Follow Journey
          </Button>
        </div>
      </header>

      <section className="relative py-32 px-6 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/beerbelly%20in%20Italy%20-%201%20of%201-cZMPeNPVlYboQWsv48q0q9roKrPDjX.jpeg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/70 to-pink-900/80" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <Badge className="mb-8 bg-white/20 backdrop-blur-sm text-white border-white/30 text-base py-2 px-4">
            <Plane className="w-4 h-4 mr-2" />
            World Traveler & Adventure Seeker
          </Badge>
          <h1 className="font-heading font-black text-6xl md:text-8xl lg:text-9xl mb-8 text-balance leading-tight text-white">
            Adventures with{" "}
            <span className="bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
              Beerbelly Pig
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 text-pretty max-w-3xl mx-auto leading-relaxed">
            Join me, Belle, and our little piglet Beauregard as we explore the world, one amazing destination at a time.
            From Brazilian beaches to Italian coastlines, every journey is an adventure worth sharing.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 shadow-xl text-lg py-6 px-8"
            >
              <Camera className="w-5 h-5 mr-2" />
              Explore Adventures
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/30 hover:bg-white/10 text-white text-lg py-6 px-8 bg-white/5 backdrop-blur-sm"
            >
              <MapPin className="w-5 h-5 mr-2" />
              View Travel Map
            </Button>
          </div>
        </div>
      </section>

      <section id="adventures" className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-secondary/10 text-secondary border-secondary/20">Recent Travels</Badge>
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-balance">Latest Adventures</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From tropical beaches to historic cities, here are some of my favorite recent travels around the globe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adventures.map((adventure, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-2xl transition-all duration-500 group border-0 bg-card/50 backdrop-blur-sm"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={adventure.image || "/placeholder.svg"}
                    alt={`Beerbelly Pig in ${adventure.location}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{adventure.flag}</span>
                    <h3 className="font-heading font-bold text-xl">{adventure.location}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{adventure.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 bg-gradient-to-br from-muted/30 to-background">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">About Me</Badge>
              <h2 className="font-heading font-bold text-4xl md:text-5xl mb-8 text-balance">Meet the Traveler</h2>
              <p className="text-lg leading-relaxed mb-8 text-pretty">
                Hey there! I'm Beerbelly Pig, co-founder of Spare Change and a passionate world traveler. Despite what
                my bio says about being vegan (haha, not!), I believe pork is overrated anyway. I love exploring new
                places, trying local cuisines, and sharing my adventures with friends around the globe.
              </p>
              <div className="flex flex-wrap gap-4">
                <Badge
                  variant="secondary"
                  className="text-base py-3 px-6 bg-gradient-to-r from-blue-500/10 to-pink-500/10"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  50+ Countries
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-base py-3 px-6 bg-gradient-to-r from-blue-500/10 to-pink-500/10"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  1000+ Photos
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-base py-3 px-6 bg-gradient-to-r from-blue-500/10 to-pink-500/10"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Endless Memories
                </Badge>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/beerbelly%20in%20Brazil%20-%202%20of%203-zpWgotBygngu0Gw6QXduK7CtWJNJqP.jpeg"
                  alt="Beerbelly Pig on a beautiful beach"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-pink-500 to-blue-500 rounded-full flex items-center justify-center shadow-xl">
                <Star className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="family" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <Badge className="mb-6 bg-secondary/10 text-secondary border-secondary/20">The Squad</Badge>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-16 text-balance">The Travel Family</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-10 text-center border-0 bg-gradient-to-br from-card to-muted/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <Plane className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Beerbelly</h3>
              <p className="text-muted-foreground leading-relaxed">
                The adventurous leader, always ready for the next destination and a good meal!
              </p>
            </Card>
            <Card className="p-10 text-center border-0 bg-gradient-to-br from-card to-muted/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Belle</h3>
              <p className="text-muted-foreground leading-relaxed">
                My wonderful travel partner who captures the best moments and keeps us organized.
              </p>
            </Card>
            <Card className="p-10 text-center border-0 bg-gradient-to-br from-card to-muted/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Beauregard</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our little piglet who brings joy and wonder to every adventure we take together.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        <div className="container mx-auto max-w-5xl text-center relative">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-8 text-balance">
            Ready to Follow Our Journey?
          </h2>
          <p className="text-xl mb-12 opacity-90 text-pretty max-w-3xl mx-auto leading-relaxed">
            Don't miss out on our latest adventures! Follow us on social media and be the first to see where we're
            headed next.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl text-lg py-6 px-8">
              <Users className="w-5 h-5 mr-2" />
              Follow on Twitter
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent text-lg py-6 px-8"
            >
              Subscribe to Updates
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-16 px-6 bg-card/50 backdrop-blur-sm border-t border-border/50">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-pink-500 rounded-full flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <h3 className="font-heading font-bold text-2xl bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
              Beerbelly Pig
            </h3>
          </div>
          <p className="text-muted-foreground mb-8 text-lg">Spreading joy and wanderlust, one adventure at a time.</p>
          <div className="flex justify-center gap-8 text-muted-foreground mb-8">
            <a href="https://x.com/BeerbellyPig" className="hover:text-primary transition-colors text-lg font-medium">
              Twitter
            </a>
            <a href="#" className="hover:text-primary transition-colors text-lg font-medium">
              Instagram
            </a>
            <a href="#" className="hover:text-primary transition-colors text-lg font-medium">
              Travel Blog
            </a>
          </div>
          <div className="pt-8 border-t border-border/50 text-muted-foreground">
            © 2024 Beerbelly Pig. Made with ❤️ for fellow travelers.
          </div>
        </div>
      </footer>
    </div>
  )
}
