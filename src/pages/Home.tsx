import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import EmailVerifier from "@/components/email/EmailVerifier";
import { 
  CheckCircle, 
  Shield, 
  Zap, 
  Users, 
  Globe,
  Star,
  TrendingUp,
  Clock,
  Mail
} from "lucide-react";
import heroImage from "@/assets/hero-email-verify.jpg";

const Home = () => {
  const features = [
    {
      icon: <CheckCircle className="h-8 w-8 text-green-500" />,
      title: "99% Accuracy",
      description: "Industry-leading accuracy with real-time verification"
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Lightning Fast",
      description: "Verify emails in milliseconds with our optimized API"
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Secure & Compliant",
      description: "SOC 2 certified with GDPR compliance"
    },
    {
      icon: <Globe className="h-8 w-8 text-purple-500" />,
      title: "Global Coverage",
      description: "Support for international email domains worldwide"
    }
  ];

  const stats = [
    { label: "Emails Verified", value: "50M+", icon: <Mail className="h-6 w-6" /> },
    { label: "Happy Customers", value: "25K+", icon: <Users className="h-6 w-6" /> },
    { label: "Uptime", value: "99.9%", icon: <TrendingUp className="h-6 w-6" /> },
    { label: "Response Time", value: "<100ms", icon: <Clock className="h-6 w-6" /> }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director at TechCorp",
      content: "VerifyMail helped us improve our email deliverability by 40%. The accuracy is incredible!",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "CTO at StartupXYZ",
      content: "Easy integration and lightning-fast results. Exactly what we needed for our email campaigns.",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Email Marketing Manager",
      content: "The bulk verification feature saved us hours of work. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  ✨ Most Accurate Email Verification
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Verify emails with{" "}
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    99% accuracy
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Clean your email lists, improve deliverability, and boost your marketing ROI with our real-time email verification service.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-accent shadow-purple">
                  Start Free Trial
                  <CheckCircle className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                🎉 <strong>100 free verifications</strong> monthly • No credit card required
              </p>
            </div>

            <div className="relative animate-scale-in">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Email Verification Dashboard" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-primary rounded-full animate-float opacity-20" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-accent rounded-full animate-float opacity-30" />
            </div>
          </div>
        </div>
      </section>

      {/* Email Verifier Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Test our email validator
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Try our email verification service for free. Enter an email address or upload your list to see the magic happen.
            </p>
          </div>
          <EmailVerifier />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why choose VerifyMail?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide the most accurate and fast email verification service with enterprise-grade security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-purple transition-all duration-300 hover:scale-105">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2 text-primary">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Trusted by thousands of businesses
            </h2>
            <p className="text-lg text-muted-foreground">
              See what our customers say about VerifyMail
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-purple transition-all duration-300">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-purple text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to clean your email list?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of businesses using VerifyMail to improve their email deliverability and marketing ROI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;