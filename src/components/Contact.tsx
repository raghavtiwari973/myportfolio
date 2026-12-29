import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Copy } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Freelance / Project Inquiry',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const mailtoUrl = `mailto:raghavtiwari972003@email.com?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    await new Promise((resolve) => setTimeout(resolve, 400));
    setIsSubmitting(false);
    setSent(true);
    setFormData({
      name: '',
      email: '',
      subject: 'Freelance / Project Inquiry',
      message: '',
    });
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText('raghavtiwari972003@email.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact-section" className="p-4 sm:p-6 bg-gray-900 text-white min-h-full">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Outlook Express Toolbar */}
        <div className="bg-gray-800 border border-gray-700 px-3 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <Mail className="w-4 h-4 text-pink-400" />
            <span className="font-bold text-white">New Message — Mail</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
              <CheckCircle className="w-3.5 h-3.5" />
              Actively Looking for Work
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left: Address Book / Contact Info */}
          <div className="lg:col-span-5 bg-gray-800/90 border border-gray-700 p-4 space-y-3">
            <h3 className="text-xs font-mono uppercase text-cyan-400 border-b border-gray-700 pb-2">
              Address Book — Raghav Tiwari
            </h3>

            <div className="bg-gray-900 border border-gray-700 p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-gray-400">Email</p>
                  <p className="text-xs font-medium text-white truncate">raghavtiwari972003@email.com</p>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="px-2 py-1 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-[11px] text-cyan-300 flex items-center gap-1 shrink-0"
              >
                <Copy className="w-3 h-3" />
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="bg-gray-900 border border-gray-700 p-3 flex items-center gap-3">
              <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400">Phone</p>
                <p className="text-xs font-medium text-white">+91 9993800465</p>
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-700 p-3 flex items-center gap-3">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400">Location</p>
                <p className="text-xs font-medium text-white">Remote / Indore, India</p>
              </div>
            </div>

            <div className="bg-gray-900/70 border border-gray-700 p-3 text-xs text-gray-300 space-y-1">
              <p className="font-semibold text-white">Response Time</p>
              <p>Email: Within 24 hours</p>
              <p>Messages: Same day response</p>
            </div>
          </div>

          {/* Right: Outlook Compose Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-gray-800/90 border border-gray-700 p-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2 text-xs border-b border-gray-700 pb-2">
              <span className="w-16 text-gray-400 font-semibold">To:</span>
              <span className="px-2 py-0.5 bg-gray-900 border border-gray-700 text-cyan-300 font-mono">
                raghavtiwari972003@email.com
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="contact-name" className="w-16 text-gray-400 font-semibold">
                From:
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="flex-1 bg-gray-900 border border-gray-700 px-3 py-1.5 text-white text-xs focus:border-cyan-400 outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="contact-email" className="w-16 text-gray-400 font-semibold">
                Email:
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="flex-1 bg-gray-900 border border-gray-700 px-3 py-1.5 text-white text-xs focus:border-cyan-400 outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="contact-subject" className="w-16 text-gray-400 font-semibold">
                Subject:
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="flex-1 bg-gray-900 border border-gray-700 px-3 py-1.5 text-white text-xs focus:border-cyan-400 outline-none"
              />
            </div>

            <textarea
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className="w-full bg-gray-900 border border-gray-700 p-3 text-white text-xs sm:text-sm focus:border-cyan-400 outline-none resize-none"
            />

            <div className="flex items-center justify-between gap-3 pt-1">
              {sent ? (
                <span className="text-xs text-emerald-400 font-semibold">
                  Message queued in Outbox!
                </span>
              ) : (
                <span className="text-[11px] text-gray-400">Ready to send</span>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold flex items-center gap-2 disabled:opacity-60 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
