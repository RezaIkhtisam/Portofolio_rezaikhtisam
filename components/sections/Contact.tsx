"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, Check, Copy, FileText, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/Icons";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = (value: string, field: "email" | "phone") => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 md:py-40 px-6 md:px-12 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background ambient electric glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00F0FF]/[0.06] blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="05 //"
          title={PORTFOLIO_DATA.personal.contact.headline}
          subtitle="KONTAK LANGSUNG & KOLABORASI"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Message Form */}
          <div className="lg:col-span-7 contact-reveal">
            <div className="rounded-3xl bg-[#060D1F] border border-[#00F0FF]/30 p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <span className="text-xs font-mono uppercase tracking-widest text-[#00F0FF] block mb-2">
                // KIRIM PESAN LANGSUNG
              </span>
              <h3 className="font-heading text-2xl font-bold text-white mb-6">
                Send a Message
              </h3>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-[#0A2038] border border-[#00F0FF] text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#00F0FF] text-[#030508] flex items-center justify-center mx-auto shadow-[0_0_20px_#00F0FF]">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-white">
                    Pesan Berhasil Terkirim!
                  </h4>
                  <p className="text-xs font-mono text-[#94A3B8]">
                    Terima kasih telah menghubungi. Anda juga dapat menghubungi saya langsung melalui email atau WhatsApp.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Nama Anda"
                        className="w-full px-4 py-3 rounded-xl bg-[#08142A] border border-white/10 focus:border-[#00F0FF] focus:outline-none text-sm text-white placeholder-white/30 font-mono transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="email@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#08142A] border border-white/10 focus:border-[#00F0FF] focus:outline-none text-sm text-white placeholder-white/30 font-mono transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase">
                      Subjek Pesan
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Diskusi Projek / Lowongan Web Developer"
                      className="w-full px-4 py-3 rounded-xl bg-[#08142A] border border-white/10 focus:border-[#00F0FF] focus:outline-none text-sm text-white placeholder-white/30 font-mono transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase">
                      Isi Pesan *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tulis pesan atau tawaran kolaborasi di sini..."
                      className="w-full px-4 py-3 rounded-xl bg-[#08142A] border border-white/10 focus:border-[#00F0FF] focus:outline-none text-sm text-white placeholder-white/30 font-mono transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {formLoading ? (
                      <span>TRANSMITTING SIGNAL...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Kirim Pesan Sekarang</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Direct Email, Phone/WhatsApp, Location & Optional Socials */}
          <div className="lg:col-span-5 space-y-5 contact-reveal">
            <div>
              <p className="font-heading text-lg sm:text-xl text-[#E0F2FE] leading-snug mb-2">
                {PORTFOLIO_DATA.personal.contact.subtext}
              </p>
            </div>

            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/40 transition-colors shadow-xl space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#00F0FF] block">
                // EMAIL
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.contact.email}`}
                  className="font-heading text-base sm:text-lg font-bold text-white hover:text-[#00F0FF] tracking-tight truncate transition-colors"
                >
                  {PORTFOLIO_DATA.personal.contact.email}
                </a>

                <button
                  onClick={() => handleCopy(PORTFOLIO_DATA.personal.contact.email, "email")}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#08142A] border border-[#00F0FF]/30 text-xs font-mono uppercase text-[#E0F2FE] hover:border-[#00F0FF] transition-all cursor-pointer shrink-0"
                  aria-label="Copy email"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#00F0FF]" />
                      <span className="text-[#00F0FF]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#00F0FF]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone / WhatsApp Card */}
            <div className="p-5 rounded-2xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/40 transition-colors shadow-xl space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#00F0FF] block">
                // TELEPON / WHATSAPP
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={PORTFOLIO_DATA.personal.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading text-base sm:text-lg font-bold text-white hover:text-[#00F0FF] tracking-tight flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00F0FF]" />
                  <span>{PORTFOLIO_DATA.personal.contact.phone}</span>
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(PORTFOLIO_DATA.personal.contact.phone, "phone")}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#08142A] border border-[#00F0FF]/30 text-xs font-mono uppercase text-[#E0F2FE] hover:border-[#00F0FF] transition-all cursor-pointer shrink-0"
                    aria-label="Copy phone number"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#00F0FF]" />
                        <span className="text-[#00F0FF]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#00F0FF]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PORTFOLIO_DATA.personal.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-xs font-mono uppercase text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#030508] transition-all"
                  >
                    <span>Chat</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-[#060D1F] border border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#0A1633] text-[#00F0FF]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#00F0FF] block">
                    Domisili
                  </span>
                  <p className="font-heading font-semibold text-sm text-white">
                    {PORTFOLIO_DATA.personal.contact.location}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-[#94A3B8]">
                {PORTFOLIO_DATA.personal.status.timezone}
              </span>
            </div>

            {/* View CV Card */}
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-[#060D1F] border border-[#00F0FF]/35 hover:border-[#00F0FF] hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all flex items-center justify-between swarm-target"
              data-swarm-target="true"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#0A1633] text-[#00F0FF] group-hover:scale-110 transition-transform">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#00F0FF] block">
                    Curriculum Vitae
                  </span>
                  <p className="font-heading font-semibold text-sm text-white group-hover:text-[#00F0FF] transition-colors">
                    View CV Lengkap (Google Drive)
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Optional Social Links (only rendered if filled in portfolioData.ts) */}
            {(PORTFOLIO_DATA.personal.contact.github ||
              PORTFOLIO_DATA.personal.contact.linkedin ||
              PORTFOLIO_DATA.personal.contact.instagram) && (
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#00F0FF] block">
                  // SOCIAL NETWORKS
                </span>

                {PORTFOLIO_DATA.personal.contact.github && (
                  <a
                    href={PORTFOLIO_DATA.personal.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/50 transition-all swarm-target"
                    data-swarm-target="true"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0A1633] text-[#00F0FF]">
                        <GithubIcon className="w-4 h-4 text-[#00F0FF]" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-white group-hover:text-[#00F0FF]">
                        GitHub
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#00F0FF]" />
                  </a>
                )}

                {PORTFOLIO_DATA.personal.contact.linkedin && (
                  <a
                    href={PORTFOLIO_DATA.personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/50 transition-all swarm-target"
                    data-swarm-target="true"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0A1633] text-[#00F0FF]">
                        <LinkedinIcon className="w-4 h-4 text-[#00F0FF]" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-white group-hover:text-[#00F0FF]">
                        LinkedIn
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#00F0FF]" />
                  </a>
                )}

                {PORTFOLIO_DATA.personal.contact.instagram && (
                  <a
                    href={PORTFOLIO_DATA.personal.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/50 transition-all swarm-target"
                    data-swarm-target="true"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0A1633] text-[#00F0FF]">
                        <InstagramIcon className="w-4 h-4 text-[#00F0FF]" />
                      </div>
                      <div>
                        <span className="font-heading font-semibold text-sm text-white group-hover:text-[#00F0FF] block">
                          Instagram
                        </span>
                        <span className="text-xs font-mono text-[#94A3B8]">
                          {PORTFOLIO_DATA.personal.contact.instagramHandle || "@ikhtisamreza"}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#00F0FF]" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
