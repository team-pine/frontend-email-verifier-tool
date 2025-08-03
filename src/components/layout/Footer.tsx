import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Mail, Twitter, Linkedin, Github, Shield, Check, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import logoImage from "@/assets/logo.jpg";
import { toast } from "sonner";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";
import confetti from "canvas-confetti"; // Lightweight confetti library

const apiCall = async (url: string, data: any) => {
  try {
    const response = await axios.post(url, data, { headers: { "Content-Type": "application/json" } });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const confettiRef = useRef<HTMLDivElement>(null);

  // Use Vite's import.meta.env for environment variables
  const RECAPTCHA_SITE_KEY = import.meta.env.REACT_APP_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"; // Fallback to test key
  const isLocalDevelopment = import.meta.env.DEV; // Vite DEV mode flag

  // Validate email format
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle CAPTCHA verification
  const handleRecaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
  };

  // Trigger confetti animation
  const triggerConfetti = () => {
    if (confettiRef.current) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }, // Start from middle of the screen
        colors: ["#ffca28", "#ff7043", "#ab47bc", "#42a5f5"],
        scalar: 1.2,
        duration: 2000,
      });
    }
  };

  // Handle form submission with timestamp
  const handleSubscribe = useCallback(async () => {
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!isLocalDevelopment && !captchaToken) {
      toast.error("Please complete the reCAPTCHA verification");
      return;
    }
    if (!consent) {
      toast.error("Please agree to receive newsletter updates");
      return;
    }

    setIsSubmitting(true);
    const timestamp = new Date().toISOString();
    try {
      const response = await apiCall("http://localhost:3000/api/utility/subscribe-newsletter", {
        email,
        timestamp,
        "g-recaptcha-response": isLocalDevelopment ? "localhost-bypass" : captchaToken,
      });

      if (response.message) {
        toast.success(response.message); // Display the API message
        if (response.message === "Subscribed to newsletter successfully.") {
          triggerConfetti(); // Trigger confetti only for new subscription
        }
        setEmail("");
        setCaptchaToken(null);
        setConsent(false);
      } else {
        toast.error("Subscription failed. No message received from server.");
      }
    } catch (error) {
      const errorMessage = error.message || "An error occurred. Please try again later.";
      console.error("Newsletter subscription error:", error);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [email, captchaToken, consent, isLocalDevelopment]);

  // Define all link arrays
  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ];

  const productLinks = [
    { name: "Email Verification", href: "/services" },
    { name: "Bulk Verification", href: "/bulk" },
    { name: "API Documentation", href: "/docs" },
    { name: "Pricing", href: "/pricing" },
  ];

  const supportLinks = [
    { name: "Help Center", href: "/help" },
    { name: "Status Page", href: "/status" },
    { name: "Contact Support", href: "/support" },
    { name: "Feature Requests", href: "/features" },
  ];

  return (
    <footer className="bg-muted/50 border-t border-border relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Confetti canvas container */}
        <div ref={confettiRef} className="absolute inset-0 pointer-events-none"></div>

        {/* Newsletter Section */}
        <div className="py-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Get the latest updates on email verification best practices and product features.
          </p>
          <div className="flex max-w-md mx-auto gap-2 flex-col items-center">
            <div className="flex w-full gap-2">
              <Input
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                disabled={isSubmitting}
                aria-label="Email for newsletter subscription"
              />
              <Button
                onClick={handleSubscribe}
                className="bg-gradient-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  "Subscribe"
                )}
              </Button>
            </div>
            <ReCAPTCHA
              sitekey={RECAPTCHA_SITE_KEY}
              onChange={handleRecaptchaChange}
              size="invisible"
            />
            <div className="mt-2 flex items-center">
              <input
                type="checkbox"
                id="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                disabled={isSubmitting}
              />
              <label htmlFor="consent" className="text-sm text-muted-foreground ml-2">
               I agree to subscribe and receive regular newsletter updates.
              </label>
            </div>
            {/* Removed the Verifying... text */}
          </div>
        </div>

        <Separator />

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg overflow-hidden">
                <img
                  src={logoImage}
                  alt="VerifyMail"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                VerifyMail
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Professional email verification service trusted by thousands of businesses worldwide.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="py-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                <span>SOC 2 Certified</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-4 w-4" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                <span>99.9% Uptime</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 VerifyMail. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;