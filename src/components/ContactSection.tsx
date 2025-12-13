import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, XCircle } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    companyEmail: "",
    phoneNumber: "",
    company: "",
    message: "",
  });

  // OTP verification states
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [isGeneratingOtp, setIsGeneratingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [emailError, setEmailError] = useState("");

  // Additional fields states (shown when OTP section is visible)
  const [companyEmailError, setCompanyEmailError] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("");

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone validation
  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ""));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Clear errors when user types
    if (name === "email") {
      setEmailError("");
    } else if (name === "companyEmail") {
      setCompanyEmailError("");
    } else if (name === "phoneNumber") {
      setPhoneNumberError("");
    }
  };

  // Generate OTP (mock)
  const handleGenerateOtp = async () => {
    if (!form.email.trim()) {
      setEmailError("Please enter your email address");
      return;
    }

    if (!validateEmail(form.email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setEmailError("");
    setIsGeneratingOtp(true);
    setOtpError("");

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate mock OTP (6 digits)
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(mockOtp);
    setOtpGenerated(true);
    setIsGeneratingOtp(false);

    // In a real app, this would be sent to the backend
    // For demo purposes, we'll log it to console
    console.log("Mock OTP generated:", mockOtp);
  };

  // Verify OTP (mock)
  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setOtpError("Please enter the OTP");
      return;
    }

    if (otp.length !== 6) {
      setOtpError("OTP must be 6 digits");
      return;
    }

    setIsVerifyingOtp(true);
    setOtpError("");

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock validation - check if OTP matches
    if (otp === generatedOtp) {
      setOtpVerified(true);
      setOtpError("");
    } else {
      setOtpError("Invalid OTP. Please try again.");
    }

    setIsVerifyingOtp(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate OTP verification
    if (!otpVerified) {
      setOtpError("Please verify your email with OTP first");
      return;
    }

    // Validate company email if OTP section is shown
    if (otpGenerated) {
      if (!form.companyEmail.trim()) {
        setCompanyEmailError("Company email is required");
        return;
      }
      if (!validateEmail(form.companyEmail)) {
        setCompanyEmailError("Please enter a valid company email address");
        return;
      }
    }

    // Validate phone number if OTP section is shown
    if (otpGenerated) {
      if (!form.phoneNumber.trim()) {
        setPhoneNumberError("Mobile number is required");
        return;
      }
      if (!validatePhone(form.phoneNumber)) {
        setPhoneNumberError("Please enter a valid mobile number (10-15 digits)");
        return;
      }
    }

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("Message sent successfully!");
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          companyEmail: "",
          phoneNumber: "",
          company: "",
          message: "",
        });
        // Reset OTP states
        setOtpGenerated(false);
        setOtp("");
        setGeneratedOtp("");
        setOtpVerified(false);
        setOtpError("");
        setEmailError("");
        setCompanyEmailError("");
        setPhoneNumberError("");
      } else {
        alert("Failed to send message.");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending message.");
    }
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="bg-gradient-primary bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to transform your business with AI? Let's discuss how our intelligent agents can solve your unique challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="space-y-8 animate-slide-up">
            <div className="rounded-2xl p-8 border border-border bg-background shadow-md relative z-10">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Send us a message</h3>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                    <Input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                    <Input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    disabled={otpVerified}
                    className={emailError ? "border-destructive" : ""}
                  />
                  {emailError && (
                    <p className="text-sm text-destructive flex items-center gap-1 mt-1">
                      <XCircle className="w-4 h-4" />
                      {emailError}
                    </p>
                  )}
                  {otpVerified && (
                    <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 mt-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Email verified successfully</span>
                    </div>
                  )}
                </div>

                {/* Generate OTP Button - Below Email Field */}
                {!otpVerified && (
                  <div>
                    <Button
                      type="button"
                      onClick={handleGenerateOtp}
                      disabled={isGeneratingOtp || !form.email.trim()}
                      variant="outline"
                      className="w-full"
                    >
                      {isGeneratingOtp ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Generating OTP...
                        </>
                      ) : (
                        "Generate OTP"
                      )}
                    </Button>
                  </div>
                )}

                {/* OTP Section - Shows OTP input and additional fields when OTP is generated */}
                {otpGenerated && (
                  <div className="space-y-6 animate-fade-in">
                    {/* OTP Input Field */}
                    {!otpVerified && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Enter OTP
                          </label>
                          <div className="flex gap-2">
                            <Input
                              type="text"
                              value={otp}
                              onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, "").slice(0, 6);
                                setOtp(value);
                                setOtpError("");
                              }}
                              placeholder="000000"
                              maxLength={6}
                              className={`text-center text-lg tracking-widest font-mono ${otpError ? "border-destructive" : ""}`}
                            />
                            <Button
                              type="button"
                              onClick={handleVerifyOtp}
                              disabled={isVerifyingOtp || otp.length !== 6}
                              variant="glow"
                              className="whitespace-nowrap"
                            >
                              {isVerifyingOtp ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Verifying...
                                </>
                              ) : (
                                "Verify OTP"
                              )}
                            </Button>
                          </div>
                          {otpError && (
                            <p className="text-sm text-destructive flex items-center gap-1 mt-1">
                              <XCircle className="w-4 h-4" />
                              {otpError}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            Enter the 6-digit OTP sent to your email
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Company Email Field - Shown when OTP section is visible */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Company Email
                      </label>
                      <Input
                        name="companyEmail"
                        type="email"
                        value={form.companyEmail}
                        onChange={handleChange}
                        placeholder="company@example.com"
                        required
                        className={companyEmailError ? "border-destructive" : ""}
                      />
                      {companyEmailError && (
                        <p className="text-sm text-destructive flex items-center gap-1 mt-1">
                          <XCircle className="w-4 h-4" />
                          {companyEmailError}
                        </p>
                      )}
                    </div>

                    {/* Mobile Number Field - Shown when OTP section is visible */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mobile Number
                      </label>
                      <Input
                        name="phoneNumber"
                        type="tel"
                        value={form.phoneNumber}
                        onChange={handleChange}
                        placeholder="1234567890"
                        required
                        className={phoneNumberError ? "border-destructive" : ""}
                      />
                      {phoneNumberError && (
                        <p className="text-sm text-destructive flex items-center gap-1 mt-1">
                          <XCircle className="w-4 h-4" />
                          {phoneNumberError}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Company</label>
                  <Input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Project Details</label>
                  <Textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your AI requirements..."
                    required
                    className="resize-none"
                  />
                </div>

                <Button 
                  variant="glow" 
                  className="w-full group" 
                  type="submit"
                  disabled={!otpVerified}
                >
                  <Send className="w-4 h-4 mr-2 transition-transform group-hover:translate-x-1" />
                  {otpVerified ? "Send Message" : "Verify Email to Continue"}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Info (unchanged) */}
          <div className="space-y-8 animate-slide-up" style={{ animationDelay: "200ms" }}>
            <div className="space-y-6">
              <div className="service-card rounded-xl p-6 group">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Email Us</h4>
                    <p className="text-muted-foreground">codora.ai@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="service-card rounded-xl p-6 group">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Call Us</h4>
                    <p className="text-muted-foreground">+91 9984845854</p>
                    <p className="text-muted-foreground">+91 9359572867</p>
                  </div>
                </div>
              </div>

              <div className="service-card rounded-xl p-6 group">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Visit Us</h4>
                    <p className="text-muted-foreground">
                      Vrindapuram, Mathura<br />
                      Uttar Pradesh, India - 281406
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-8 border border-border bg-background shadow-md">
              <h4 className="text-xl font-semibold text-foreground mb-4">Why Choose Codora AI?</h4>
              <div className="space-y-3">
                <div className="flex items-center text-sm"><div className="w-2 h-2 rounded-full bg-secondary mr-3" /><span className="text-muted-foreground">Free initial consultation</span></div>
                <div className="flex items-center text-sm"><div className="w-2 h-2 rounded-full bg-secondary mr-3" /><span className="text-muted-foreground">Custom AI solutions</span></div>
                <div className="flex items-center text-sm"><div className="w-2 h-2 rounded-full bg-secondary mr-3" /><span className="text-muted-foreground">Enterprise-grade security</span></div>
                <div className="flex items-center text-sm"><div className="w-2 h-2 rounded-full bg-secondary mr-3" /><span className="text-muted-foreground">24/7 technical support</span></div>
                <div className="flex items-center text-sm"><div className="w-2 h-2 rounded-full bg-secondary mr-3" /><span className="text-muted-foreground">Proven track record</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
