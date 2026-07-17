import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { User, Shield, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

// ==========================================
// 1. SCHEMAS (Zod validation definitions)
// ==========================================

const profileSchema = z.object({
  fullName: z
    .string()
    .min(3, { message: "Full Name must be at least 3 characters long." }),
  email: z
    .string()
    .min(1, { message: "Email address is required." })
    .email({ message: "Please enter a valid email address." }),
  jobTitle: z.string().optional(),
  biography: z
    .string()
    .max(300, { message: "Biography must be 300 characters or fewer." })
    .optional(),
});

const securitySchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, { message: "Current password is required." }),
    newPassword: z
      .string()
      .min(8, { message: "New password must be at least 8 characters long." })
      .regex(/[A-Z]/, { message: "Must contain at least one uppercase letter." })
      .regex(/[a-z]/, { message: "Must contain at least one lowercase letter." })
      .regex(/[0-9]/, { message: "Must contain at least one number." })
      .regex(/[^A-Za-z0-9]/, { message: "Must contain at least one special character." }),
    confirmNewPassword: z
      .string()
      .min(1, { message: "Please confirm your new password." }),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New passwords do not match.",
    path: ["confirmNewPassword"],
  });

type ProfileFormValues = z.infer<typeof profileSchema>;
type SecurityFormValues = z.infer<typeof securitySchema>;

type Tab = "profile" | "security";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Helper function to trigger self-destructing toast alert
  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  // ==========================================
  // 2. FORM ORCHESTRATION (react-hook-form)
  // ==========================================
  
  // Profile Form
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors, isSubmitting: isProfileSubmitting },
    reset: resetProfile,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "Jane Doe",
      email: "jane.doe@example.com",
      jobTitle: "Senior Frontend Engineer",
      biography: "Passionate about building highly accessible Web applications.",
    },
  });

  // Security Form
  const {
    register: registerSecurity,
    handleSubmit: handleSecuritySubmit,
    formState: { errors: securityErrors, isSubmitting: isSecuritySubmitting },
    reset: resetSecurity,
  } = useForm<SecurityFormValues>({
    resolver: zodResolver(securitySchema),
    mode: "onBlur",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  // ==========================================
  // 3. SUBMISSION HANDLERS (Asynchronous Simulation)
  // ==========================================
  
  const onProfileSubmit = async (data: ProfileFormValues) => {
    // Simulate API round-trip
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Profile data saved successfully:", data);
    showToast("success", "Your profile settings have been updated successfully.");
  };

  const onSecuritySubmit = async (data: SecurityFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Security configuration updated successfully:", data);
    showToast("success", "Your password has been changed successfully.");
    resetSecurity(); // Clean sensitive password inputs after change
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toast Notification Area */}
      {toast && (
        <div
          role="alert"
          aria-live="assertive"
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-lg px-4 py-3 shadow-lg transition-all duration-300 ${
            toast.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-rose-50 border border-rose-200 text-rose-800"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-rose-600 flex-shrink-0" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Header Panel */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Account Settings</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your public identity, email credentials, and login security preferences.
        </p>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Tab Navigation Menu */}
        <nav
          aria-label="Settings sections"
          role="tablist"
          className="flex flex-row space-x-1 border-b border-slate-200 pb-2 md:flex-col md:space-x-0 md:space-y-1 md:border-b-0 md:border-r md:pr-4"
        >
          <button
            id="tab-profile"
            role="tab"
            aria-selected={activeTab === "profile"}
            aria-controls="panel-profile"
            tabIndex={activeTab === "profile" ? 0 : -1}
            onClick={() => {
              setActiveTab("profile");
              setToast(null);
            }}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === "profile"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <User className="h-4 w-4 flex-shrink-0" />
            <span>Public Profile</span>
          </button>

          <button
            id="tab-security"
            role="tab"
            aria-selected={activeTab === "security"}
            aria-controls="panel-security"
            tabIndex={activeTab === "security" ? 0 : -1}
            onClick={() => {
              setActiveTab("security");
              setToast(null);
            }}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === "security"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Shield className="h-4 w-4 flex-shrink-0" />
            <span>Security</span>
          </button>
        </nav>

        {/* Dynamic Panels */}
        <div className="md:col-span-3">
          {/* PROFILE FORM TAB */}
          <div
            id="panel-profile"
            role="tabpanel"
            aria-labelledby="tab-profile"
            hidden={activeTab !== "profile"}
          >
            <form onSubmit={handleProfileSubmit(onProfileSubmit)} noValidate className="space-y-6">
              <div className="bg-white p-6 shadow sm:rounded-lg border border-slate-100">
                <h2 className="text-lg font-medium text-slate-900 border-b border-slate-100 pb-4 mb-6">
                  Public Profile Details
                </h2>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-6">
                  {/* Full Name */}
                  <div className="sm:col-span-4">
                    <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="fullName"
                        aria-required="true"
                        aria-invalid={!!profileErrors.fullName}
                        aria-describedby={profileErrors.fullName ? "fullName-error" : undefined}
                        className={`block w-full rounded-md border px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm ${
                          profileErrors.fullName ? "border-rose-300" : "border-slate-300"
                        }`}
                        {...registerProfile("fullName")}
                      />
                    </div>
                    {profileErrors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {profileErrors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-4">
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="mt-1">
                      <input
                        type="email"
                        id="email"
                        aria-required="true"
                        aria-invalid={!!profileErrors.email}
                        aria-describedby={profileErrors.email ? "email-error" : undefined}
                        className={`block w-full rounded-md border px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm ${
                          profileErrors.email ? "border-rose-300" : "border-slate-300"
                        }`}
                        {...registerProfile("email")}
                      />
                    </div>
                    {profileErrors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {profileErrors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Job Title */}
                  <div className="sm:col-span-4">
                    <label htmlFor="jobTitle" className="block text-sm font-semibold text-slate-700">
                      Job Title
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="jobTitle"
                        className="block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm"
                        {...registerProfile("jobTitle")}
                      />
                    </div>
                  </div>

                  {/* Biography */}
                  <div className="sm:col-span-6">
                    <label htmlFor="biography" className="block text-sm font-semibold text-slate-700">
                      Biography
                    </label>
                    <div className="mt-1">
                      <textarea
                        id="biography"
                        rows={4}
                        aria-describedby={profileErrors.biography ? "biography-error" : undefined}
                        className={`block w-full rounded-md border px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm ${
                          profileErrors.biography ? "border-rose-300" : "border-slate-300"
                        }`}
                        {...registerProfile("biography")}
                      />
                    </div>
                    {profileErrors.biography && (
                      <p id="biography-error" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {profileErrors.biography.message}
                      </p>
                    )}
                    <p className="mt-2 text-xs text-slate-400">Brief summary of your background. Max 300 characters.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => resetProfile()}
                  disabled={isProfileSubmitting}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={isProfileSubmitting}
                  className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProfileSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving changes...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* SECURITY & PASSWORD TAB */}
          <div
            id="panel-security"
            role="tabpanel"
            aria-labelledby="tab-security"
            hidden={activeTab !== "security"}
          >
            <form onSubmit={handleSecuritySubmit(onSecuritySubmit)} noValidate className="space-y-6">
              <div className="bg-white p-6 shadow sm:rounded-lg border border-slate-100">
                <h2 className="text-lg font-medium text-slate-900 border-b border-slate-100 pb-4 mb-6">
                  Update Password Settings
                </h2>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-6">
                  {/* Current Password */}
                  <div className="sm:col-span-4">
                    <label htmlFor="currentPassword" className="block text-sm font-semibold text-slate-700">
                      Current Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        id="currentPassword"
                        autoComplete="current-password"
                        aria-required="true"
                        aria-invalid={!!securityErrors.currentPassword}
                        aria-describedby={securityErrors.currentPassword ? "currentPassword-error" : undefined}
                        className={`block w-full rounded-md border px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm ${
                          securityErrors.currentPassword ? "border-rose-300" : "border-slate-300"
                        }`}
                        {...registerSecurity("currentPassword")}
                      />
                    </div>
                    {securityErrors.currentPassword && (
                      <p id="currentPassword-error" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {securityErrors.currentPassword.message}
                      </p>
                    )}
                  </div>

                  {/* New Password */}
                  <div className="sm:col-span-4">
                    <label htmlFor="newPassword" className="block text-sm font-semibold text-slate-700">
                      New Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        id="newPassword"
                        autoComplete="new-password"
                        aria-required="true"
                        aria-invalid={!!securityErrors.newPassword}
                        aria-describedby={securityErrors.newPassword ? "newPassword-error" : undefined}
                        className={`block w-full rounded-md border px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm ${
                          securityErrors.newPassword ? "border-rose-300" : "border-slate-300"
                        }`}
                        {...registerSecurity("newPassword")}
                      />
                    </div>
                    {securityErrors.newPassword && (
                      <p id="newPassword-error" className="mt-1.5 text-xs text-rose-600 font-medium flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span>{securityErrors.newPassword.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="sm:col-span-4">
                    <label htmlFor="confirmNewPassword" className="block text-sm font-semibold text-slate-700">
                      Confirm New Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        id="confirmNewPassword"
                        autoComplete="new-password"
                        aria-required="true"
                        aria-invalid={!!securityErrors.confirmNewPassword}
                        aria-describedby={securityErrors.confirmNewPassword ? "confirmNewPassword-error" : undefined}
                        className={`block w-full rounded-md border px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm ${
                          securityErrors.confirmNewPassword ? "border-rose-300" : "border-slate-300"
                        }`}
                        {...registerSecurity("confirmNewPassword")}
                      />
                    </div>
                    {securityErrors.confirmNewPassword && (
                      <p id="confirmNewPassword-error" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {securityErrors.confirmNewPassword.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => resetSecurity()}
                  disabled={isSecuritySubmitting}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                >
                  Clear Fields
                </button>
                <button
                  type="submit"
                  disabled={isSecuritySubmitting}
                  className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSecuritySubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Updating password...
                    </>
                  ) : (
                    "Update Password"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}