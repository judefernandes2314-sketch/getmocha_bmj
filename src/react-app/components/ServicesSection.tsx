import { Smartphone, Laptop, Tv, Wind, WashingMachine, Microwave, Battery, Cable } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Mobile Phones & Tablets",
    items: ["Smartphones", "Tablets", "Feature phones", "Smart watches"],
    color: "bg-blue-500",
  },
  {
    icon: Laptop,
    title: "Computers & Laptops",
    items: ["Desktop computers", "Laptops", "Monitors", "Printers"],
    color: "bg-purple-500",
  },
  {
    icon: Tv,
    title: "TVs & Displays",
    items: ["LED/LCD TVs", "CRT TVs", "Projectors", "Display screens"],
    color: "bg-pink-500",
  },
  {
    icon: Wind,
    title: "AC & Refrigerators",
    items: ["Air conditioners", "Refrigerators", "Coolers", "Freezers"],
    color: "bg-cyan-500",
  },
  {
    icon: WashingMachine,
    title: "Large Appliances",
    items: ["Washing machines", "Dryers", "Dishwashers", "Water heaters"],
    color: "bg-orange-500",
  },
  {
    icon: Microwave,
    title: "Kitchen Appliances",
    items: ["Microwaves", "Mixers", "Toasters", "Coffee machines"],
    color: "bg-red-500",
  },
  {
    icon: Battery,
    title: "Batteries & UPS",
    items: ["Laptop batteries", "UPS systems", "Inverters", "Power banks"],
    color: "bg-yellow-500",
  },
  {
    icon: Cable,
    title: "Cables & Accessories",
    items: ["Chargers", "Cables", "Adapters", "Peripherals"],
    color: "bg-green-500",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">What We Collect</span>
          <h2 
            className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            E-Waste Items We <span className="text-primary">Recycle</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From old mobile phones to large appliances, we accept all types of electronic waste. 
            Our electronic waste pickup service covers everything you need to dispose of responsibly.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20"
            >
              <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
                {service.title}
              </h3>
              <ul className="space-y-1.5">
                {service.items.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Don't see your item listed? We accept all types of e-waste!
          </p>
          <a href="#schedule">
            <button className="inline-flex items-center gap-2 bg-primary hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
              Schedule Your Free Pickup
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
