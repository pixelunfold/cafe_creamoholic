import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MessageSquare, Tag, UserCheck, ShieldCheck, Sparkles, Send } from 'lucide-react';

export default function ContactForm() {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    agreed: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  // Simple real-time validations
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 3) return 'Name must be at least 3 characters';
        return '';
      case 'email':
        if (!value.trim()) return '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return '';
      case 'phone':
        if (!value.trim()) return 'Phone number is required';
        const phoneRegex = /^[0-9+\s\-()]{10,15}$/;
        if (!phoneRegex.test(value)) return 'Please enter a valid phone number (10+ digits)';
        return '';
      case 'subject':
        if (!value.trim()) return 'Please choose a subject';
        return '';
      case 'message':
        if (!value.trim()) return 'Message cannot be empty';
        return '';
      case 'agreed':
        if (!value) return 'You must agree to the privacy statement';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const finalVal = type === 'checkbox' ? e.target.checked : value;

    setFields(prev => ({ ...prev, [name]: finalVal }));

    // Real-time validation clearing or updating
    const err = validateField(name, finalVal);
    setErrors(prev => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const tempErrors = {};
    Object.keys(fields).forEach((key) => {
      const err = validateField(key, fields[key]);
      if (err) {
        tempErrors[key] = err;
      }
    });

    setErrors(tempErrors);

    // If no errors, submit form
    if (Object.keys(tempErrors).every(k => !tempErrors[k])) {
      setIsSubmitting(true);
      
      const messageText = `Hello Cafe Creamoholic team!

I would like to submit the following inquiry:
* Name: ${fields.name}
* Email: ${fields.email}
* Phone: ${fields.phone}
* Subject: ${fields.subject}
* Message: ${fields.message}`;

      const url = `https://wa.me/918980665597?text=${encodeURIComponent(messageText)}`;
      setWhatsappUrl(url);

      // Simulate API network hit
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccess(true);
        
        // Attempt immediate window location redirect/tab open
        try {
          window.open(url, '_blank');
        } catch (e) {
          try {
            window.location.href = url;
          } catch (err) {
            console.error("Redirect error: ", err);
          }
        }

        // Reset state
        setFields({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          agreed: false
        });
      }, 1000);
    }
  };

  return (
    <section className="py-24 bg-vanilla/40 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card Frame wrapping the form */}
        <div className="bg-milk rounded-custom border border-sand shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left panel: Info greeting */}
          <div className="md:col-span-4 bg-primary text-milk p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Decors */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-color/20 rounded-full blur-2xl" />
            
            <div className="space-y-6 relative z-10">
              <span className="text-latte font-bold tracking-widest text-[10px] uppercase block">
                Let's Connect
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-milk">
                Ready for Your Next Dining Experience?
              </h3>
              <p className="text-sand text-xs sm:text-sm leading-relaxed">
                Whether you're craving sweet thick shakes, local comfort curries, hot fast food, or want to reserve our first-floor space for group gatherings, send us a secure note!
              </p>
            </div>

            <div className="pt-8 space-y-4 text-xs font-medium text-sand relative z-10">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-accent-color" />
                <span>SSL Encrypted Connection</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-accent-color" />
                <span>Quick Response (under 24 hours)</span>
              </div>
            </div>
          </div>

          {/* Right panel: Main form structure */}
          <div className="md:col-span-8 p-8 md:p-10">
            <h4 className="text-lg font-serif font-semibold text-heading mb-6">
              Send us a Message
            </h4>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-primary block">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={fields.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`w-full bg-cream/40 border text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all ${
                        errors.name ? 'border-red-400 focus:border-red-500 bg-red-50/10' : 'border-sand focus:border-accent-color focus:bg-milk'
                      }`}
                    />
                    <UserCheck size={16} className="absolute left-3.5 top-3 text-muted-color" />
                  </div>
                  {errors.name && (
                    <p className="text-red-500 font-medium text-[10px] sm:text-xs">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-primary block">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={fields.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className={`w-full bg-cream/40 border text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all ${
                        errors.email ? 'border-red-400 focus:border-red-500 bg-red-50/10' : 'border-sand focus:border-accent-color focus:bg-milk'
                      }`}
                    />
                    <Mail size={16} className="absolute left-3.5 top-3.5 text-muted-color" />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 font-medium text-[10px] sm:text-xs">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone */}
                <div className="space-y-1">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-primary block">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={fields.phone}
                      onChange={handleChange}
                      placeholder="08282824904"
                      className={`w-full bg-cream/40 border text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all ${
                        errors.phone ? 'border-red-400 focus:border-red-500 bg-red-50/10' : 'border-sand focus:border-accent-color focus:bg-milk'
                      }`}
                    />
                    <Phone size={16} className="absolute left-3.5 top-3.5 text-muted-color" />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 font-medium text-[10px] sm:text-xs">{errors.phone}</p>
                  )}
                </div>

                {/* Topic / Subject Selection dropdown */}
                <div className="space-y-1">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-primary block">
                    Choose Subject
                  </label>
                  <div className="relative">
                    <select
                      id="subject"
                      name="subject"
                      value={fields.subject}
                      onChange={handleChange}
                      className={`w-full bg-cream/40 border text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all cursor-pointer appearance-none ${
                        errors.subject ? 'border-red-400 focus:border-red-500' : 'border-sand focus:border-accent-color focus:bg-milk'
                      }`}
                    >
                      <option value="">Select an Option</option>
                      <option value="table_booking">Book a Cozy Table</option>
                      <option value="catering">Private Catering & Events</option>
                      <option value="feedback">General Feedback</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                    <Tag size={16} className="absolute left-3.5 top-3.5 text-muted-color pointer-events-none" />
                  </div>
                  {errors.subject && (
                    <p className="text-red-500 font-medium text-[10px] sm:text-xs">{errors.subject}</p>
                  )}
                </div>
              </div>

              {/* Message Box */}
              <div className="space-y-1">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-primary block">
                  Your Message
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={fields.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    className={`w-full bg-cream/40 border text-sm rounded-xl py-3 pl-10 pr-4 outline-none transition-all resize-none ${
                      errors.message ? 'border-red-400 focus:border-red-500 bg-red-50/10' : 'border-sand focus:border-accent-color focus:bg-milk'
                    }`}
                  />
                  <MessageSquare size={16} className="absolute left-3.5 top-4.5 text-muted-color" />
                </div>
                {errors.message && (
                  <p className="text-red-500 font-medium text-[10px] sm:text-xs">{errors.message}</p>
                )}
              </div>

              {/* Verification check checkbox */}
              <div className="space-y-1 pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs select-none">
                  <input
                    type="checkbox"
                    name="agreed"
                    checked={fields.agreed}
                    onChange={handleChange}
                    className="mt-0.5 rounded border-sand text-accent-color focus:ring-accent-color accent-accent-color duration-200 cursor-pointer"
                  />
                  <span className="text-body leading-relaxed">
                    I confirm that I want to submit this request and agree to be contacted via my details.
                  </span>
                </label>
                {errors.agreed && (
                  <p className="text-red-500 font-medium text-[10px] sm:text-xs">{errors.agreed}</p>
                )}
              </div>

              {/* Submit triggers */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent-color hover:bg-accent-hover text-milk font-semibold py-3.5 rounded-full shadow-md transition duration-300 flex items-center justify-center gap-2 uppercase tracking-wider text-xs cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-milk border-t-transparent rounded-full animate-spin" />
                    <span>Preparing messenger...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send via WhatsApp</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>

      {/* Success Dialog Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccess(false)}
              className="absolute inset-0 bg-primary-dark/80 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-milk p-8 rounded-custom shadow-2xl relative z-10 border border-sand text-center max-w-md w-full"
            >
              <div className="mx-auto h-16 w-16 bg-cream rounded-full flex items-center justify-center text-accent-color mb-6 animate-pulse">
                <Sparkles size={32} />
              </div>
              
              <h4 className="text-2xl font-serif text-heading font-bold mb-3">
                Redirecting to WhatsApp...
              </h4>
              <p className="text-body text-sm leading-relaxed mb-6">
                Your message has been formulated into an instant chat inquiry! We are opening WhatsApp to instantly deliver your inquiry to our Kudasan branch team.
              </p>
              
              <div className="flex flex-col gap-2">
                <a
                  href={whatsappUrl || `https://wa.me/918980665597?text=${encodeURIComponent("Hello Cafe Creamoholic team! I would like to submit my inquiry.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent-color hover:bg-accent-hover text-milk py-3 rounded-full font-semibold transition text-sm flex items-center justify-center gap-1.5 shadow-md"
                >
                  Click here if not redirected
                </a>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="w-full bg-primary/10 hover:bg-primary/20 text-primary py-2.5 rounded-full font-semibold transition text-xs"
                >
                  Acknowledge & Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
