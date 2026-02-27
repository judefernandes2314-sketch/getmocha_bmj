import { Shield, Leaf, Award, Users, Truck, Recycle } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: Truck,
      title: "Free Doorstep Collection",
      description: "We offer free e-waste pickup service across 100+ cities in India. No hidden charges, no minimum quantity.",
    },
    {
      icon: Shield,
      title: "Certified & Compliant",
      description: "Government authorized e-waste recycler following all CPCB guidelines for safe e-waste management solutions.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Process",
      description: "100% environment-friendly recycling. Zero landfill policy ensures responsible disposal of electronic waste.",
    },
    {
      icon: Award,
      title: "Data Security",
      description: "Complete data destruction from storage devices. Get certificate of data destruction for peace of mind.",
    },
    {
      icon: Users,
      title: "Corporate Solutions",
      description: "Bulk e-waste disposal for businesses. IT asset disposition services with compliance documentation.",
    },
    {
      icon: Recycle,
      title: "Best E-Waste Recycler",
      description: "Recognized as the best e-waste recycler in Mumbai, Delhi, Bangalore and other major cities.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">About BookMyJunk</span>
          <h2 
            className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            India's Leading <span className="text-primary">E-Waste Management</span> Company
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            BookMyJunk is revolutionizing how India recycles old electronics. We make e-waste disposal 
            services in India accessible, convenient, and completely free. Whether you're wondering 
            how to recycle old electronics or looking for electronic waste pickup service, we've got you covered.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 bg-gradient-to-br from-white to-emerald-50 rounded-2xl border border-emerald-100 hover:shadow-xl hover:border-emerald-200 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
                Our Mission: A Cleaner, Greener India
              </h3>
              <p className="text-emerald-100 mb-6">
                India generates over 3.2 million tonnes of e-waste annually, with only 10% being recycled properly. 
                At BookMyJunk, we're on a mission to change this. Our doorstep e-waste collection service 
                makes it easy for everyone to dispose of electronics responsibly.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Prevent toxic materials from entering landfills</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Recover valuable materials for reuse</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Create awareness about responsible e-waste disposal</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>500+</div>
                <div className="text-emerald-200 text-sm">Tonnes Recycled</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>50K+</div>
                <div className="text-emerald-200 text-sm">Happy Customers</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>100+</div>
                <div className="text-emerald-200 text-sm">Cities Covered</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>24hr</div>
                <div className="text-emerald-200 text-sm">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
