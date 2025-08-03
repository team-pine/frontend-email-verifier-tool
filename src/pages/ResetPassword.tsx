// src/pages/ResetPassword.tsx
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link, redirect } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, ArrowLeft, Mail } from "lucide-react"; // Added Mail
import { toast } from "sonner";
import { apiCall } from "@/services/api";
import { ResetPasswordData, ResetPasswordResponse } from "@/types/auth";
import { Check, X } from "lucide-react"; // For toast icons
import { Loader2 } from "lucide-react"; // For loading state

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ResetPasswordData>({
    email: searchParams.get("email") || "", // Pre-filled from query param, if provided
    newPassword: "",
    resetToken: searchParams.get("token") || "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate password strength and match
  const isValidPassword = (password: string) => {
    return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPassword(formData.newPassword)) {
      toast.error("Password must be at least 8 characters with uppercase and a number", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
      return;
    }
    if (formData.newPassword !== confirmPassword) {
      toast.error("Passwords do not match", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
      return;
    }
    if (!formData.resetToken) {
      toast.error("Invalid or missing reset token", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
      redirect("/forgot-password");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiCall<ResetPasswordResponse>(
        "http://localhost:3000/api/auth/update-forgotten-password",
        formData
      );
      toast.success(response.message, {
        icon: <Check className="h-5 w-5 text-green-500" />,
      });
      setTimeout(() => navigate("/login", { state: { success: "Password updated successfully" } }), 2000);
    } catch (error: any) {
      if(error.message === "Invalid reset token."){
        toast.error(error.message || "Failed to update password", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
        redirect("/forgot-password");
        return;
      }
      toast.error(error.message || "Failed to update password", {
        icon: <X className="h-5 w-5 text-red-500" />,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
        <div className="w-full max-w-md animate-scale-in">
          <Card className="backdrop-blur-sm bg-background/95 shadow-purple text-center">
            <CardHeader className="space-y-1">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Loader2 className="h-6 w-6 text-primary animate-spin" />
              </div>
              <CardTitle className="text-2xl font-bold">Updating Password...</CardTitle>
              <CardDescription>Please wait</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <Card className="backdrop-blur-sm bg-background/95 shadow-purple">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">Reset Password</CardTitle>
            <CardDescription>
              Enter a new password for your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email field removed or made read-only */}
              {/* <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className="pl-10"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div> */}
              {/* Alternative: Read-only email (uncomment if needed) */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    readOnly // Makes it non-editable
                    className="pl-10 bg-gray-100 cursor-not-allowed"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData((prev) => ({ ...prev, newPassword: e.target.value }))}
                    className="pl-10"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                {!isValidPassword(formData.newPassword) && formData.newPassword && (
                  <p className="text-sm text-red-500">
                    Password must be at least 8 characters with uppercase and a number.
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                {formData.newPassword && confirmPassword && formData.newPassword !== confirmPassword && (
                  <p className="text-sm text-red-500">Passwords do not match.</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                disabled={isSubmitting}
              >
                Update Password
              </Button>
            </form>

            <div className="text-center">
              <Link
                to="/login"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResetPassword;