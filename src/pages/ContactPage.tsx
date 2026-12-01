import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PHOTOGRAPHER_PROFILE } from '../data/portfolioData';
import { MakeniVillaMap } from '../components/MakeniVillaMap';

interface ContactPageProps {
  preselectedSession?: string;
}

const SESSION_OPTIONS = [
  'Full-Day Wedding Storytelling',
  'Editorial & Studio Portraiture',
  'Corporate, Gala & Cultural Events',
  'Fine Art & Brand Lookbooks',
  'Golden Hour Engagement Session',
  'Custom Commission / Print Inquiry',
];

export function ContactPage({ preselectedSession }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sessionType, setSessionType] = useState(
    preselectedSession || SESSION_OPTIONS[0],
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [locationNote, setLocationNote] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedDetails, setSubmittedDetails] = useState<{
    name: string;
    session: string;
    date: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedSession) {
      setSessionType(preselectedSession);
    }
  }, [preselectedSession]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setFormError('Please provide your name, email address, and a brief note about your session.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address so we can reply to your inquiry.');
      return;
    }

    setSubmittedDetails({
      name: fullName.trim(),
      session: sessionType,
      date: preferredDate || 'Flexible date',
    });
  };

  const handleReset = () => {
    setSubmittedDetails(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setLocationNote('');
    setMessage('');
    setFormError('');
  };

  const whatsappHref = `https://wa.me/${PHOTOGRAPHER_PROFILE.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Misheck, I would like to inquire about booking a photography session.',
  )}`;

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-white/10 pb-8">
        <p className="text-xs font-semibold text-[#FB923C]">Bookings & Inquiries</p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Reserve a Session in <span className="text-[#F97316]">Makeni Villa.</span>
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-lg italic text-[#F97316]">
          {PHOTOGRAPHER_PROFILE.tagline}.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
          Tell Misheck about your wedding date, portrait goals, or upcoming event. Studio
          consultations are available by appointment at Plot 48, Makeni Villa.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {submittedDetails ? (
            <div className="rounded-2xl border border-white/10 bg-[#131822] p-8 md:p-10">
              <div className="flex items-center gap-3 text-[#4ADE80]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">Inquiry Received</span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-bold text-white">
                Thank you, {submittedDetails.name}.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                Your booking inquiry for <strong className="text-white">{submittedDetails.session}</strong> (
                <span className="tabular-nums text-[#FB923C]">{submittedDetails.date}</span>) has been logged for
                Misheck Justin Mukabe. Expect a personal reply from{' '}
                <span className="font-mono text-xs text-white">{PHOTOGRAPHER_PROFILE.email}</span> within 24
                hours.
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#131822] p-6 md:p-8"
            >
              <h2 className="font-serif text-2xl font-bold text-white">Session Booking Form</h2>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Fields marked with * help us check availability accurately.
              </p>

              {formError && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-xs font-medium text-red-200"
                >
                  {formError}
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-medium text-[#E5E7EB]">
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Chanda Lungu"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-xs font-medium text-[#E5E7EB]">
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-xs font-medium text-[#E5E7EB]">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+260 777 ..."
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                  />
                </div>

                <div>
                  <label htmlFor="booking-type" className="block text-xs font-medium text-[#E5E7EB]">
                    Photography Service
                  </label>
                  <select
                    id="booking-type"
                    value={sessionType}
                    onChange={(e) => setSessionType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                  >
                    {SESSION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-xs font-medium text-[#E5E7EB]">
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm font-mono tabular-nums text-white focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-location"
                    className="block text-xs font-medium text-[#E5E7EB]"
                  >
                    Session Venue / Location
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    value={locationNote}
                    onChange={(e) => setLocationNote(e.target.value)}
                    placeholder="Makeni Villa Studio or venue name"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="booking-message" className="block text-xs font-medium text-[#E5E7EB]">
                  Tell Us About Your Session *
                </label>
                <textarea
                  id="booking-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your vision, estimated guest count, or print preferences..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#9CA3AF]">Typical response time: under 24 hours</p>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131822] sm:w-auto"
                >
                  Request Booking
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#131822] p-6">
            <h2 className="font-serif text-2xl font-bold text-white">Direct Studio Contact</h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-[#9CA3AF]">Call & WhatsApp</dt>
                  <dd className="mt-0.5 font-mono text-xs tabular-nums text-white">
                    <a
                      href={`tel:${PHOTOGRAPHER_PROFILE.phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {PHOTOGRAPHER_PROFILE.phone}
                    </a>
                  </dd>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] hover:text-[#86EFAC]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#9CA3AF]">Studio Email</dt>
                  <dd className="mt-0.5 break-all font-mono text-xs text-white">
                    <a
                      href={`mailto:${PHOTOGRAPHER_PROFILE.email}`}
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {PHOTOGRAPHER_PROFILE.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Facebook className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#9CA3AF]">Facebook</dt>
                  <dd className="mt-0.5 text-sm text-white">
                    <a
                      href={PHOTOGRAPHER_PROFILE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {PHOTOGRAPHER_PROFILE.facebookName}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#9CA3AF]">Studio Address</dt>
                  <dd className="mt-0.5 text-sm text-white">
                    {PHOTOGRAPHER_PROFILE.studioAddress}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#9CA3AF]">Consultation Hours</dt>
                  <dd className="mt-0.5 text-sm text-white">{PHOTOGRAPHER_PROFILE.hours}</dd>
                </div>
              </div>
            </dl>
          </div>

          <MakeniVillaMap />
        </div>
      </div>
    </div>
  );
}
