import { useState } from "react";
import { MapPin, User, Package, Hash, Send, CheckCircle } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";

const eWasteCategories = [
  { value: "mobile", label: "Mobile Phones & Tablets" },
  { value: "laptop", label: "Laptops & Computers" },
  { value: "tv", label: "TVs & Monitors" },
  { value: "ac", label: "AC & Refrigerators" },
  { value: "washing", label: "Washing Machines" },
  { value: "kitchen", label: "Kitchen Appliances" },
  { value: "batteries", label: "Batteries & UPS" },
  { value: "cables", label: "Cables & Chargers" },
  { value: "other", label: "Other Electronics" },
];

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", 
  "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow",
  "Surat", "Nagpur", "Indore", "Bhopal", "Other"
];

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    itemType: "",
    quantity: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call - will be connected to backend later
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <section id="schedule" className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center border border-emerald-100">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
              Thank You!
            </h3>
            <p className="text-muted-foreground mb-6">
              Your e-waste pickup request has been received. Our team will contact you within 24 hours to confirm the pickup schedule.
            </p>
            <Button 
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: "", phone: "", city: "", itemType: "", quantity: "" });
              }}
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              Schedule Another Pickup
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="schedule" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Schedule Your <span className="text-primary">Free Pickup</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book your free doorstep e-waste collection service. We offer electronic waste pickup service 
            across 100+ cities in India. Fill the form and we'll handle the rest!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your 10-digit phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  pattern="[0-9]{10}"
                  className="h-12 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  City / Location
                </Label>
                <select
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  required
                  className="w-full h-12 rounded-xl border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="">Select your city</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="itemType" className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" />
                  E-Waste Item Type
                </Label>
                <select
                  id="itemType"
                  value={formData.itemType}
                  onChange={(e) => setFormData({ ...formData, itemType: e.target.value })}
                  required
                  className="w-full h-12 rounded-xl border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="">Select item category</option>
                  {eWasteCategories.map((cat) => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity" className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-primary" />
                  Quantity (Approx.)
                </Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  placeholder="Number of items"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
              </div>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-14 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-lg rounded-xl shadow-lg"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Schedule Free Pickup
                  </span>
                )}
              </Button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-emerald-100">
              <h3 className="text-lg font-semibold text-foreground mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
                🚛 How It Works
              </h3>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium shrink-0">1</span>
                  <span>Fill the form with your details and e-waste items</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium shrink-0">2</span>
                  <span>Our team confirms pickup date and time slot</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium shrink-0">3</span>
                  <span>We collect e-waste from your doorstep for free</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium shrink-0">4</span>
                  <span>Receive certificate of responsible disposal</span>
                </li>
              </ol>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
                📱 Download the App
              </h3>
              <p className="text-emerald-100 mb-4">
                Get faster service with our mobile app. Track pickups, earn rewards, and manage all your e-waste disposal needs.
              </p>
              <a 
                href="https://play.google.com/store/apps/details?id=com.bookmyjunk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black/20 hover:bg-black/30 transition-colors rounded-xl px-4 py-3"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-emerald-200">GET IT ON</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </a>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-amber-800 mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                ⚡ Quick Tip
              </h3>
              <p className="text-amber-700 text-sm">
                Gather all your old electronics in one place before scheduling. We can pick up multiple items in a single visit, making e-waste recycling near you even more convenient!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
