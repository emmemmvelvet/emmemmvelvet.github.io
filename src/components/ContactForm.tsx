'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SITE_CONFIG } from '@/data/site-config';
import {
  Send,
  CheckCircle2,
  MessageSquare,
  Loader2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  X,
  FileCheck,
} from 'lucide-react';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') || '';
  const sectorParam = searchParams.get('sector') || '';
  const topicParam = searchParams.get('topic') || '';

  const initialContext = productParam || sectorParam || topicParam;

  const [activeContext, setActiveContext] = useState(initialContext);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Default category deduction based on query param
  const getInitialCategory = () => {
    const lower = (productParam || '').toLowerCase();
    if (lower.includes('sofa cover') || lower.includes('quilted') || lower.includes('embroidery cover')) {
      return 'sofa-cover';
    }
    if (lower.includes('bed') || lower.includes('duvet') || lower.includes('comforter')) {
      return 'bedding';
    }
    if (lower.includes('cushion')) {
      return 'cushions';
    }
    if (lower.includes('velvet') || lower.includes('chenille') || lower.includes('fabric')) {
      return 'sofa-fabric';
    }
    return 'sofa-fabric';
  };

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: getInitialCategory(),
    service: sectorParam ? 'hospitality' : 'white-label',
    quantity: 'sampling',
    message: initialContext
      ? `Hello Emm Emm Velvet, I would like to request trade swatches and technical specifications regarding "${initialContext}".`
      : '',
    botcheck: '',
  });

  useEffect(() => {
    if (initialContext) {
      setActiveContext(initialContext);
      setFormData((prev) => ({
        ...prev,
        category: getInitialCategory(),
        message: prev.message
          ? prev.message
          : `Hello Emm Emm Velvet, I would like to request trade swatches and technical specifications regarding "${initialContext}".`,
      }));
    }
  }, [initialContext]);

  const clearActiveContext = () => {
    setActiveContext('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3FormsKey,
          subject: `New B2B Inquiry: ${formData.company || formData.name} (${formData.category})`,
          from_name: 'Emm Emm Velvet Website',
          replyto: formData.email,
          context_reference: activeContext || 'Direct Website Contact',
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          result.message || 'Unable to submit your inquiry. Please try again or reach out on WhatsApp.'
        );
      }
    } catch {
      setErrorMessage(
        'A network connection error occurred. Please check your connection or reach out to our Panipat desk directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      category: 'sofa-fabric',
      service: 'white-label',
      quantity: 'sampling',
      message: '',
      botcheck: '',
    });
    setActiveContext('');
  };

  return (
    <div className="bg-[#141714] text-[#FBF9F5] border border-[#272E27] p-6 sm:p-10 rounded-xs shadow-2xl relative overflow-hidden">
      {/* Subtle luxury glow accent */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#C29B38]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header inside Form Card */}
      <div className="mb-8 pb-6 border-b border-[#232923]">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C29B38] font-mono font-medium flex items-center gap-1.5">
            <FileCheck className="w-3.5 h-3.5 text-[#C29B38]" />
            B2B Specification & Swatch Request
          </span>
          <span className="text-[11px] font-mono text-[#8C877D] hidden sm:inline-block">
            Est. Response &lt; 24h
          </span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#FBF9F5] mt-2 font-normal">
          Direct Mill Inquiries
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#9E988D] leading-relaxed">
          Provide your project specs, fabric requirements, or sample swatch requests for Panipat manufacturing.
        </p>

        {activeContext && (
          <div className="mt-4 inline-flex items-center gap-2 bg-[#1F2720] border border-[#354839] text-[#DFCA9B] text-xs px-3 py-1.5 rounded-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C29B38]" />
            <span>
              Inquiry context: <strong className="text-[#FBF9F5]">{activeContext}</strong>
            </span>
            <button
              type="button"
              onClick={clearActiveContext}
              className="text-[#9E988D] hover:text-[#FBF9F5] ml-1 p-0.5"
              title="Clear inquiry context"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {submitted ? (
        <div className="py-10 text-center space-y-5 animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-[#1A2E22] border border-[#C29B38] flex items-center justify-center mx-auto text-[#C29B38] shadow-lg">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C29B38] font-mono">
              Inquiry Dispatched
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#FBF9F5]">
              Thank you, {formData.name}
            </h3>
          </div>

          <p className="text-sm text-[#9E988D] max-w-lg mx-auto leading-relaxed">
            Our trade desk at Sanoli Road, Panipat has received your specification brief for{' '}
            <strong className="text-[#FBF9F5]">{formData.company || 'your brand'}</strong>.
            A senior manufacturing coordinator will review your requirements and follow up within{' '}
            <strong className="text-[#C29B38]">24 business hours</strong>.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/918221903070?text=${encodeURIComponent(
                `Hello Emm Emm Velvet, I just submitted an inquiry on your website for ${formData.company || formData.name} regarding ${formData.category} (${formData.service}). Looking forward to connecting!`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#17241C] border border-[#2D4536] hover:border-[#C29B38] text-[#DFCA9B] hover:text-[#FBF9F5] text-xs uppercase tracking-widest font-mono px-5 py-3 rounded-xs transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#C29B38]" />
              <span>Connect on WhatsApp Now</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto text-xs uppercase tracking-widest text-[#C29B38] hover:underline font-mono px-5 py-3 text-center"
            >
              ← Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot field (hidden from genuine users, traps automated bots) */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            style={{ display: 'none' }}
            onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked ? 'true' : '' })}
          />

          {errorMessage && (
            <div className="bg-[#2A1414] border border-[#682424] text-[#FCA5A5] p-4 rounded-xs text-xs flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#F87171]" />
              <div className="flex-1 space-y-1">
                <p className="font-semibold text-white">{errorMessage}</p>
                <p className="text-[11px] text-[#FCA5A5]/80 leading-relaxed">
                  You can also contact our Panipat desk directly via{' '}
                  <a
                    href={SITE_CONFIG.contact.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-white font-medium hover:text-[#C29B38]"
                  >
                    WhatsApp (+91 822 190 3070)
                  </a>{' '}
                  or email{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.primaryEmail}`}
                    className="underline text-white font-medium hover:text-[#C29B38]"
                  >
                    {SITE_CONFIG.contact.primaryEmail}
                  </a>.
                </p>
              </div>
            </div>
          )}

          {/* Row 1: Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Alexander Wright"
                value={formData.name}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none placeholder-[#5A574F] disabled:opacity-50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
                Company / Brand Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Nordic Atelier / Studio Casa"
                value={formData.company}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none placeholder-[#5A574F] disabled:opacity-50 transition-colors"
              />
            </div>
          </div>

          {/* Row 2: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
                Business Email *
              </label>
              <input
                type="email"
                required
                placeholder="alexander@brand.com"
                value={formData.email}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none placeholder-[#5A574F] disabled:opacity-50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
                Phone / WhatsApp Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210 / +1 (555) 019"
                value={formData.phone}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none placeholder-[#5A574F] disabled:opacity-50 transition-colors"
              />
            </div>
          </div>

          {/* Row 3: Product Category & Requirement Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
                Product Category
              </label>
              <select
                value={formData.category}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none disabled:opacity-50 cursor-pointer"
              >
                <option value="sofa-fabric">Sofa Fabric (Chenille, Holland, Mosha, Jacquard)</option>
                <option value="sofa-cover">Sofa Cover (Quilted, Embroidery, Fur, Chenille)</option>
                <option value="bedding">Bedding (Bed Sheets, Bed Covers, Duvet Comforter)</option>
                <option value="cushions">Cushions (Embroidery, Fur, Chenille, Printed)</option>
                <option value="all">Complete Range / Multiple Categories</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
                Inquiry Type
              </label>
              <select
                value={formData.service}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none disabled:opacity-50 cursor-pointer"
              >
                <option value="white-label">White-Label / Private Label OEM</option>
                <option value="swatches">Trade Swatch Book Request</option>
                <option value="roll-goods">Woven Roll Goods Supply (Fabric by the Roll)</option>
                <option value="hospitality">Hospitality & Contract Furnishing</option>
                <option value="custom">Custom Tech-Pack Development</option>
              </select>
            </div>
          </div>

          {/* Row 4: Order Scale / Quantity */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
              Estimated Order Scale / Phase
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { value: 'sampling', label: 'Sampling / Swatches' },
                { value: '100-500', label: '100 – 500 units/m' },
                { value: '500-2000', label: '500 – 2,000 units/m' },
                { value: 'bulk-2000+', label: '2,000+ units/m' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setFormData({ ...formData, quantity: opt.value })}
                  className={`text-xs py-2 px-3 border rounded-xs font-mono transition-colors text-center ${
                    formData.quantity === opt.value
                      ? 'border-[#C29B38] bg-[#C29B38]/15 text-[#DFCA9B] font-semibold'
                      : 'border-[#2E362F] bg-[#0E100E] text-[#8F8A7F] hover:border-[#414E42] hover:text-[#D4CDBC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Row 5: Message */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A6A095] font-mono mb-2">
              Project Brief or Target Specifications *
            </label>
            <textarea
              rows={4}
              required
              placeholder="Detail your target fabrics, dimensions, custom embroidery/quilting requirements, delivery destination, or brand packaging needs..."
              value={formData.message}
              disabled={isSubmitting}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-[#0E100E] border border-[#2E362F] focus:border-[#C29B38] text-[#FBF9F5] text-sm px-4 py-3 rounded-xs focus:outline-none placeholder-[#5A574F] disabled:opacity-50 transition-colors"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#C29B38] text-[#0E100E] hover:bg-[#DFCA9B] font-semibold text-xs uppercase tracking-[0.18em] py-3.5 rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#0E100E]" />
                <span>Transmitting Inquiry to Panipat Facility...</span>
              </>
            ) : (
              <>
                <span>Submit Trade Inquiry</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Assurance footer */}
          <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#706B62]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C29B38]" />
            <span>
              B2B Trade Confidentiality: Non-disclosure guaranteed for tech-packs, labels, and proprietary weaves.
            </span>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#141714] border border-[#272E27] p-10 rounded-xs text-center text-[#9E988D] font-mono text-xs">
          Loading contact form...
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
