import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Mail, 
  Upload, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Download,
  FileText,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { verifyEmail, VerifyEmailResponse, verifyBulkEmails, BulkEmailResponse } from "../../services/api";
import Papa from 'papaparse';
import { Component, ReactNode } from "react";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong. Please try again.</h1>;
    }
    return this.props.children;
  }
}

interface VerificationResult {
  email: string;
  status: "valid" | "invalid" | "risky" | "unknown";
  reason?: string;
  deliverable?: boolean;
  score?: number;
}

const EmailVerifier = () => {
  const [singleEmail, setSingleEmail] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [bulkResults, setBulkResults] = useState<VerificationResult[]>([]);
  const [isBulkProcessing, setIsBulkProcessing] = useState(false);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [emailCount, setEmailCount] = useState<number | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [verificationStats, setVerificationStats] = useState<BulkEmailResponse | null>(null);
  const [displayedEmails, setDisplayedEmails] = useState<VerificationResult[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "valid" | "invalid" | "catchall" | "total">("all");

  const verifySingleEmail = async () => {
    if (!singleEmail) {
      toast.error("Please enter an email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(singleEmail)) {
      toast.error("Invalid email format");
      return;
    }

    setIsVerifying(true);
    try {
      const response: VerifyEmailResponse = await verifyEmail(singleEmail);
      console.log('Verification response:', response);

      let status: "valid" | "invalid" | "risky" | "unknown" = "unknown";
      if (response.isUndetermined) {
        status = "unknown";
      } else if (response.isValid) {
        status = "valid";
      } else {
        status = "invalid";
      }

      const newResult: VerificationResult = {
        email: singleEmail,
        status,
        reason: response.error?.message || (status === "valid" ? "Mailbox exists and is deliverable" : undefined),
        deliverable: status === "valid" ? true : undefined,
        score: status === "valid" ? 95 : (status === "invalid" ? 10 : undefined)
      };

      setResult(newResult);
      toast.success("Email verification complete!");
    } catch (err) {
      console.error('Verification error:', err);
      toast.error(err as string || "Email verification failed");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleBulkUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const maxSize = 50 * 1024 * 1024; // 50MB in bytes
    if (file.size > maxSize) {
      toast.error("File size exceeds 50MB limit", { icon: <XCircle className="h-4 w-4 text-red-500" /> });
      return;
    }
    if (!file.name.endsWith('.csv')) {
      toast.error("Please upload a CSV file", { icon: <XCircle className="h-4 w-4 text-red-500" /> });
      return;
    }

    setIsUploading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        try {
          const headers = result.meta.fields || [];
          let emailColumn: string | undefined;
          const emailHeaders = ['email', 'Email', 'e-mail', 'Email Address'];
          emailColumn = headers.find(header => emailHeaders.includes(header.toLowerCase()));
          if (!emailColumn) {
            emailColumn = headers[0];
            toast.warning(`No email column detected. Using first column (${emailColumn}) as email.`, {
              icon: <AlertTriangle className="h-4 w-4 text-yellow-500" />
            });
          }

          const emails = result.data
            .map((row: any) => row[emailColumn])
            .filter((email: string) => email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
          setEmailCount(emails.length);
          setCsvFile(file);
          toast.success("CSV uploaded successfully", { icon: <CheckCircle className="h-4 w-4 text-green-500" /> });
        } catch (err) {
          toast.error("Failed to parse CSV", { icon: <XCircle className="h-4 w-4 text-red-500" /> });
        }
      },
      error: (error) => {
        toast.error(`CSV parsing error: ${error.message}`, { icon: <XCircle className="h-4 w-4 text-red-500" /> });
      },
      chunkSize: 1024 * 1024,
    });
    setIsUploading(false);
  };

  const validateBulkEmails = async () => {
    if (!csvFile) {
      toast.error("Please upload a CSV file first");
      return;
    }
    setIsValidating(true);
    try {
      const response = await verifyBulkEmails(csvFile);
      setVerificationStats(response);

      const mappedResults: VerificationResult[] = [
        ...response.validEmails.list.map((item) => ({
          email: item.email,
          status: item.details.isValid ? "valid" as const : "invalid" as const, // Explicitly typed as union literals
          deliverable: item.details.isValid,
          score: item.details.isValid ? 95 : 10,
        })),
        ...response.invalidEmails.list.map((item) => ({
          email: item.email,
          status: item.reason.isValid ? "valid" as const : "invalid" as const, // Explicitly typed as union literals
          deliverable: item.reason.isValid,
          score: item.reason.isValid ? 95 : 10,
        })),
      ];
      setBulkResults(mappedResults);
      setDisplayedEmails(mappedResults); // Initialize with all emails
      setActiveTab("all");
    } catch (err) {
      toast.error(err as string || "Bulk verification failed");
    } finally {
      setIsValidating(false);
    }
  };

  const clearResults = () => {
    setVerificationStats(null);
    setBulkResults([]);
    setDisplayedEmails([]);
    setActiveTab("all");
    setCsvFile(null);
    setEmailCount(null);
// Re-enable upload input by resetting its value

    const uploadInput = document.querySelector('input[type="file"]') as HTMLInputElement | null;

    if (uploadInput) uploadInput.value = "";

  };

  const filterEmails = (tab: typeof activeTab) => {
    if (!verificationStats) return [];
    switch (tab) {
      case "valid":
        return verificationStats.validEmails.list.map((item) => ({
          email: item.email,
          status: "valid" as const, // Explicitly typed as "valid"
          deliverable: true,
          score: 95,
        }));
      case "invalid":
        return verificationStats.invalidEmails.list.map((item) => ({
          email: item.email,
          status: "invalid" as const, // Explicitly typed as "invalid"
          deliverable: false,
          score: 10,
        }));
      case "catchall":
        return []; // Placeholder; update if catch-all data is added

            case "total":

        return [

          ...verificationStats.validEmails.list.map((item) => ({

            email: item.email,

            status: "valid" as const,

            deliverable: true,

            score: 95,

          })),

          ...verificationStats.invalidEmails.list.map((item) => ({

            email: item.email,

            status: "invalid" as const,

            deliverable: false,

            score: 10,

          })),

        ];

      case "all":
      default:
        return [
          ...verificationStats.validEmails.list.map((item) => ({
            email: item.email,
            status: "valid" as const, // Explicitly typed as "valid"
            deliverable: true,
            score: 95,
          })),
          ...verificationStats.invalidEmails.list.map((item) => ({
            email: item.email,
            status: "invalid" as const, // Explicitly typed as "invalid"
            deliverable: false,
            score: 10,
          })),
        ];
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "invalid":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "risky":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Mail className="h-4 w-4 text-gray-500" />;
    }
  };

const getStatusBadge = (status: string) => {

    const variants = {

      valid: "bg-green-100 text-green-800 border-green-200",

      invalid: "bg-red-100 text-red-800 border-red-200",

      risky: "bg-yellow-100 text-yellow-800 border-yellow-200",

      unknown: "bg-gray-100 text-gray-800 border-gray-200",

      total: "bg-blue-100 text-blue-800 border-blue-200",

      catchall: "bg-purple-100 text-purple-800 border-purple-200",

    };

    return (

      <Badge variant="outline" className={variants[status as keyof typeof variants] || "bg-gray-100 text-gray-800 border-gray-200"}>

        {status.toUpperCase()}

      </Badge>

    );

  };


  const getPopoverContent = (term: string) => {
    switch (term) {
      case 'Valid Emails':
        return "Emails that are verified and can receive mail.";
      case 'Invalid Emails':
        return "Emails that do not exist or are incorrectly formatted.";
      case 'Total Scanned':
        return "Total number of emails processed from the CSV.";
      case 'Catch All Emails':
        return "Emails on domains that accept all addresses (may be risky).";
      case 'Spam Traps':
        return "Emails designed to catch spammers; avoid using these.";
      default:
        return "No description available.";
    }
  };

  return (
    <ErrorBoundary>
      <div className="w-full max-w-4xl mx-auto">
        <Tabs defaultValue="single" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="single" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Single Email
            </TabsTrigger>
            <TabsTrigger value="bulk" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Bulk Upload
            </TabsTrigger>
          </TabsList>

          <TabsContent value="single" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Verify Single Email</h3>
                  <p className="text-muted-foreground">
                    Enter an email address to check its deliverability and validity
                  </p>
                </div>

                <div className="flex gap-2 max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    value={singleEmail}
                    onChange={(e) => setSingleEmail(e.target.value)}
                    className="flex-1"
                  />
                  <Button 
                    onClick={verifySingleEmail}
                    disabled={isVerifying}
                    className="bg-gradient-primary"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify"
                    )}
                  </Button>
                </div>

                {result && (
                  <div className="mt-6 p-4 border rounded-lg bg-card">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(result.status)}
                        <span className="font-medium">{result.email}</span>
                      </div>
                      {getStatusBadge(result.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Deliverable:</span>
                        <span className="ml-2 font-medium">
                          {result.deliverable ? "Yes" : "No"}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Score:</span>
                        <span className="ml-2 font-medium">{result.score}/100</span>
                      </div>
                    </div>
                    
                    {result.reason && (
                      <div className="mt-2 text-sm text-muted-foreground">
                        {result.reason}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="bulk" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Bulk Email Verification</h3>
                  <p className="text-muted-foreground">
                    Upload a CSV file to verify multiple emails at once
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <FileText className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">CSV files only</p>
                    </div>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept=".csv"
                      onChange={handleBulkUpload}
                      disabled={isUploading}
                    />
                  </label>
                </div>

                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Uploading...</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                )}

                {emailCount !== null && (
                  <div className="text-center text-lg font-semibold">
                    Total emails found: {emailCount}
                  </div>
                )}

                {emailCount !== null && (
                  <div className="text-center">
                    <Button
                      onClick={validateBulkEmails}
                      disabled={isValidating || !emailCount}
                      className="bg-gradient-primary"
                    >
                      {isValidating ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Validating Emails...
                        </>
                      ) : (
                        "Start Validating"
                      )}
                    </Button>
                  </div>
                )}

                {verificationStats && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-semibold">Verification Results</h4>
                       <div className="space-x-2">

                        <Button variant="outline" size="sm" onClick={clearResults}>

                          <Download className="h-4 w-4 mr-2" />

                          Clear Results

                        </Button>

                        <Button variant="outline" size="sm" onClick={() => console.log("Download Report clicked")}>

                          <Download className="h-4 w-4 mr-2" />

                          Download Report

                        </Button>

                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Total</p>
                         <Badge

                          variant="outline"

                          className="cursor-pointer"

                          onClick={() => setDisplayedEmails(filterEmails("total"))}

                        >

                          {(verificationStats.validEmails.count || 0) + (verificationStats.invalidEmails.count || 0)}

                        </Badge>

                      </div>

                      <div className="text-center">

                        <p className="text-sm text-muted-foreground">Valid</p>

                        <Badge

                          variant="outline"

                          className="cursor-pointer"

                          onClick={() => setDisplayedEmails(filterEmails("valid"))}

                        >

                          {verificationStats.validEmails.count || 0}

                        </Badge>

                      </div>

                      <div className="text-center">

                        <p className="text-sm text-muted-foreground">Invalid</p>

                        <Badge

                          variant="outline"

                          className="cursor-pointer"

                          onClick={() => setDisplayedEmails(filterEmails("invalid"))}

                        >

                          {verificationStats.invalidEmails.count || 0}

                        </Badge>

                      </div>

                      <div className="text-center">

                        <p className="text-sm text-muted-foreground">Catch-all</p>

                        <Badge

                          variant="outline"

                          className="cursor-pointer"

                          onClick={() => setDisplayedEmails(filterEmails("catchall"))}

                        >

                          {verificationStats.catchAllEmails || 0}

                        </Badge>

                      </div>

                      <div className="text-center">

                        <p className="text-sm text-muted-foreground">Spam Traps</p>

                        <Badge variant="outline">

                          {verificationStats.spamTraps || 0}

                        </Badge>

                      </div>

                    </div>

                    <div className="max-h-60 overflow-y-auto border rounded-lg p-2">
                      {displayedEmails.length > 0 ? (
                        displayedEmails.map((item, index) => (
                          <div

                            key={index}

                            className="flex items-center justify-between p-2 border-b last:border-b-0 min-h-[40px]"

                            role="row"

                            aria-label={`${item.email} - ${item.status}`}

                          >

                            <div className="flex items-center gap-2">

                              {getStatusIcon(item.status)}

                              <span className="font-medium">{item.email}</span>

                            </div>

                            {getStatusBadge(item.status)}

                          </div>
                        ))
                      ) : (
                        <p className="text-center text-muted-foreground">No emails to display</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Alert className="mt-6">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            Free users get 100 verifications per month. Upgrade for unlimited access!
          </AlertDescription>
        </Alert>
      </div>
    </ErrorBoundary>
  );
};

export default EmailVerifier;