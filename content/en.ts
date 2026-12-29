import type { PackageId } from "@/lib/packages";
import type { ServiceIcon } from "./site";

export const en = {
  dir: "ltr" as "ltr" | "rtl",
  ogLocale: "en_US",
  switchTo: "العربية",
  tagline: "Smart Solutions",
  description:
    "Smart Solutions Build Amazing Smart Projects From hardware selection to full-stack development, we deliver end-to-end solutions for your innovative projects.",
  skip: "Skip to content",
  nav: {
    homeLabel: "egApp home",
    primary: "Primary",
    mobile: "Mobile",
    footer: "Footer",
    open: "Open menu",
    close: "Close menu",
    items: [
      { path: "/", label: "Home" },
      { path: "/#services", label: "Services" },
      { path: "/#faq", label: "FAQ" },
      { path: "/#meeting", label: "Schedule Meeting" },
    ],
    legal: [
      { path: "/refund", label: "Refund Policy" },
      { path: "/terms", label: "Terms & Conditions" },
      { path: "/privacy-policy", label: "Privacy Policy" },
      { path: "/contact", label: "Contact Us" },
    ],
  },
  hero: {
    title: "Build Amazing Smart Projects",
    text: "From hardware selection to full-stack development, we deliver end-to-end solutions for your innovative projects.",
    cta: "Book A Meeting",
  },
  stats: {
    label: "Our numbers",
    items: [
      { value: 3, suffix: "+", label: "Completed Project" },
      { value: 5, suffix: " Min", label: "Respond Time" },
      { value: 100, suffix: "%", label: "Client Satisfaction" },
    ],
  },
  services: {
    title: "Our Services",
    items: [
      {
        icon: "design" as ServiceIcon,
        title: "Design",
        text: "From concept to prototype, we focus on clarity, usability, and modern aesthetics that elevate your brand.",
      },
      {
        icon: "hardware" as ServiceIcon,
        title: "Hardware Selection & installing",
        text: "Professional component selection and embedded system design for reliable, scalable, and cost-effective smart solutions.",
      },
      {
        icon: "coding" as ServiceIcon,
        title: "Hardware Coding",
        text: "Professional firmware and embedded programming for microcontrollers, IoT devices, and smart electronic systems.",
      },
      {
        icon: "web" as ServiceIcon,
        title: "Website Development",
        text: "Modern, responsive, and high-performance websites built to strengthen your digital presence and support your business growth.",
      },
      {
        icon: "mobile" as ServiceIcon,
        title: "Mobile App Development",
        text: "Modern, scalable mobile applications for android and ios built for performance, usability, and long-term growth.",
      },
      {
        icon: "support" as ServiceIcon,
        title: "Help & Support",
        text: "Reliable technical assistance, maintenance, and optimization to keep your systems secure, stable, and performing at their best.",
      },
    ],
  },
  techLabel: "Technologies we use",
  pricing: {
    title: "Pricing packages",
    text: "Choose the package that fits your project. Launch prices for a limited time.",
    popular: "Most popular",
    original: "Original price",
    items: [
      {
        id: "starter" as PackageId,
        name: "Starter",
        price: "14K EGP",
        was: "20K EGP",
        save: "Save 6K EGP",
        text: "One focused project. Pick one service, such as a landing page, a UI design, or firmware for a single device. We build it, test it, and deliver it with one revision round.",
        services: 1,
        coverage: "Pick 1 of 6 services",
        popular: false,
      },
      {
        id: "professional" as PackageId,
        name: "Professional",
        price: "35K EGP",
        was: "50K EGP",
        save: "Save 15K EGP",
        text: "Two services working together, for example design + mobile app, or hardware selection + firmware. Includes testing, three revision rounds, and one month of support.",
        services: 2,
        coverage: "Pick 2 of 6 services",
        popular: true,
      },
      {
        id: "business" as PackageId,
        name: "Business",
        price: "110K EGP",
        was: "150K EGP",
        save: "Save 40K EGP",
        text: "A complete product from idea to launch. Covers design, hardware selection and installation, firmware, and your website or mobile app. Includes three months of priority support and maintenance.",
        services: 6,
        coverage: "All 6 services",
        popular: false,
      },
    ],
  },
  /** Answers summarise the terms and refund pages. Keep them in step. */
  faq: {
    title: "Frequently asked questions",
    text: "Quick answers about working with us.",
    items: [
      {
        question: "How do I pay?",
        answer:
          "We take a 50% deposit to start and the balance on delivery or at agreed milestones, unless your project agreement says otherwise. Support plans are billed monthly in advance.",
      },
      {
        question: "What is not included in the price?",
        answer:
          "Third-party costs such as domains, hosting, app store fees and hardware components, and any applicable taxes, unless your project agreement says so.",
      },
      {
        question: "How many revisions do I get?",
        answer:
          "Starter includes one revision round and Professional includes three. A revision adjusts work within the agreed scope. New features, extra screens or changed requirements are quoted separately.",
      },
      {
        question: "How long will my project take?",
        answer:
          "It depends on the scope. We give you an estimated delivery date, which relies on getting your feedback and materials promptly. If something puts the date at risk, we tell you early.",
      },
      {
        question: "Who owns the code and designs?",
        answer:
          "You do. Once you have paid in full, you own the final deliverables made specifically for you, such as code, designs and firmware. Open-source and third-party components stay under their own licences.",
      },
      {
        question: "What if something breaks after delivery?",
        answer:
          "We fix defects in our work free of charge for 30 days after delivery. After that, ongoing help is available through a support plan.",
      },
      {
        question: "Can I get a refund?",
        answer:
          "Yes. If you cancel within 7 days of paying and we have not started, you get a full refund. Once work has begun, we refund the unused part of your payment. Work you have accepted is not refundable.",
      },
      {
        question: "Is the hardware covered by a warranty?",
        answer:
          "Hardware is covered by the manufacturer's warranty. If an item is faulty or arrives damaged, we help you claim a replacement or refund from the supplier.",
      },
    ],
  },
  meeting: {
    title: "Would you like to start a project with us?",
    text: "Let’s discuss your ideas and how we can bring them to life. Choose a convenient time and schedule an online meeting with our team to get started.",
  },
  checkout: {
    title: "Pay your deposit",
    resultTitle: "Payment result",
    text: "Enter your details, then pay on Paymob’s secure page. We never see your full card number.",
    currency: "EGP",
    depositButton: "Pay 50% deposit",
    meetingFirst: "Book a meeting first",
    first: "First name",
    last: "Last name",
    email: "Email",
    phone: "Phone",
    pay: "Pay",
    redirecting: "Opening the payment page…",
    total: "Package price",
    later: "Balance to pay later",
    now: "Deposit to pay now",
    excluded:
      "Domains, hosting, app store fees, hardware components and applicable taxes are not included.",
    agree: "By paying, you agree to our",
    terms: "Terms & Conditions",
    and: "and",
    refund: "Refund Policy",
    errors: {
      required: "Please fill in all fields.",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid phone number.",
      unavailable: "The payment page could not be opened and you have not been charged. Please email us at",
    },
    /** Shown until the Paymob keys are set. */
    soon: {
      title: "Online payment is coming soon.",
      text: "To start your project now, please book a meeting with us.",
    },
    checking: "Checking your payment…",
    reference: "Payment number",
    book: "Book a meeting",
    retry: "Try again",
    results: {
      paid: {
        title: "Payment received. Thank you!",
        text: "Your deposit is paid. Keep the payment number below, then book a meeting so we can plan your project.",
      },
      pending: {
        title: "Your payment is being processed",
        text: "This can take a few minutes. Please do not pay again. Email us the payment number below if you have any questions.",
      },
      failed: {
        title: "The payment did not go through",
        text: "You can try again or use another card or wallet. If money left your account, email us the payment number below.",
      },
      unverified: {
        title: "We can’t confirm this payment here",
        text: "If you have already paid, please do not pay again. Email us and we will check it for you.",
      },
    },
  },
  booking: {
    loading: "Loading the calendar…",
    alternative: "Can’t find a suitable time, or is the calendar not loading? Email us at",
  },
  form: {
    name: "Name",
    first: "First",
    last: "Last",
    email: "Email",
    message: "Message",
    submit: "Submit",
    sending: "Sending…",
    sent: "Thanks for contacting us! We will be in touch with you shortly.",
    errors: {
      required: "Please fill in all required fields.",
      tooLong: "One of the fields is too long. Please shorten it and try again.",
      email: "Please enter a valid email address.",
      unavailable: "Your message could not be sent. Please email us at",
    },
  },
  reviews: {
    title: "What our clients say",
    text: "Feedback from clients across the Middle East and beyond.",
    label: "Client reviews",
    stars: "5 out of 5 stars",
  },
  contact: {
    title: "Get In Touch",
    pageTitle: "Contact Us",
    pageText: "Questions about a project, a payment or a refund? Email or call us, or book a meeting.",
    book: "Book a meeting",
    email: "Email",
    phone: "Phone",
    addressLabel: "Address",
    address: "46 Saeed-elgendy – BabSharq – Alexandria – Egypt",
  },
  copyright: "© 2026 egApp. All rights reserved.",
  legal: {
    kicker: "Legal",
    updated: "Last updated",
    contents: "On this page",
    summary: "In short",
  },
};

export type Dictionary = typeof en;
