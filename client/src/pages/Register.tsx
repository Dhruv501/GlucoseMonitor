import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { localStorage, UserProfile } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

export default function Register() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  const totalSteps = 7;

  const [formData, setFormData] = useState<Partial<UserProfile>>({
    firstName: "",
    lastName: "",
    clinicianCode: "",
    email: "",
    password: "",
    age: "",
    dueDate: "",
    height: "",
    prePregnancyWeight: "",
    currentWeight: "",
    ethnicity: "",
    diabetesMedication: "",
    otherMedication: "",
  });

  const updateField = (field: keyof UserProfile, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else setLocation("/");
  };

  const handleSubmit = () => {
    localStorage.setUserProfile(formData as UserProfile);
    localStorage.setLoggedIn(true);
    toast({ title: "Account created!", description: "Welcome to GlucoseMama!" });
    setLocation("/dashboard");
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="fixed top-0 left-0 right-0 bg-card border-b border-border p-4 z-10">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            data-testid="button-back"
            className="rounded-xl"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-text-muted mt-1">Step {step} of {totalSteps}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 pt-28 pb-24">
        <Card className="w-full max-w-md p-6 rounded-2xl">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">Personal Information</h2>
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  placeholder="Enter your first name"
                  data-testid="input-firstname"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  placeholder="Enter your last name"
                  data-testid="input-lastname"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">Account Details</h2>
              <div className="space-y-2">
                <Label htmlFor="clinicianCode">Clinician Code<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="clinicianCode"
                  value={formData.clinicianCode}
                  onChange={(e) => updateField("clinicianCode", e.target.value)}
                  placeholder="Enter code provided by clinician"
                  data-testid="input-cliniciancode"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="your.email@example.com"
                  data-testid="input-email"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Create Password<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  placeholder="Create a secure password"
                  data-testid="input-password"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">About You</h2>
              <div className="space-y-2">
                <Label htmlFor="age">Age<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => updateField("age", e.target.value)}
                  placeholder="Your age"
                  data-testid="input-age"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => updateField("dueDate", e.target.value)}
                  data-testid="input-duedate"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">Physical Measurements</h2>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height}
                  onChange={(e) => updateField("height", e.target.value)}
                  placeholder="Height in centimeters"
                  data-testid="input-height"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preWeight">Pre-Pregnancy Weight (kg)<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="preWeight"
                  type="number"
                  value={formData.prePregnancyWeight}
                  onChange={(e) => updateField("prePregnancyWeight", e.target.value)}
                  placeholder="Weight before pregnancy"
                  data-testid="input-preweight"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentWeight">Current Weight (kg)<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="currentWeight"
                  type="number"
                  value={formData.currentWeight}
                  onChange={(e) => updateField("currentWeight", e.target.value)}
                  placeholder="Your current weight"
                  data-testid="input-currentweight"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">Background Information</h2>
              <div className="space-y-2">
                <Label htmlFor="ethnicity">Ethnicity<span className="text-brand-pink ml-1">*</span></Label>
                <Input
                  id="ethnicity"
                  value={formData.ethnicity}
                  onChange={(e) => updateField("ethnicity", e.target.value)}
                  placeholder="Your ethnicity"
                  data-testid="input-ethnicity"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">Medication Information</h2>
              <div className="space-y-2">
                <Label htmlFor="diabetesMed">Diabetes Medication</Label>
                <Input
                  id="diabetesMed"
                  value={formData.diabetesMedication}
                  onChange={(e) => updateField("diabetesMedication", e.target.value)}
                  placeholder="Any medication for diabetes?"
                  data-testid="input-diabetesmed"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherMed">Other Medication</Label>
                <Input
                  id="otherMed"
                  value={formData.otherMedication}
                  onChange={(e) => updateField("otherMedication", e.target.value)}
                  placeholder="Any other medications?"
                  data-testid="input-othermed"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">Ready to Begin!</h2>
              <p className="text-text-muted">
                You're all set! Click "Complete Registration" to start tracking your gestational diabetes journey.
              </p>
              <div className="bg-accent p-4 rounded-xl mt-6">
                <p className="text-sm font-medium mb-2">Your Profile Summary:</p>
                <p className="text-sm text-text-muted">
                  {formData.firstName} {formData.lastName}<br />
                  Due: {formData.dueDate || "Not specified"}<br />
                  Ethnicity: {formData.ethnicity || "Not specified"}
                </p>
              </div>
            </div>
          )}

          <Button
            onClick={step === totalSteps ? handleSubmit : handleNext}
            className="w-full h-12 rounded-xl font-semibold mt-8"
            data-testid="button-continue"
          >
            {step === totalSteps ? "Complete Registration" : "Continue"}
            {step < totalSteps && <ChevronRight className="w-5 h-5 ml-2" />}
          </Button>
        </Card>
      </div>
    </div>
  );
}
