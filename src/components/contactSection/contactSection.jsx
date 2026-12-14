import { useState } from "react";
import art from "../../assets/image5.png";

const EMAIL = "info@bhavyawebtech.com";
const PHONE_LABEL = "+91-80740 10785";
const PHONE_HREF = "tel:+918074010785";

const SOCIALS = [
  { label: "X", text: "𝕏", href: "#" },
  { label: "Instagram", text: "◎", href: "#" },
  { label: "Facebook", text: "f", href: "#" },
  { label: "LinkedIn", text: "in", href: "#" },
  { label: "YouTube", text: "▶", href: "#" },
];

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const FIELD_LABEL = "block text-xs font-medium text-black";
const FIELD_INPUT =
  "mt-2 w-full bg-transparent pb-2 text-sm outline-none placeholder:text-black/30";
const FOOTER_LABEL =
  "mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50";
const SOCIAL_LINK =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-xs text-white/60 transition hover:border-lime-400 hover:text-lime-400";

// Replace with your real API call (fetch/axios/EmailJS, etc.)
async function sendMessage(data) {
  console.log("Form submitted:", data);
  return new Promise((resolve) => setTimeout(resolve, 600));
}

function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    try {
      setStatus("sending");
      await sendMessage(payload);
      setFormData(INITIAL_FORM);
      setStatus("success");
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <section className="w-full">
      <div className="bg-[#c9f900] px-5 py-16 md:px-10 lg:px-0 lg:py-0">
        <div className="mx-auto flex max-w-[1268px] flex-col lg:flex-row">
          {/* Left column */}
          <div className="relative flex min-h-[430px] w-full items-center overflow-hidden px-8 py-12 md:px-16 lg:flex-1 lg:px-20">
            {/* Decorative artwork */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-0 w-full max-w-[690px] -translate-x-[19%] translate-y-[25%] opacity-30">
              <img
                src={art}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="block w-full"
              />
            </div>

            <div className="relative z-10">
              <h2 className="max-w-[390px] text-3xl font-semibold leading-[1.05] tracking-tight text-black md:text-4xl">
                Have a project in mind?
                <br />
                Let&apos;s build something
                <br />
                <span className="font-serif font-normal">
                  extraordinary together.
                </span>
              </h2>

              <a
                href={`mailto:${EMAIL}`}
                className="mt-7 block cursor-pointer break-all text-base font-semibold text-black transition-opacity hover:opacity-60"
              >
                {EMAIL}
              </a>

              <div className="mt-7 flex items-center gap-2">
                <a
                  href="#contact-form"
                  className="cursor-pointer rounded-full border border-black/40 px-5 py-2.5 text-xs font-medium text-black transition hover:bg-black hover:text-white"
                >
                  Contact BWT
                </a>

                <a
                  href="#contact-form"
                  aria-label="Go to contact form"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/40 text-sm text-black transition hover:bg-black hover:text-white"
                >
                  ↗
                </a>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div
            id="contact-form"
            className="relative min-h-[430px] w-full overflow-hidden rounded-b-[20px] bg-white px-6 py-8 text-black sm:px-8 md:px-10 lg:w-[36%] lg:rounded-t-none"
          >
            <div className="relative z-10">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                Schedule free consultation
              </h3>

              <p className="mt-4 max-w-[320px] text-xs leading-5 text-black/60">
                Schedule a free consultation with our technical and digital
                specialists to discuss your project scope, roadmap, and growth
                strategy.
              </p>

              <form onSubmit={handleSubmit} className="mt-8" noValidate={false}>
                <div className="border-b border-black/15 focus-within:border-black">
                  <label htmlFor="name" className={FIELD_LABEL}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={FIELD_INPUT}
                  />
                </div>

                <div className="mt-5 border-b border-black/15 focus-within:border-black">
                  <label htmlFor="email" className={FIELD_LABEL}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={FIELD_INPUT}
                  />
                </div>

                <div className="mt-5 border-b border-black/15 focus-within:border-black">
                  <label htmlFor="subject" className={FIELD_LABEL}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className={FIELD_INPUT}
                  />
                </div>

                <div className="mt-5 border-b border-black/15 focus-within:border-black">
                  <label htmlFor="message" className={FIELD_LABEL}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className={`${FIELD_INPUT} resize-none`}
                  />
                </div>

                <div className="mt-8 flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="cursor-pointer rounded-full bg-black px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>

                  <button
                    type="submit"
                    disabled={sending}
                    aria-label="Send message"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black text-sm text-white transition hover:bg-lime-400 hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    ↗
                  </button>
                </div>

                <div aria-live="polite" className="mt-4 min-h-[1.25rem] text-xs">
                  {status === "success" && (
                    <p className="font-medium text-emerald-700">
                      Thanks! Your message has been sent.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="font-medium text-red-600">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </div>
              </form>
            </div>

            {/* Decorative circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full border-[12px] border-[#c9f900]/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-16 h-32 w-32 rounded-full border-[10px] border-[#c9f900]/25"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1b1b1b] text-white">
        <div className="mx-auto grid max-w-[950px] gap-10 px-8 py-12 md:grid-cols-3 md:px-16 lg:px-0">
          <div>
            <p className={FOOTER_LABEL}>Location</p>
            <address className="max-w-[240px] text-sm not-italic leading-6 text-white/90">
              Rd Number 28, Vivekananda Nagar,
              <br />
              Kukatpally, Hyderabad,
              <br />
              Telangana 500072.
            </address>
          </div>

          <div>
            <p className={FOOTER_LABEL}>Call / WhatsApp</p>
            <a
              href={`mailto:${EMAIL}`}
              className="block cursor-pointer break-all text-sm text-white/90 transition hover:text-lime-400"
            >
              {EMAIL}
            </a>
            <a
              href={PHONE_HREF}
              className="mt-2 block cursor-pointer text-sm text-white/90 transition hover:text-lime-400"
            >
              {PHONE_LABEL}
            </a>
          </div>

          <div className="flex items-start gap-2 md:justify-end">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className={SOCIAL_LINK}
              >
                {s.text}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10" />
      </footer>
    </section>
  );
}

export default ContactSection;