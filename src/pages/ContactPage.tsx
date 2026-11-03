import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: 'Avinashi',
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
    <div className="pt-24 pb-20 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Operating Headquarters & Communication
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-white">
            Contact <span className="text-[#F5A623]">BELLBRAY</span>
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed font-normal">
            Connect directly with our asset management team in Avinashi. We provide objective guidance on property oversight, scheduled inspections, and maintenance coordination.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-white font-display">
                Regional Operating Hub
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Our care coordinators operate throughout the industrial, agricultural, and residential zones of Western Tamil Nadu.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone Card */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-400 uppercase">Direct Telephone</div>
                    <a
                      href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                      className="text-base font-bold text-white hover:text-[#F5A623] transition-colors font-mono"
                    >
                      {BELLBRAY_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 pl-13">
                  Direct line for owner inquiries and active property updates.
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-400 uppercase">WhatsApp Coordination</div>
                    <a
                      href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-bold text-[#25D366] hover:underline"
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
              <div className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#F5A623]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-400 uppercase">Headquarters</div>
                    <div className="text-sm font-bold text-white">
                      {BELLBRAY_CONFIG.contact.address}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 pl-13">
                  Avinashi, Tirupur District, Tamil Nadu — 641654
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-400 uppercase">Operational Hours</div>
                    <div className="text-sm font-bold text-white">
                      {BELLBRAY_CONFIG.contact.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message / Assessment Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-10 text-white">
              <div className="border-b border-neutral-800 pb-4 mb-6">
                <span className="text-xs font-mono text-[#F5A623] uppercase font-bold">
                  Send Formal Inquiry
                </span>
                <h3 className="text-2xl font-bold font-display mt-1">
                  Connect with Bellbray
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Submit details about your asset. Our team will review and reply with structured options.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F5A623]/20 border border-[#F5A623] text-[#F5A623] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold font-display">Inquiry Registered</h4>
                  <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
                    Opening WhatsApp to connect directly with your care coordinator. Thank you for reaching out to Bellbray.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 95004 58882"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="owner@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                        Asset Region
                      </label>
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                      >
                        <option value="Avinashi">Avinashi</option>
                        <option value="Tirupur">Tirupur</option>
                        <option value="Coimbatore">Coimbatore</option>
                        <option value="Palladam">Palladam</option>
                        <option value="Perundurai / Erode">Perundurai / Erode</option>
                        <option value="Other Tamil Nadu">Other Tamil Nadu</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                      Asset Type
                    </label>
                    <select
                      value={formData.assetType}
                      onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                    >
                      <option value="Land & Plots">Land & Plots</option>
                      <option value="Residential Villa/House">Residential Villa/House</option>
                      <option value="Commercial Complex">Commercial Complex</option>
                      <option value="Industrial Factory/Shed">Industrial Factory/Shed</option>
                      <option value="Rental Property">Rental Property</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                      Message / Property Specifics
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your property, current status (vacant/tenanted), and any immediate requirements..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
