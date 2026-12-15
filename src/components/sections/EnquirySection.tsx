import React, { useState } from "react";
import { PROGRAMMES } from "./ProgrammesSection/programmes";
import { useEnquiry } from "../../conext/useEnquiry";

type EnquiryFeedback = {
  type: "error" | "success";
  text: string;
};

export default function EnquirySection() {
  const { formData, resetForm, updateEnquiryFormFiled } = useEnquiry();

  const [formFeedback, setFormFeedback] = useState<EnquiryFeedback | null>(
    null,
  );

  const handleEnquirySubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { firstName, lastName, email, phone, programme } = formData;
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !programme
    ) {
      setFormFeedback({
        type: "error",
        text: "Please complete all required fields (*) before submitting your application enquiry.",
      });
      return;
    }

    setFormFeedback({
      type: "success",
      text: `Thank you, ${firstName} ${lastName}! Your admission application for ${programme} has been registered with SHINE Academy Ltd. Our admissions counselor will contact you shortly via ${phone} or ${email}.`,
    });
    resetForm();
  };

  return (
    <section id="enquire" className="py-20 sm:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F6F8FB] rounded-2xl p-7 sm:p-10 shadow-lg border border-slate-200">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">
            Online Admission &amp; Prospectus Enquiry
          </h2>
          <form onSubmit={handleEnquirySubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name *"
                value={formData.firstName}
                onChange={(e) =>
                  updateEnquiryFormFiled("firstName", e.target.value)
                }
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Last Name *"
                value={formData.lastName}
                onChange={(e) =>
                  updateEnquiryFormFiled("lastName", e.target.value)
                }
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) =>
                  updateEnquiryFormFiled("email", e.target.value)
                }
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm"
              />
              <input
                type="tel"
                placeholder="Telephone / WhatsApp *"
                value={formData.phone}
                onChange={(e) =>
                  updateEnquiryFormFiled("phone", e.target.value)
                }
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm"
              />
            </div>

            <select
              value={formData.programme}
              onChange={(e) =>
                updateEnquiryFormFiled("programme", e.target.value)
              }
              className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm"
            >
              <option value="">Select a Programme *</option>
              {PROGRAMMES.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title}
                </option>
              ))}
              <option value="Rajshahi Campus Discount Intake">
                Rajshahi Campus Discount Intake
              </option>
              <option value="Bogura Campus Discount Intake">
                Bogura Campus Discount Intake
              </option>
            </select>

            <textarea
              rows={3}
              placeholder="Message or Questions"
              value={formData.message}
              onChange={(e) =>
                updateEnquiryFormFiled("message", e.target.value)
              }
              className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm"
            />
            {formFeedback && (
              <div
                className={`p-4 rounded-lg text-sm font-medium ${formFeedback.type === "error" ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-900"}`}
              >
                {formFeedback.text}
              </div>
            )}
            <button
              type="submit"
              className="w-full py-4 rounded-lg bg-primary hover:bg-[#173A73] text-white font-bold text-xs uppercase tracking-wider"
            >
              Submit Application Enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
