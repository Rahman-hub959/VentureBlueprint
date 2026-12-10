import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { enquiriesApi } from "../../api/client";
import { useToast } from "../../context/ToastContext";

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [enquiryId, setEnquiryId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number for callback.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await enquiriesApi.create({
        full_name: formData.name.trim(),
        email: formData.email.trim(),
        phone_number: formData.phone.trim(),
        topic: formData.subject.trim(),
        message: formData.message.trim(),
        service_pillar: "GENERAL",
        source: "contact_page",
      });
      setEnquiryId(res.id);
      setSubmitted(true);
      showToast("Inquiry submitted successfully! Confirmation email sent.", "success");
    } catch (err: any) {
      setError(err?.message || "Failed to send support message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
          Get in Touch
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Contact &amp; Support</h1>
        <p className="text-slate-800 dark:text-slate-200 text-sm max-w-lg mx-auto font-medium">
          Have questions about company incorporation, GST, PF/ESI filings, or CorpSetu&apos;s advisory suite? Reach out to our team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-6 space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
          <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Email Inquiries</h4>
          <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">advisory@corpsetu.com</p>
          <span className="text-[10px] text-slate-700 dark:text-slate-300 block font-semibold">Response within 24 business hours</span>
        </div>

        <div className="glass-card p-6 space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
          <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Regulatory Support</h4>
          <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">+91 98765 43210</p>
          <span className="text-[10px] text-slate-700 dark:text-slate-300 block font-semibold">Mon – Sat, 9:00 AM – 7:00 PM IST</span>
        </div>

        <div className="glass-card p-6 space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
          <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Headquarters</h4>
          <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">Hyderabad, Telangana, India</p>
          <span className="text-[10px] text-slate-700 dark:text-slate-300 block font-semibold">CorpSetu Corporate Hub</span>
        </div>
      </div>

      <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-colors">
        {submitted ? (
          <div className="text-center py-10 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Thank You for Reaching Out</h3>
            {enquiryId && (
              <div className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[#0B2559] dark:text-[#E5B842]">
                Reference: {enquiryId}
              </div>
            )}
            <p className="text-sm text-slate-800 dark:text-slate-200 max-w-md mx-auto font-medium">
              Your inquiry has been logged with our advisory desk and an official confirmation has been sent to {formData.email}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
              }}
              className="corpsetu-btn-navy text-xs py-2.5 px-5 mt-2 cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Priya Iyer"
                  className="w-full glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. priya@example.com"
                  className="w-full glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full glass-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">Subject *</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Question regarding Private Limited incorporation dossier"
                className="w-full glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">Message *</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can our CA, CS, and legal team help?"
                className="w-full glass-input"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="glass-button-primary text-xs py-3.5 px-6 font-bold shadow-md inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4 text-white" />
              <span>{submitting ? "Sending..." : "Send Support Message"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
