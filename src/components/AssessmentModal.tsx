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
    assetLocation: 'Avinashi',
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
      `Asset Region: ${formData.assetLocation}\n` +
      `Property Status: ${formData.propertyStatus}\n` +
      `Preferred Care: ${formData.careLevelPreference}\n` +
      `Specific Notes: ${formData.notes || 'None provided'}`;

    const whatsappUrl = `https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}?text=${encodeURIComponent(messageText)}`;
    
    // Allow user to also trigger WhatsApp immediately
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#141414] border border-neutral-800 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#F5A623]/20 border border-[#F5A623] text-[#F5A623] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold font-display">Assessment Request Logged</h3>
            <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{formData.ownerName}</strong>. Your property assessment details for <strong className="text-white">{formData.assetLocation}</strong> have been recorded.
            </p>
            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 text-left space-y-2 max-w-md mx-auto">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#F5A623]" /> Next Operational Steps:
              </div>
              <div>1. Our local care coordinator will review the satellite coordinates and property specifics.</div>
              <div>2. We will contact you via WhatsApp or phone ({formData.phone || '+91 95004 58882'}) within 24 hours.</div>
              <div>3. A baseline on-site audit will be scheduled according to your convenience.</div>
            </div>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <a
                href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
              >
                Open Direct WhatsApp Chat <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-medium text-xs tracking-wider"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6 border-b border-neutral-800 pb-4">
              <div className="inline-flex items-center gap-2 text-[#F5A623] text-xs font-mono font-semibold uppercase tracking-wider mb-1">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                Institutional Property Audit
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                Request an Asset Assessment
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                Provide preliminary details regarding your asset. We will prepare an objective evaluation protocol without sales pressure.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Owner / Representative Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="e.g. Anand Sundaram"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210 or +1 408..."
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
                    Your Current Location
                  </label>
                  <select
                    value={formData.ownerLocation}
                    onChange={(e) => setFormData({ ...formData, ownerLocation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                  >
                    <option value="NRI / USA & Americas">NRI / USA & Americas</option>
                    <option value="NRI / UAE & Middle East">NRI / UAE & Middle East</option>
                    <option value="NRI / Singapore & SE Asia">NRI / Singapore & SE Asia</option>
                    <option value="NRI / UK & Europe">NRI / UK & Europe</option>
                    <option value="NRI / Australia & NZ">NRI / Australia & NZ</option>
                    <option value="Other Indian State (Bengaluru/Mumbai/Delhi)">Other Indian State (Bengaluru/Mumbai/Delhi)</option>
                    <option value="Tamil Nadu Resident (Busy / Distant)">Tamil Nadu Resident (Busy / Distant)</option>
                    <option value="Local to Tirupur/Coimbatore">Local to Tirupur/Coimbatore</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Asset Category *
                  </label>
                  <select
                    value={formData.assetType}
                    onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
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
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Asset Region *
                  </label>
                  <select
                    value={formData.assetLocation}
                    onChange={(e) => setFormData({ ...formData, assetLocation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                  >
                    <option value="Avinashi">Avinashi</option>
                    <option value="Tirupur">Tirupur</option>
                    <option value="Coimbatore">Coimbatore</option>
                    <option value="Palladam">Palladam</option>
                    <option value="Perundurai / Erode Corridor">Perundurai / Erode Corridor</option>
                    <option value="Other Western Tamil Nadu">Other Western Tamil Nadu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Property Status
                  </label>
                  <select
                    value={formData.propertyStatus}
                    onChange={(e) => setFormData({ ...formData, propertyStatus: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none"
                  >
                    <option value="Vacant / Unoccupied">Vacant / Unoccupied</option>
                    <option value="Currently Tenanted">Currently Tenanted</option>
                    <option value="Raw Unfenced Land">Raw Unfenced Land</option>
                    <option value="Under Renovation/Works">Under Renovation/Works</option>
                    <option value="Locked Ancestral House">Locked Ancestral House</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider">
                  Specific Concerns, Boundary Details, or Special Instructions
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Unoccupied plot near Avinashi bypass. Need to verify boundary stones and clear wild bushes before monsoon..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-sm focus:border-[#F5A623] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-[11px] text-neutral-400">
                  <Shield className="w-3.5 h-3.5 text-[#F5A623] inline mr-1" />
                  Your information is treated with strict corporate confidentiality.
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#F5A623]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Assessment Request</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
