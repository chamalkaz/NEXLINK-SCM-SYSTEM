
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-tech-blue text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">About NexLink</h1>
              <p className="text-xl text-gray-300">
                Sri Lanka's premier PC hardware supply chain management system, delivering quality components and exceptional service.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-tech-blue mb-6">Our Story</h2>
                <p className="text-tech-gray mb-4">
                  Founded in 2020, Lanka PC Builder emerged from a simple vision: to make high-quality PC components accessible to everyone in Sri Lanka while providing exceptional customer service and technical guidance.
                </p>
                <p className="text-tech-gray mb-4">
                  What started as a small operation has grown into one of Sri Lanka's most trusted sources for PC hardware, with thousands of satisfied customers and partnerships with leading global manufacturers.
                </p>
                <p className="text-tech-gray mb-4">
                  Today, we continue to expand our product offerings while maintaining our commitment to quality, affordability, and customer satisfaction. Our PC Builder tool has helped countless enthusiasts create their dream machines with confidence.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&q=80&w=800" 
                  alt="Team working together" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold text-tech-blue mb-4">Our Mission</h2>
              <p className="text-tech-gray">
                To provide top-quality PC components at competitive prices while delivering an exceptional customer experience through technical expertise and personalized service.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="h-12 w-12 rounded-full bg-tech-accent/20 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-tech-accent" />
                </div>
                <h3 className="text-xl font-semibold text-tech-blue mb-3">Quality Assurance</h3>
                <p className="text-tech-gray">
                  We rigorously test all products and work directly with authorized distributors to ensure authenticity and full warranty coverage.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="h-12 w-12 rounded-full bg-tech-accent/20 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-tech-accent" />
                </div>
                <h3 className="text-xl font-semibold text-tech-blue mb-3">Technical Expertise</h3>
                <p className="text-tech-gray">
                  Our team of certified technicians and PC enthusiasts provides expert advice and support throughout your PC building journey.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="h-12 w-12 rounded-full bg-tech-accent/20 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-tech-accent" />
                </div>
                <h3 className="text-xl font-semibold text-tech-blue mb-3">Customer Satisfaction</h3>
                <p className="text-tech-gray">
                  We prioritize your satisfaction with responsive support, transparent pricing, and a commitment to resolving any issues promptly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-tech-blue mb-4">Why Choose Lanka PC Builder</h2>
              <p className="text-tech-gray max-w-3xl mx-auto">
                We offer more than just PC components. Our commitment to excellence sets us apart.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="bg-tech-accent/20 p-2 rounded-full">
                  <CheckCircle className="h-5 w-5 text-tech-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-tech-blue mb-2">Authentic Products</h3>
                  <p className="text-tech-gray">
                    We source directly from authorized distributors and manufacturers, ensuring you receive genuine products with full warranty support.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-tech-accent/20 p-2 rounded-full">
                  <CheckCircle className="h-5 w-5 text-tech-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-tech-blue mb-2">Competitive Pricing</h3>
                  <p className="text-tech-gray">
                    Our efficient supply chain management allows us to offer fair and transparent pricing on all products.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-tech-accent/20 p-2 rounded-full">
                  <CheckCircle className="h-5 w-5 text-tech-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-tech-blue mb-2">Expert Guidance</h3>
                  <p className="text-tech-gray">
                    Our knowledgeable team helps you select the right components for your needs and budget, avoiding compatibility issues.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-tech-accent/20 p-2 rounded-full">
                  <CheckCircle className="h-5 w-5 text-tech-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-tech-blue mb-2">Islandwide Delivery</h3>
                  <p className="text-tech-gray">
                    We deliver to all regions of Sri Lanka with careful packaging to ensure your components arrive safely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 px-4 bg-tech-blue text-white">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to build your dream PC?</h2>
              <p className="text-gray-300 mb-8">
                Use our interactive PC Builder tool to create your perfect setup.
              </p>
              <Button 
                asChild 
                className="bg-tech-accent hover:bg-tech-accent/90 text-tech-blue font-medium text-lg px-8 py-6"
              >
                <Link to="/build-pc">
                  Start Building Now
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
