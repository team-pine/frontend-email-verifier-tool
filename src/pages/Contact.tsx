// src/pages/Contact.tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageCircle,
  Users,
  CircleCheckBig,
  Handshake,
  CreditCard, 
  Zap,
  HelpCircle
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { apiCall } from "@/services/api";
import { ContactFormData } from "@/types/contact";
import { Loader2 } from "lucide-react"; // For loading state
import { Check, X } from "lucide-react"; // For toast icons

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    email: "",
    name: "",
    phone: "",
    message: "",
    company: "",
    enquirySource: "Contact Page",
    enquiryType: "general", // Default to "general" for better UX
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate email format
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(formData.email)) {
      toast.error("Please enter a valid email address", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
      return;
    }
    if (!formData.name || !formData.message) {
      toast.error("Name and message are required", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiCall<{ message: string }>(
        "http://localhost:3000/api/utility/contact-support",
        formData
      );
      toast.success(response.message, {
        icon: <CircleCheckBig className="h-5 w-5 text-green-500" />,
      });
      setFormData({
        email: "",
        name: "",
        phone: "",
        message: "",
        company: "",
        enquirySource: "Contact Page",
        enquiryType: "general",
      });
    } catch (error: any) {
      toast.error(error.message || "Failed to submit support request", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle input changes
  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Us",
      details: "support@verifymail.com",
      description: "Get help from our support team",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri, 9AM-6PM EST",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Visit Us",
      details: "San Francisco, CA",
      description: "123 Technology Street",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Response Time",
      details: "< 24 hours",
      description: "Average response time",
    },
  ];

  const inquiryTypes = [
    { icon: <MessageCircle className="h-5 w-5" />, label: "General Inquiry", value: "general" },
    { icon: <Users className="h-5 w-5" />, label: "Sales", value: "sales" },
        { icon: <Zap className="h-5 w-5" />, label: "Technical Support", value: "support" },
     { icon: <CreditCard className="h-5 w-5" />, label: "Billing & Payment", value: "Billing & Payment" },
    { icon: <HelpCircle className="h-5 w-5" />, label: "Others", value: "Others" },
  ];

  const faqs = [
    {
      question: "How accurate is your email verification?",
      answer: "Our email verification service maintains a 99% accuracy rate through real-time validation and comprehensive deliverability checks.",
    },
    {
      question: "Do you offer API integration?",
      answer: "Yes, we provide a robust REST API with comprehensive documentation and support for all major programming languages.",
    },
    {
      question: "What's your pricing structure?",
      answer: "We offer flexible pricing plans starting with 100 free verifications monthly, with pay-as-you-go and subscription options available.",
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We're SOC 2 certified and GDPR compliant, ensuring your data is protected with enterprise-grade security.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto text-center">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 mb-6">
            Get In Touch
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            We're here to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              help you succeed
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about email verification? Need help with integration? 
            Our team of experts is ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-purple transition-all duration-300">
                <div className="flex justify-center mb-4 text-primary">
                  {info.icon}
                </div>
                <h3 className="font-semibold mb-2">{info.title}</h3>
                <p className="text-lg font-medium text-primary mb-1">{info.details}</p>
                <p className="text-sm text-muted-foreground">{info.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
              <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your Name"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="youremail@company.com"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="8002933186"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company (Optional)</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="Your Company Name"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="enquiryType">Inquiry Type</Label>
                    <Select
                      value={formData.enquiryType}
                      onValueChange={(value) => handleInputChange("enquiryType", value)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        {inquiryTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              {type.icon}
                              {type.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Tell us more about your needs..."
                      className="min-h-[120px]"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-accent"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              </Card>
            </div>

            {/* FAQ Section */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <Card key={index} className="p-6">
                    <h3 className="font-semibold mb-3 text-primary">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </Card>
                ))}
              </div>

              <Card className="p-6 mt-6 bg-primary/5 border-primary/20">
                <div className="flex items-start gap-3">
                  <MessageCircle className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Need immediate help?</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Check out our comprehensive documentation and API guides.
                    </p>
                    <Button variant="outline" size="sm">
                      View Documentation
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card className="p-8 lg:p-12 text-center bg-gradient-purple text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Enterprise Solutions Available
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Need custom integration, dedicated support, or enterprise-grade SLAs? 
              Let's discuss how we can support your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Schedule Demo
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Enterprise Pricing
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Contact;