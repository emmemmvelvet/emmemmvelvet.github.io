import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site-config';
import ContactForm from '@/components/ContactForm';
import {
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  Clock,
  CheckCircle2,
  PackageCheck,
  Shield,
  Layers,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | Emm Emm Velvet, Panipat',
  description:
    'Contact Emm Emm Velvet on Sanoli Road, Panipat. Request trade swatches, submit tech-pack briefs, or inquire about white-label manufacturing. WhatsApp (+91) 822 190 3070.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Emm Emm Velvet | Panipat, Haryana',
    description:
      'Sample swatch requests and white-label manufacturing inquiries. Sanoli Road, Panipat, Haryana - 132103.',
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#FBF9F5] text-[#141715] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl pb-10 border-b border-[#E5DFD4]">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C29B38] font-mono">
            Panipat, India · B2B Manufacturing Desk
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#141715] mt-2 leading-tight">
            Connect With Our Panipat Facility
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#59564F] leading-relaxed">
            Request sample swatches, submit custom tech-pack specifications, or discuss private-label contract manufacturing directly with our technical team in Panipat.
          </p>
        </div>

        {/* Main 2-Column Section */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Info & Protocols */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Contact Information Card */}
            <div className="bg-white border border-[#E8E2D8] p-7 rounded-xs shadow-xs space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9A7420] font-mono font-medium block">
                Direct Mill Channels
              </span>

              <div className="space-y-5 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#EDE7DA] text-[#C29B38] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-[#141715] font-sans font-medium">Panipat Facility</strong>
                    <p className="text-xs text-[#59564F] mt-1 leading-relaxed">
                      {SITE_CONFIG.address.street},<br />
                      {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} - {SITE_CONFIG.address.postalCode}, India
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5 border-t border-[#F0EBE1] pt-5">
                  <div className="w-9 h-9 rounded-full bg-[#EDE7DA] text-[#C29B38] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-[#141715] font-sans font-medium">Direct Inquiries</strong>
                    <div className="mt-1 space-y-0.5 text-xs">
                      <p>
                        <a
                          href={`mailto:${SITE_CONFIG.contact.primaryEmail}`}
                          className="text-[#9A7420] font-semibold hover:underline"
                        >
                          {SITE_CONFIG.contact.primaryEmail}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`mailto:${SITE_CONFIG.contact.secondaryEmail}`}
                          className="text-[#9A7420] font-semibold hover:underline"
                        >
                          {SITE_CONFIG.contact.secondaryEmail}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-3.5 border-t border-[#F0EBE1] pt-5">
                  <div className="w-9 h-9 rounded-full bg-[#EDE7DA] text-[#C29B38] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-[#141715] font-sans font-medium">Telephone & WhatsApp Direct</strong>
                    <p className="text-xs text-[#59564F] mt-1">
                      {SITE_CONFIG.contact.phone}
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#8F8A7F] mt-1 font-mono">
                      <Clock className="w-3 h-3 text-[#C29B38]" />
                      <span>Mon – Sat: 9:00 AM – 7:00 PM IST</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Priority Action Box */}
            <div className="bg-[#17241C] border border-[#2D4536] p-6 rounded-xs text-[#FBF9F5] shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#203328] text-[#C29B38] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-normal text-[#FBF9F5]">
                    Direct WhatsApp Trade Desk
                  </h3>
                  <p className="text-xs text-[#A8BEB0] mt-1 leading-relaxed">
                    Need immediate confirmation or custom swatch availability? Connect directly with our manufacturing floor coordinator.
                  </p>
                  <div className="mt-4">
                    <a
                      href={SITE_CONFIG.contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C29B38] hover:bg-[#DFCA9B] text-[#0E100E] font-semibold text-xs uppercase tracking-wider font-mono px-4 py-2.5 rounded-xs transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* What to Expect (B2B Trade Protocol) */}
            <div className="bg-white border border-[#E8E2D8] p-7 rounded-xs shadow-xs space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9A7420] font-mono font-medium block">
                Trade Protocol
              </span>
              <h3 className="font-serif text-xl font-normal text-[#141715]">
                What happens after you submit?
              </h3>

              <div className="space-y-4 pt-2 text-xs text-[#59564F]">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#EDE7DA] text-[#9A7420] font-mono font-semibold flex items-center justify-center shrink-0 text-[11px]">
                    1
                  </div>
                  <div>
                    <strong className="block text-[#141715] font-sans">Technical Spec Review</strong>
                    <span className="leading-relaxed text-[#706B62]">
                      Our textile engineers verify composition, GSM, roll yardage, or tech-pack feasibility within 24 hours.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#EDE7DA] text-[#9A7420] font-mono font-semibold flex items-center justify-center shrink-0 text-[11px]">
                    2
                  </div>
                  <div>
                    <strong className="block text-[#141715] font-sans">Physical Swatch Dispatch</strong>
                    <span className="leading-relaxed text-[#706B62]">
                      Selected fabric shade cards or finished samples couriered via tracked air express directly to your design studio.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#EDE7DA] text-[#9A7420] font-mono font-semibold flex items-center justify-center shrink-0 text-[11px]">
                    3
                  </div>
                  <div>
                    <strong className="block text-[#141715] font-sans">Direct Commercial Terms</strong>
                    <span className="leading-relaxed text-[#706B62]">
                      Ex-mill / CIF volume tiered quotations issued with firm production lead times and private-label packaging options.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
