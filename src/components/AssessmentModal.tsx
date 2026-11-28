import React, { useState } from 'react';
import { X, CheckCircle2, Shield, Send, ArrowRight } from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedAssetType?: string;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({
  isOpen,
  onClose,
  preselectedAssetType = '',
}) => {
  const [formData, setFormData] = useState({
    ownerName: '',
    phone: '',
    email: '',
    ownerLocation: 'NRI / Living Abroad',
    assetType: preselectedAssetType || 'Land & Plots',
    assetState: 'Tirupur, Tamil Nadu (HQ)',
    exactLocation: '',
    propertyStatus: 'Vacant / Unoccupied',
    careLevelPreference: 'Recommend the best level for me',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const messageText = `*BELLBRAY ASSET ASSESSMENT REQUEST*\n` +
      `Owner Name: ${formData.ownerName}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Owner Current Location: ${formData.ownerLocation}\n` +
      `Asset Type: ${formData.assetType}\n` +
      `State/Zone: ${formData.assetState}\n` +
      `Exact City/Locality: ${formData.exactLocation || 'Not specified'}\n` +
      `Property Status: ${formData.propertyStatus}\n` +
      `Preferred Care: ${formData.careLevelPreference}\n` +
      `Specific Notes: ${formData.notes || 'None provided'}`;

    const whatsappUrl = `https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}?text=${encodeURIComponent(messageText)}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-white border border-neutral-200 rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-8 my-4 sm:my-8 text-neutral-900">
        {/* Close Button — High visibility, easy to tap on all mobile screens */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 active:scale-95 border border-neutral-200 text-neutral-700 hover:text-neutral-950 transition-all cursor-pointer shadow-sm z-30 flex items-center justify-center"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 sm:py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold font-subheading text-neutral-950">Assessment Request Received</h3>
            <p className="text-neutral-600 text-sm max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-neutral-950">{formData.ownerName}</strong>. Your property assessment details for <strong className="text-neutral-950">{formData.exactLocation || formData.assetState}</strong> have been logged.
            </p>
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-600 text-left space-y-2 max-w-md mx-auto">
              <div className="font-semibold text-neutral-950 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#F5A623]" /> Next Operational Steps:
              </div>
              <div>1. Our coordinator will review the location details across our All Over India network.</div>
              <div>2. We will contact you via WhatsApp / Phone ({formData.phone}) within 24 hours.</div>
              <div>3. A baseline on-site audit protocol will be scheduled.</div>
            </div>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <a
                href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-sm"
              >
                Open WhatsApp Chat <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs tracking-wider cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-5 border-b border-neutral-100 pb-4">
              <div className="inline-flex items-center gap-2 text-[#E09618] text-xs font-mono font-bold uppercase tracking-wider mb-1">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                All Over India Coverage
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-neutral-950">
                Request an Asset Assessment
              </h2>
              <p className="text-neutral-600 text-xs sm:text-sm mt-1">
                Share details regarding your property. We provide structured, uncompromised care for assets anywhere in India.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Owner / Representative Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210 or +1 408..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Where Do You Currently Live?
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
                    <option value="NRI / Australia & NZ">NRI / Australia & NZ</option>
                    <option value="Other Indian Metro (Bengaluru/Mumbai/Delhi)">Other Indian Metro (Bengaluru/Mumbai/Delhi)</option>
                    <option value="Tamil Nadu Resident (Busy/Distant)">Tamil Nadu Resident (Busy/Distant)</option>
                    <option value="Local (Tirupur / Tamil Nadu)">Local (Tirupur / Tamil Nadu)</option>
                  </select>
                </div>
              </div>

              {/* Enhanced Flexible Location Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Asset Category *
                  </label>
                  <select
                    value={formData.assetType}
                    onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                  >
                    <option value="Land & Plots">Land & Plots</option>
                    <option value="Residential House/Villa">Residential House/Villa</option>
                    <option value="Apartment / Penthouse">Apartment / Penthouse</option>
                    <option value="Commercial Complex/Shop">Commercial Complex/Shop</option>
                    <option value="Industrial Factory/Warehouse">Industrial Factory/Warehouse</option>
                    <option value="Rental Property">Rental Property</option>
                    <option value="Multiple Properties / Portfolio">Multiple Properties / Portfolio</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Asset Region / State *
                  </label>
                  <select
                    value={formData.assetState}
                    onChange={(e) => setFormData({ ...formData, assetState: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                  >
                    <option value="Tirupur, Tamil Nadu (HQ)">Tirupur, Tamil Nadu (HQ)</option>
                    <option value="Tamil Nadu (All Districts)">Tamil Nadu (All Districts)</option>
                    <option value="Karnataka (Bengaluru, Mysuru)">Karnataka (Bengaluru, Mysuru)</option>
                    <option value="Kerala (Kochi, Trivandrum)">Kerala (Kochi, Trivandrum)</option>
                    <option value="Maharashtra (Mumbai, Pune)">Maharashtra (Mumbai, Pune)</option>
                    <option value="Telangana & AP (Hyderabad)">Telangana & AP (Hyderabad)</option>
                    <option value="Delhi NCR / North India">Delhi NCR / North India</option>
                    <option value="Other State / All Over India">Other State / All Over India</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                    Exact City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.exactLocation}
                    onChange={(e) => setFormData({ ...formData, exactLocation: e.target.value })}
                    placeholder="e.g. Tirupur, Whitefield, OMR..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5 uppercase tracking-wider">
                  Specific Concerns, Plot Boundaries, or Maintenance Needs
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Unoccupied villa needing monsoon checks, or vacant 2-acre plot needing perimeter fencing verification..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm focus:border-[#F5A623] focus:bg-white focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] text-neutral-500 text-center sm:text-left">
                  <Shield className="w-3.5 h-3.5 text-[#F5A623] inline mr-1" />
                  Strict owner confidentiality. We operate all over India.
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-1/3 sm:w-auto px-4 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="flex-1 sm:w-auto px-6 py-3 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Submit Request</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
