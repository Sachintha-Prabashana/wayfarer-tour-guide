import React, { useState } from 'react'
import { Phone, Mail, MapPin, MessageSquare, Clock, ShieldCheck, ChevronDown, Sparkles } from 'lucide-react'
import { InquiryForm } from '@/components/inquiry/InquiryForm'
import { SeoHead } from '@/components/common/SeoHead'
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery'

export const ContactPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const { data: publicSettings } = usePublicSettingsQuery()
  const profile = publicSettings?.agencyProfile

  const phone = profile?.primaryPhone || '+94 11 234 5678'
  const email = profile?.inquiryEmail || 'inquiries@wayfarertours.lk'
  const whatsapp = profile?.whatsappNumber || '+94 77 123 4567'
  const address = profile?.officeAddress || '42 Galle Road, Colombo 03'
  const cleanWhatsapp = whatsapp.replace(/[^0-9]/g, '')
  const cleanPhone = phone.replace(/[^0-9+]/g, '')

  const contactCards = [
    {
      icon: MessageSquare,
      title: 'WhatsApp Instant Support',
      value: whatsapp,
      subtext: 'Fastest response (under 15 mins)',
      actionText: 'Chat on WhatsApp',
      link: `https://wa.me/${cleanWhatsapp}`,
      badge: 'Recommended',
    },
    {
      icon: Phone,
      title: '24/7 Chauffeur Hotline',
      value: phone,
      subtext: 'Round-the-clock emergency support',
      actionText: 'Call Now',
      link: `tel:${cleanPhone}`,
    },
    {
      icon: Mail,
      title: 'Email Reservations',
      value: email,
      subtext: 'Detailed itinerary & quote requests',
      actionText: 'Send Email',
      link: `mailto:${email}`,
    },
    {
      icon: MapPin,
      title: `${profile?.companyName || 'Wayfarer'} Headquarters`,
      value: address,
      subtext: 'Mon – Sat (8:30 AM – 6:00 PM IST)',
      actionText: 'Get Directions',
      link: 'https://maps.google.com',
    },
  ]

  const faqs = [
    {
      q: 'How quickly will I receive a response to my inquiry?',
      a: 'Our travel operations team responds to all general inquiries within 2 to 4 hours during business hours. WhatsApp messages are monitored 24/7 for urgent trip assistance.',
    },
    {
      q: 'Can I request custom adjustments to any published tour package?',
      a: 'Yes! Every tour package listed on Wayfarer is 100% customizable. You can modify hotel categories, add extra days, swap destinations, or request specific vehicle types.',
    },
    {
      q: 'Do you assist with Sri Lanka Tourist Visas (ETA) and airport pickups?',
      a: 'We provide step-by-step guidance for obtaining your Sri Lankan Electronic Travel Authorization (ETA). Every chauffeured booking includes 24/7 private paging and pickup at Colombo BIA Airport.',
    },
    {
      q: 'Are your chauffeur drivers licensed and English-speaking?',
      a: 'All Wayfarer drivers are Sri Lanka Tourism Development Authority (SLTDA) licensed Tourist Driver-Guides with extensive English fluency and executive private vehicle experience.',
    },
  ]

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }

  return (
    <div className="min-h-screen bg-[#faf7fc] text-slate-800 pb-24">
      <SeoHead
        title="Contact & 24/7 Trip Inquiries"
        description="Get in touch with Wayfarer Sri Lanka travel specialists for custom tour planning, chauffeur reservations, and instant WhatsApp support."
        canonicalUrl="/contact"
        schema={faqSchema}
      />
      
      {/* Page Hero Header */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f4eff6] via-[#faf7fc] to-[#faf7fc] border-b border-[#ede7f6]">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#ca9e48]/40 text-[#1b3829] text-xs font-semibold tracking-wider uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#ca9e48]" />
            <span>Customer Assistance & Inquiries</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1b3829]">
            We're Here to Help You Explore
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Have questions about tour itineraries, private chauffeur transfers, custom pricing, or travel advice? Reach out to our specialist team.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-16">
        
        {/* Direct Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card, i) => {
            const Icon = card.icon
            return (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white border border-[#e8e2d5] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-[#1c3829]/10 text-[#1c3829]">
                      <Icon className="w-6 h-6" />
                    </div>
                    {card.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ca9e48] text-[#1c3829] uppercase tracking-wider">
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                    <p className="text-base font-extrabold text-[#1b3829] pt-1">{card.value}</p>
                    <p className="text-xs text-slate-500 font-light pt-0.5">{card.subtext}</p>
                  </div>
                </div>

                <a
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition"
                >
                  {card.actionText}
                </a>
              </div>
            )
          })}
        </div>

        {/* Main Section: Inquiry Form + Guarantee Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Reusable Inquiry Form */}
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>

          {/* Right Column: Support SLA & Commitments Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#1b3829] to-[#28503b] text-white shadow-xl space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#ca9e48]/20 border border-[#ca9e48]/40 text-[#ca9e48] text-xs font-bold uppercase tracking-wider">
                Wayfarer Guarantee
              </span>

              <h3 className="text-2xl font-bold tracking-tight text-white">
                Why Travelers Trust Our Concierge
              </h3>

              <ul className="space-y-4 text-xs text-slate-200 font-light">
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-semibold">Fast Response Guarantee</strong>
                    Inquiries answered within 2 to 4 hours by a senior Sri Lanka travel specialist.
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-semibold">100% Tailored Quotes</strong>
                    Transparent breakdown of private vehicle, driver allowances, entrance fees, and hotel options.
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-semibold">Dedicated Chauffeur Paging</strong>
                    Direct communication with your assigned driver prior to arrival at CMB Airport.
                  </div>
                </li>
              </ul>
            </div>

            {/* Emergency Hotline Banner */}
            <div className="p-6 rounded-3xl bg-purple-50 border border-purple-200 space-y-2">
              <h4 className="text-sm font-bold text-purple-950">Already Have a Booking?</h4>
              <p className="text-xs text-purple-800 leading-relaxed font-light">
                Please mention your Booking ID or Reference Number in your message for expedited support.
              </p>
            </div>

          </div>

        </div>

        {/* Frequently Asked Questions (FAQ) Section */}
        <div className="pt-8 border-t border-slate-200/80 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1b3829]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto font-light">
              Quick answers to common questions about inquiries, driver allocations, and tour planning.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white border border-[#e5dfeb] overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between font-bold text-sm text-slate-900 hover:text-[#8069bf] transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

      </div>

    </div>
  )
}
