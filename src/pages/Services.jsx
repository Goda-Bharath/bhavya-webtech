
import { useState } from "react";
import image1 from "../assets/image1.png";

const services = [
  {
    id: 1,
    number: "01",
    title: "UI/UX & Product Design",
    icon: "✳",
    description:
      "Intuitive, user-centered wireframes, design systems, and prototypes built for engagement and conversion.",
    items: [
      "Website Design",
      "Static HTML Website Design",
      "WordPress CMS Website Design",
      "Wix Website Design",
      "Website Redesign",
      "Responsive Website Design",
      "Quick/Urgent Website Design",
      "UI/UX Design (Web & Mobile)",
      "Product Design Systems",
      "Wireframing & Prototyping",
      "Interaction & Motion Design",
      "User Experience Optimization",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Web & Application Development",
    icon: "</>",
    description:
      "Scalable websites and applications built with modern technologies for performance, reliability, and growth.",
    items: [
      "Website Development",
      "Web Application Development",
      "React Development",
      "Next.js Development",
      "Python Development",
      "Django Development",
      "PHP Development",
      "API Development",
    ],
  },
  {
    id: 3,
    number: "03",
    title: "eCommerce & Conversion Systems",
    icon: "🛒",
    description:
      "Conversion-focused eCommerce experiences designed to help businesses sell and grow online.",
    items: [
      "Shopify Development",
      "WooCommerce Development",
      "Magento Development",
      "eCommerce Website Design",
      "Online Store Development",
      "Conversion Optimization",
    ],
  },
  {
    id: 4,
    number: "04",
    title: "AI & Agentic Solutions",
    icon: "⌘",
    description:
      "Intelligent AI-powered solutions designed to automate workflows and improve business processes.",
    items: [
      "AI Solutions",
      "AI Automation",
      "AI Agents",
      "Chatbot Development",
      "Custom AI Applications",
      "AI Integration",
    ],
  },
];

function Services() {
  const [openService, setOpenService] = useState(null);

  const handleServiceClick = (serviceId) => {
    setOpenService((current) =>
      current === serviceId ? null : serviceId
    );
  };

  return (
    <section className="relative">
      {/* Background Image */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <img
          src={image1}
          alt="Creative and engineering services"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Scrolling Content */}
      <div className="relative z-10 -mt-[100vh]">
        {/* Services Introduction */}
        <div className="mx-auto max-w-7xl px-6 py-32">
          <p className="mb-8 text-sm font-semibold tracking-[4px] text-[#c9f31d]">
            // SERVICES
          </p>

          <h2 className="text-5xl font-bold text-[#c9f31d] md:text-7xl">
            Explore all of BWT
          </h2>

          <p className="mt-4 font-serif text-3xl italic text-[#c9f31d] md:text-5xl">
            Creative & Engineering Services
          </p>

          <p className="mt-10 max-w-4xl text-lg leading-relaxed text-white md:text-xl">
            End-to-end digital solutions crafted with precision—from user
            research and bespoke interface design to robust backend
            architecture and growth campaigns.
          </p>
        </div>

        {/* Services Panel */}
        <div className="bg-white text-black">
          <div className="mx-auto max-w-7xl px-6 py-24">
            {services.map((service) => {
              const isOpen = openService === service.id;
              const contentId = `service-content-${service.id}`;

              return (
                <div
                  key={service.id}
                  className="border-b border-black/10 py-5"
                >
                  {/* Service Header */}
                  <button
                    type="button"
                    onClick={() => handleServiceClick(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    className="mx-auto flex w-full max-w-3xl cursor-pointer items-center justify-between rounded-full border border-black/50 bg-white px-5 py-5 text-left text-black transition-all duration-300 hover:border-black md:px-8"
                  >
                    <div className="flex min-w-0 items-center gap-4 md:gap-6">
                      <span className="shrink-0 text-lg font-bold text-black md:text-xl">
                        {service.number}
                      </span>

                      <span className="text-base font-semibold md:text-2xl">
                        {service.title}
                      </span>
                    </div>

                    <span
                      className={`ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white transition-transform duration-300 md:h-12 md:w-12 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      {service.icon}
                    </span>
                  </button>

                  {/* Service Content */}
                  {isOpen && (
                    <div id={contentId} className="mt-8">
                      <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm leading-6 text-black/60 md:text-base">
                          {service.description}
                        </p>
                      </div>

                      {/* Service Items */}
                      <div className="mx-auto mt-8 grid max-w-2xl gap-3 md:grid-cols-2">
                        {service.items.map((item) => (
                          <ServiceLink key={item} title={item} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Reusable Service Item Component */

function ServiceLink({ title }) {
  return (
    <div className="group flex items-center justify-between rounded-full border border-black/10 bg-[#f8f8f8] px-4 py-3 text-black transition-all duration-300 hover:border-black hover:bg-[#090909] hover:text-white">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-sm transition-all duration-300 group-hover:bg-[#c9f31d]">
          ✦
        </span>

        <span className="text-[11px] font-bold uppercase tracking-wide">
          {title}
        </span>
      </div>

      <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
        ↗
      </span>
    </div>
  );
}

export default Services;
