import { Shield, Mail, Users, Zap, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const services = [
  {
    icon: Shield,
    title: "Bulk Email List Verification",
    description: "Clean and validate your entire email database with our advanced verification system. Remove invalid, risky, and harmful email addresses to improve your sender reputation and delivery rates.",
    features: [
      "Real-time email validation",
      "Bounce detection and removal",
      "Spam trap identification",
      "Disposable email filtering",
      "Role-based email detection",
      "Bulk processing up to 1M emails"
    ],
    gradient: "from-blue-500 to-purple-600",
    delay: "0ms"
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Create, send, and track professional email campaigns that engage your audience and drive conversions. Our platform ensures your emails reach the inbox with advanced deliverability features.",
    features: [
      "Drag & drop email builder",
      "Professional templates library",
      "A/B testing capabilities",
      "Advanced segmentation",
      "Automated drip campaigns",
      "Detailed analytics & reporting"
    ],
    gradient: "from-green-500 to-emerald-600",
    delay: "100ms"
  },
  {
    icon: Users,
    title: "Lead Generation",
    description: "Find and capture high-quality leads that are most likely to convert. Our lead generation tools help you identify prospects, gather contact information, and build targeted email lists.",
    features: [
      "Lead scoring algorithms",
      "Contact database enrichment",
      "Social media lead capture",
      "Landing page optimization",
      "CRM integration",
      "Lead nurturing workflows"
    ],
    gradient: "from-purple-500 to-pink-600",
    delay: "200ms"
  },
  {
    icon: Zap,
    title: "Sales Funnel Automation",
    description: "Automate your entire sales process from lead capture to conversion. Create sophisticated workflows that nurture prospects and guide them through your sales funnel automatically.",
    features: [
      "Visual workflow builder",
      "Multi-channel automation",
      "Behavioral triggers",
      "Dynamic content personalization",
      "Sales team notifications",
      "Conversion tracking & optimization"
    ],
    gradient: "from-orange-500 to-red-600",
    delay: "300ms"
  }
];

const Services = () => {
  return (
    <Layout>
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive email marketing solutions to help you build, engage, and convert your audience with confidence.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={service.title}
                  className="overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-purple animate-fade-in group"
                  style={{ animationDelay: service.delay }}
                >
                  <CardHeader className="pb-4">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      className={`w-full bg-gradient-to-r ${service.gradient} hover:shadow-glow transition-all duration-300 group/btn`}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-primary rounded-2xl p-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Email Marketing?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Start with our free plan and experience the power of professional email verification and marketing tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Schedule a Demo
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-20">
            {[
              { number: "99.9%", label: "Accuracy Rate" },
              { number: "50M+", label: "Emails Verified" },
              { number: "10K+", label: "Happy Customers" },
              { number: "24/7", label: "Support Available" }
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${400 + index * 100}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Services;