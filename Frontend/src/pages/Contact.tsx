import { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const formRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Replace these with your actual EmailJS service, template, and user IDs
      const serviceId = 'service_5lt8xqr';
      const templateId = 'template_sol9woo';
      const userId = 'N5xJqnbV7zxBcKMHJ';
      
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_name: 'Nexlink Support',
      };

      await emailjs.send(serviceId, templateId, templateParams, userId);
      
      // Success message
      toast({
        title: "Success!",
        description: "Your message has been sent. We'll get back to you soon.",
        variant: "default",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      
      if (formRef.current) {
        formRef.current.reset();
      }
    } catch (error) {
      console.error('Error sending email:', error);
      
      // Error message
      toast({
        title: "Error!",
        description: "Failed to send your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-tech-blue mb-2">Contact Us</h1>
            <p className="text-tech-gray mb-8">
              Have questions or need assistance? Get in touch with our team.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md">
                <div className="h-12 w-12 rounded-full bg-tech-accent/20 flex items-center justify-center mb-4">
                  <Phone className="h-6 w-6 text-tech-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Phone</h3>
                <p className="text-tech-gray">077 803 2973</p>
                <p className="text-tech-gray">Mon-Fri: 9AM - 6PM</p>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md">
                <div className="h-12 w-12 rounded-full bg-tech-accent/20 flex items-center justify-center mb-4">
                  <Mail className="h-6 w-6 text-tech-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Email</h3>
                <p className="text-tech-gray">chamalkadila@gmail.com</p>
                
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md">
                <div className="h-12 w-12 rounded-full bg-tech-accent/20 flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-tech-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Location</h3>
                <p className="text-tech-gray">32/2 Main Street</p>
                <p className="text-tech-gray">Kandy, Sri Lanka</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="md:col-span-2 bg-tech-blue text-white p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">Get In Touch</h2>
                <p className="mb-6">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 mr-3 text-tech-accent" />
                    <span>077 803 2973</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-tech-accent" />
                    <span>chamalkadila@gmail.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-3 text-tech-accent" />
                    <span>32/2 Main Street, Kandy</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-3 bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold text-tech-blue mb-4">Send a Message</h2>
                <form ref={formRef} onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="name" className="block mb-2 text-sm font-medium">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block mb-2 text-sm font-medium">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="subject" className="block mb-2 text-sm font-medium">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block mb-2 text-sm font-medium">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message..."
                      rows={5}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="bg-tech-blue hover:bg-tech-navy"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;