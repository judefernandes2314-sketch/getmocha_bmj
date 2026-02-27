import { ArrowRight, Smartphone, Laptop, Monitor, Cpu, Play } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-emerald-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-200/20 rounded-full blur-3xl" />
      
      {/* Floating Icons */}
      <div className="absolute top-32 left-[10%] animate-bounce" style={{ animationDuration: "3s" }}>
        <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <Smartphone className="w-6 h-6 text-primary" />
        </div>
      </div>
      <div className="absolute top-48 right-[15%] animate-bounce" style={{ animationDuration: "4s", animationDelay: "0.5s" }}>
        <div className="w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <Laptop className="w-7 h-7 text-primary" />
        </div>
      </div>
      <div className="absolute bottom-32 left-[20%] animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "1s" }}>
        <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <Monitor className="w-5 h-5 text-primary" />
        </div>
      </div>
      <div className="absolute bottom-48 right-[25%] animate-bounce" style={{ animationDuration: "4.5s", animationDelay: "0.3s" }}>
        <div className="w-11 h-11 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <Cpu className="w-5 h-5 text-primary" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              India's #1 E-Waste Disposal Service
            </div>
            
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              <span className="text-primary">E-Waste Disposal</span>
              <br />
              Services in India
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
              Free doorstep e-waste collection from your home or office. 
              We handle electronic waste pickup service responsibly, ensuring 
              eco-friendly recycling of your old electronics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a href="#schedule">
                <Button size="lg" className="bg-primary hover:bg-emerald-700 text-white font-semibold px-8 py-6 text-lg rounded-xl shadow-lg shadow-emerald-500/25 w-full sm:w-auto">
                  Schedule Free Pickup
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a 
                href="https://play.google.com/store/apps/details?id=com.bookmyjunk" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-6 text-lg rounded-xl w-full sm:w-auto">
                  <Play className="w-5 h-5 mr-2" />
                  Download App
                </Button>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>100% Free</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Certified Recycler</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Pan-India</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Card */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-emerald-100">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-emerald-50 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>50K+</div>
                  <div className="text-sm text-muted-foreground">Pickups Completed</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-amber-500 mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>100+</div>
                  <div className="text-sm text-muted-foreground">Cities Covered</div>
                </div>
                <div className="text-center p-4 bg-teal-50 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-teal-600 mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>500T</div>
                  <div className="text-sm text-muted-foreground">E-Waste Recycled</div>
                </div>
                <div className="text-center p-4 bg-emerald-50 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>4.8★</div>
                  <div className="text-sm text-muted-foreground">Customer Rating</div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl text-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold">Get the App</div>
                    <div className="text-sm text-emerald-100">Schedule pickups in seconds</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
