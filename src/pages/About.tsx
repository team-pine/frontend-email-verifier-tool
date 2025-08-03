import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  Shield, 
  Zap,
  Heart,
  Lightbulb
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Security First",
      description: "We prioritize the security and privacy of your data with enterprise-grade protection."
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
      title: "Innovation",
      description: "Constantly improving our technology to provide the most accurate verification service."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Customer Success",
      description: "Your success is our success. We're dedicated to helping you achieve your goals."
    },
    {
      icon: <Globe className="h-8 w-8 text-green-500" />,
      title: "Global Impact",
      description: "Making email marketing more effective for businesses worldwide."
    }
  ];

  const team = [
    {
      name: "Alex Johnson",
      role: "CEO & Founder",
      bio: "Former email marketing executive with 15+ years of experience in deliverability.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      bio: "Ex-Google engineer specializing in large-scale data processing and machine learning.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612c78f?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Michael Rodriguez",
      role: "VP of Engineering",
      bio: "15+ years building scalable infrastructure for high-volume email processing.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Emily Davis",
      role: "Head of Customer Success",
      bio: "Passionate about helping customers maximize their email marketing ROI.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const milestones = [
    { year: "2020", event: "VerifyMail founded with a vision to revolutionize email verification" },
    { year: "2021", event: "Reached 1 million emails verified monthly" },
    { year: "2022", event: "Launched enterprise API with 99.9% uptime SLA" },
    { year: "2023", event: "Achieved SOC 2 compliance and GDPR certification" },
    { year: "2024", event: "Serving 25,000+ customers with 50M+ emails verified" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto text-center">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 mb-6">
            About VerifyMail
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            We're on a mission to make{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              email marketing
            </span>{" "}
            more effective
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Founded in 2020, VerifyMail has grown to become the most trusted email verification service, 
            helping thousands of businesses improve their email deliverability and marketing ROI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-accent">
              Contact Our Team
            </Button>
            <Button variant="outline" size="lg">
              View Careers
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">50M+</div>
              <div className="text-lg text-muted-foreground">Emails Verified</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">25K+</div>
              <div className="text-lg text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">99%</div>
              <div className="text-lg text-muted-foreground">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                To provide the most accurate, fast, and secure email verification service that helps 
                businesses build trust with their customers and achieve better email marketing results.
              </p>
              <p className="text-muted-foreground">
                We believe that clean, verified email lists are the foundation of successful email 
                marketing campaigns. That's why we've built the most advanced email verification 
                technology that combines real-time validation with comprehensive deliverability checks.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-8 w-8 text-accent" />
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                To become the global standard for email verification, empowering businesses of all 
                sizes to connect with their customers through clean, deliverable email communications.
              </p>
              <p className="text-muted-foreground">
                We envision a world where email marketing is more effective, where businesses can 
                confidently reach their customers, and where inbox placement rates are maximized 
                through proper email hygiene practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at VerifyMail
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-purple transition-all duration-300">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind VerifyMail's success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-purple transition-all duration-300">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground">
              Key milestones in VerifyMail's growth story
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {milestone.year}
                  </div>
                  {index !== milestones.length - 1 && (
                    <div className="w-px h-12 bg-border mt-4" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-lg font-semibold mb-2">{milestone.year}</h3>
                  <p className="text-muted-foreground">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-purple text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Join Our Mission
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Whether you're looking to improve your email marketing or join our team, 
            we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Start Your Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              View Open Positions
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;