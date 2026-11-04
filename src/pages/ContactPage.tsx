import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: 'Tirupur, Tamil Nadu',
    assetType: 'Land & Plots',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const messageText = `*BELLBRAY GENERAL ENQUIRY*\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Asset Region: ${formData.location}\n` +
      `Asset Type: ${formData.assetType}\n` +
      `Message: ${formData.message}`;

    const whatsappUrl = `https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}?text=${encodeURIComponent(messageText)}`;
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Operating Headquarters & Communication
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            Contact <span className="text-[#F5A623]">BELLBRAY</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Connect directly with our asset management team in Tirupur, Tamil Nadu. We provide objective guidance on property oversight, scheduled inspections, and maintenance coordination all over India.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-neutral-950 font-display">
                Headquarters & All Over India Operations
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Headquartered in Tirupur, Tamil Nadu, our care coordinators manage property oversight, inspections, and contractor supervision all over India.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone Card */}
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#E09618]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Direct Telephone</div>
                    <a
                      href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                      className="text-base font-bold text-neutral-950 hover:text-[#F5A623] transition-colors font-mono"
                    >
                      {BELLBRAY_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 pl-13">
                  Direct line for owner inquiries and active property updates.
                </div>
              </div>

              {/* Email Card */}
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#E09618]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Official Email</div>
                    <a
                      href={`mailto:${BELLBRAY_CONFIG.contact.email}`}
                      className="text-base font-bold text-neutral-950 hover:text-[#F5A623] transition-colors font-mono text-sm"
                    >
                      {BELLBRAY_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 pl-13">
                  Direct inbox for reports, document reviews, and owner requests.
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#25D366]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">WhatsApp Coordination</div>
                    <a
                      href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-bold text-emerald-700 hover:underline"
                    >
                      Chat with Care Coordinator
                    </a>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 pl-13">
                  Fastest channel for NRI owners across different timezones.
                </div>
              </div>

              {/* Address Card */}
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[#E09618]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Headquarters</div>
                    <div className="text-sm font-bold text-neutral-950">
                      {BELLBRAY_CONFIG.contact.address}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 pl-13">
                  Tirupur, Tamil Nadu, India
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Operational Hours</div>
                    <div className="text-sm font-bold text-neutral-950">
                      {BELLBRAY_CONFIG.contact.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message / Assessment Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-10 text-neutral-900 shadow-sm">
              <div className="border-b border-neutral-100 pb-4 mb-6">
                <span className="text-xs font-mono text-[#E09618] uppercase font-bold">
                  Send Formal Inquiry
                </span>
                <h3 className="text-2xl font-bold font-display mt-1 text-neutral-950">
                  Connect with Bellbray
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Submit details about your asset. Our team will review and reply with structured options.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold font-display text-neutral-950">Inquiry Registered</h4>
                  <p className="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
                    Opening WhatsApp to connect directly with your care coordinator. Thank you for reaching out to Bellbray.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 80723 28211"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="owner@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                        Asset Region
                      </label>
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                      >
                        <option value="Tirupur, Tamil Nadu">Tirupur, Tamil Nadu (HQ)</option>
                        <option value="Tamil Nadu (All Districts)">Tamil Nadu (All Districts)</option>
                        <option value="Karnataka (Bengaluru & beyond)">Karnataka (Bengaluru & beyond)</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Maharashtra (Mumbai / Pune)">Maharashtra (Mumbai / Pune)</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Telangana / Andhra Pradesh">Telangana / Andhra Pradesh</option>
                        <option value="Other State / All Over India">Other State / All Over India</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Asset Type
                    </label>
                    <select
                      value={formData.assetType}
                      onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                    >
                      <option value="Land & Plots">Land & Plots</option>
                      <option value="Residential Villa/House">Residential Villa/House</option>
                      <option value="Commercial Complex">Commercial Complex</option>
                      <option value="Industrial Factory/Shed">Industrial Factory/Shed</option>
                      <option value="Rental Property">Rental Property</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                      Message / Property Specifics
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your property, current status (vacant/tenanted), and any immediate requirements..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Transmit Inquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
