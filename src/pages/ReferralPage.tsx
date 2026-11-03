import React, { useState } from 'react';
import {
  ShieldCheck,
  Send,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

export const ReferralPage: React.FC = () => {
  const [formData, setFormData] = useState({
    referrerName: '',
    referrerPhone: '',
    referrerEmail: '',
    referrerProfession: 'Individual / Friend / Relative',
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    ownerLocation: 'NRI / Overseas Owner',
    assetType: 'Land & Plots',
    assetLocation: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const messageText = `*BELLBRAY REFERRAL SUBMISSION*\n` +
      `REFERRER DETAILS:\n` +
      `Name: ${formData.referrerName}\n` +
      `Phone: ${formData.referrerPhone}\n` +
      `Email: ${formData.referrerEmail}\n` +
      `Relation/Role: ${formData.referrerProfession}\n\n` +
      `REFERRED OWNER DETAILS:\n` +
      `Owner Name: ${formData.ownerName}\n` +
      `Owner Phone: ${formData.ownerPhone}\n` +
      `Owner Current Location: ${formData.ownerLocation}\n` +
      `Asset Type: ${formData.assetType}\n` +
      `Asset Location: ${formData.assetLocation}\n` +
      `Notes: ${formData.notes || 'None provided'}`;

    const whatsappUrl = `https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}?text=${encodeURIComponent(messageText)}`;
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <Sparkles className="w-4 h-4 text-[#F5A623]" />
            Bellbray Partner & Associate Network
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            Refer an Asset Owner. <br />
            <span className="text-[#F5A623]">Earn With Bellbray.</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Do you know property owners, NRI friends, or families who need reliable local oversight for their land, homes, or commercial buildings in Tamil Nadu or across India? Introduce them to Bellbray and receive formal referral appreciation.
          </p>
        </div>
      </section>

      {/* How the Referral Works - 3 Step Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="yellow-rule mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display">
            How the Referral Program Works
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600">
            A transparent, dignified three-step process built on mutual respect and professional execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Introduce the Owner',
              desc: 'Submit the owner details and property location using the form below, or connect us directly via WhatsApp with their consent.',
            },
            {
              step: '02',
              title: 'We Inspect & Onboard',
              desc: 'Our local care team connects with the owner, completes a baseline on-site property assessment, and tailors their Care Plan.',
            },
            {
              step: '03',
              title: 'Receive Referral Honorarium',
              desc: 'Upon successful agreement, you receive a formal referral bonus or recurring appreciation payout directly into your account.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 sm:p-8 rounded-3xl bg-neutral-50 border border-neutral-200 space-y-3 relative shadow-sm"
            >
              <div className="text-3xl sm:text-4xl font-black font-display text-[#E09618]">
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-neutral-950 font-display">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Referral Submission Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-10 shadow-lg shadow-neutral-200/50">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <span className="text-xs font-mono text-[#E09618] uppercase font-bold">
              Formal Referral Registration
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display mt-1 text-neutral-950">
              Submit a Referral
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Provide the details below. Our corporate relations desk will track this referral under your name.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display text-neutral-950">Referral Successfully Logged!</h3>
              <p className="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
                Thank you, {formData.referrerName}. Opening WhatsApp to share the referral confirmation with our management team.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Referrer Details */}
              <div className="space-y-4">
                <div className="text-xs font-mono text-neutral-900 uppercase font-bold tracking-wider border-b border-neutral-100 pb-2">
                  Part 1: Your Details (Referrer)
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.referrerName}
                      onChange={(e) => setFormData({ ...formData, referrerName: e.target.value })}
                      placeholder="e.g. Anand Sundaram"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Your Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.referrerPhone}
                      onChange={(e) => setFormData({ ...formData, referrerPhone: e.target.value })}
                      placeholder="+91 95004 58882"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.referrerEmail}
                      onChange={(e) => setFormData({ ...formData, referrerEmail: e.target.value })}
                      placeholder="referrer@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Your Profession / Association
                    </label>
                    <select
                      value={formData.referrerProfession}
                      onChange={(e) => setFormData({ ...formData, referrerProfession: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    >
                      <option value="Individual / Friend / Relative">Individual / Friend / Relative</option>
                      <option value="Chartered Accountant (CA) / Financial Advisor">Chartered Accountant (CA) / Financial Advisor</option>
                      <option value="Legal Advisor / Advocate">Legal Advisor / Advocate</option>
                      <option value="Architect / Civil Engineer">Architect / Civil Engineer</option>
                      <option value="Property Consultant / Channel Partner">Property Consultant / Channel Partner</option>
                      <option value="NRI Community Leader / Association">NRI Community Leader / Association</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Referred Owner Details */}
              <div className="space-y-4 pt-2">
                <div className="text-xs font-mono text-neutral-900 uppercase font-bold tracking-wider border-b border-neutral-100 pb-2">
                  Part 2: Property Owner Details (Person You Are Referring)
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Property Owner Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      placeholder="e.g. Suresh Kumar"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Owner Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.ownerPhone}
                      onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                      placeholder="+91 or Overseas number"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Where Does Owner Live?
                    </label>
                    <select
                      value={formData.ownerLocation}
                      onChange={(e) => setFormData({ ...formData, ownerLocation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    >
                      <option value="NRI / USA & Americas">NRI / USA & Americas</option>
                      <option value="NRI / UAE & Middle East">NRI / UAE & Middle East</option>
                      <option value="NRI / Singapore & SE Asia">NRI / Singapore & SE Asia</option>
                      <option value="NRI / UK & Europe">NRI / UK & Europe</option>
                      <option value="Bengaluru / Mumbai / Delhi">Bengaluru / Mumbai / Delhi</option>
                      <option value="Tamil Nadu Resident">Tamil Nadu Resident</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Asset Type
                    </label>
                    <select
                      value={formData.assetType}
                      onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    >
                      <option value="Land & Plots">Land & Plots</option>
                      <option value="Residential Villa / Flat">Residential Villa / Flat</option>
                      <option value="Commercial Complex">Commercial Complex</option>
                      <option value="Industrial Shed / Factory">Industrial Shed / Factory</option>
                      <option value="Multiple Holdings">Multiple Holdings</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Property Location (City / State) *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.assetLocation}
                      onChange={(e) => setFormData({ ...formData, assetLocation: e.target.value })}
                      placeholder="e.g. Coimbatore, Tirupur, Chennai..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Additional Notes / Has the Owner Been Informed?
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Yes, I spoke to them yesterday. They have a vacant plot in Tirupur that needs immediate perimeter inspection..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] text-neutral-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F5A623] inline mr-1" />
                  We contact the owner with highest professional courtesy and respect.
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Referral</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Partner Network FAQ */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-neutral-950 font-display">
              Referral Program FAQs
            </h2>
            <p className="text-xs text-neutral-600">
              Clear policies for our referrers and institutional associates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-white border border-neutral-200 space-y-1.5 shadow-sm">
              <h4 className="font-bold text-neutral-950">When is the referral paid?</h4>
              <p className="text-neutral-600 leading-relaxed">
                Referral payouts are disbursed via bank transfer within 7 business days of the referred client formalizing their Bellbray Care contract.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-neutral-200 space-y-1.5 shadow-sm">
              <h4 className="font-bold text-neutral-950">Can I refer assets anywhere in India?</h4>
              <p className="text-neutral-600 leading-relaxed">
                Yes! While our headquarters is in Tirupur & Coimbatore, our asset care coordination operates all over Tamil Nadu and major economic corridors across India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
