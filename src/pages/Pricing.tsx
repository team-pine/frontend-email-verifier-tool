import { Check, Zap, Crown, Rocket, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout/Layout";

const pricingPlans = [
  {
    name: "Free",
    description: "Perfect for getting started",
    price: "0",
    period: "forever",
    features: [
      "1,000 email verifications",
      "Basic email validation",
      "API access",
      "Standard support",
      "Export results"
    ],
    icon: Gift,
    buttonText: "Get Started Free",
    popular: false,
    gradient: "from-green-500 to-emerald-600"
  },
  {
    name: "Starter",
    description: "Great for small businesses",
    price: "20",
    period: "month",
    features: [
      "10,000 email verifications",
      "Advanced email validation",
      "Real-time API access",
      "Priority support",
      "Bulk upload & export",
      "Detailed analytics"
    ],
    icon: Zap,
    buttonText: "Start Free Trial",
    popular: true,
    gradient: "from-blue-500 to-purple-600"
  },
  {
    name: "Professional",
    description: "Ideal for growing companies",
    price: "45",
    period: "month",
    features: [
      "30,000 email verifications",
      "Premium email validation",
      "High-speed API access",
      "24/7 priority support",
      "Advanced bulk processing",
      "Custom integrations",
      "Team management"
    ],
    icon: Crown,
    buttonText: "Start Free Trial",
    popular: false,
    gradient: "from-purple-500 to-pink-600"
  },
  {
    name: "Enterprise",
    description: "For large scale operations",
    price: "80",
    period: "month",
    features: [
      "Unlimited email verifications",
      "Enterprise-grade validation",
      "Dedicated infrastructure",
      "White-label solution",
      "Custom API endpoints",
      "Dedicated account manager",
      "SLA guarantee",
      "Advanced security features"
    ],
    icon: Rocket,
    buttonText: "Contact Sales",
    popular: false,
    gradient: "from-orange-500 to-red-600"
  }
];

const Pricing = () => {
  return (
    <Layout>
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect plan for your email verification needs. Start with our free plan and scale as you grow.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan, index) => {
              const IconComponent = plan.icon;
              return (
                <Card
                  key={plan.name}
                  className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-purple animate-fade-in ${
                    plan.popular ? "ring-2 ring-primary shadow-glow" : ""
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {plan.popular && (
                    <Badge className="absolute top-4 right-4 bg-gradient-primary">
                      Most Popular
                    </Badge>
                  )}
                  
                  <CardHeader className="text-center pb-2">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <CardDescription className="text-sm">{plan.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="text-center">
                    <div className="mb-6">
                      <span className="text-4xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    
                    <Button
                      className={`w-full mb-6 ${
                        plan.popular
                          ? "bg-gradient-primary hover:shadow-glow"
                          : "bg-gradient-to-r " + plan.gradient
                      } transition-all duration-300`}
                    >
                      {plan.buttonText}
                    </Button>
                    
                    <ul className="space-y-3 text-sm">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-left">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* FAQ Section */}
          <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="text-left">
                <h3 className="font-semibold mb-2">Can I change my plan anytime?</h3>
                <p className="text-muted-foreground">Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.</p>
              </div>
              <div className="text-left">
                <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
                <p className="text-muted-foreground">We offer a 30-day money-back guarantee for all paid plans. No questions asked.</p>
              </div>
              <div className="text-left">
                <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground">We accept all major credit cards, PayPal, and bank transfers for enterprise plans.</p>
              </div>
              <div className="text-left">
                <h3 className="font-semibold mb-2">Is there a free trial?</h3>
                <p className="text-muted-foreground">Yes! All paid plans come with a 14-day free trial. No credit card required to start.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Pricing;