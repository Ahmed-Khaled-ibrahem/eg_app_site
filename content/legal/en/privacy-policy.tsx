import { en } from "@/content/en";
import { CONTACT } from "@/content/site";
import type { LegalDocument } from "../types";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  description: "How we collect, use and protect your personal data.",
  updated: "23 September 2026",
  summary: <>We collect only what we need to reply to you and deliver your project. We never sell your personal data. You can ask us to access, correct or delete it at any time.</>,
  sections: [
    {
      id: "who",
      title: "Who we are",
      body: (
        <>
          <p>This website is operated by egApp, based in Alexandria, Egypt (&quot;we&quot;, &quot;us&quot;). We offer design, hardware selection and installation, hardware coding, website development, mobile app development, and technical support. This policy explains how we handle personal data when you visit our site or work with us.</p>
        </>
      ),
    },
    {
      id: "collect",
      title: "Information we collect",
      body: (
        <>
          <ul>
      <li><strong>Details you give us:</strong> name, email, phone number, company, project descriptions, files and messages you send.</li>
      <li><strong>Payment details:</strong> handled by third-party payment providers. We do not see or store full card numbers.</li>
      <li><strong>Automatic data:</strong> IP address, browser and device type, pages visited, referring page, and approximate location, collected through cookies and similar tools.</li>
      <li><strong>Project data:</strong> when we build or support a system for you, we may access data inside it, such as app user records or device readings. We use it only to deliver the work, on your instructions.</li>
    </ul>
        </>
      ),
    },
    {
      id: "use",
      title: "How we use your information",
      body: (
        <>
          <p>We use personal data to reply to enquiries and prepare quotes, deliver and support our services, send invoices, improve our website and services, meet legal obligations, and prevent fraud and misuse.</p>
    <p>Our legal bases are your consent, performing our contract with you, our legitimate interest in running and improving our business, and legal obligations. We send marketing emails only if you agree, and you can unsubscribe at any time.</p>
        </>
      ),
    },
    {
      id: "share",
      title: "Who we share it with",
      body: (
        <>
          <p>We do not sell your personal data. We share it only with:</p>
    <ul>
      <li>Service providers that help us run the site and deliver work, such as hosting, email, analytics, cloud tools and payment processors. They may use the data only for those purposes.</li>
      <li>Authorities or professional advisers, when the law requires it.</li>
      <li>A buyer or successor, if our business is transferred. We will tell you first.</li>
    </ul>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies and analytics",
      body: (
        <>
          <p>We use essential cookies to make the site work and, where you allow it, analytics cookies to understand how the site is used. You can block or delete cookies in your browser settings, but some features may stop working.</p>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: (
        <>
          <p>We keep enquiry details for up to 24 months after our last contact. Project and invoice records are kept as long as needed for legal and tax purposes. After that, we delete or anonymise them.</p>
        </>
      ),
    },
    {
      id: "security",
      title: "How we protect it",
      body: (
        <>
          <p>We use HTTPS, access controls and trusted providers to protect your data. No system is completely secure. If a breach affects you, we will tell you and the authorities as the law requires.</p>
        </>
      ),
    },
    {
      id: "transfers",
      title: "International transfers",
      body: (
        <>
          <p>Some of our providers may store data on servers outside Egypt. When that happens, we choose providers with appropriate safeguards and follow the applicable law.</p>
        </>
      ),
    },
    {
      id: "rights",
      title: "Your rights",
      body: (
        <>
          <p>Under applicable data protection laws, including Egypt&apos;s Personal Data Protection Law (Law No. 151 of 2020) and, where relevant, the EU GDPR, you can:</p>
    <ul>
      <li>ask for a copy of your data;</li>
      <li>ask us to correct or delete it;</li>
      <li>object to or restrict how we use it;</li>
      <li>withdraw your consent at any time;</li>
      <li>ask for your data in a portable format, where applicable.</li>
    </ul>
    <p>Email us to make a request. We reply within 30 days. You can also complain to your local data protection authority.</p>
        </>
      ),
    },
    {
      id: "children",
      title: "Children",
      body: (
        <>
          <p>Our services are for businesses and adults. We do not knowingly collect data from anyone under 18. If you think a child has sent us data, contact us and we will delete it.</p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: (
        <>
          <p>We may update this policy from time to time. The latest version is always on this page with its &quot;last updated&quot; date. We will highlight major changes on the site.</p>
        </>
      ),
    },
    {
      id: "contact",
      title: "Contact us",
      body: (
        <>
          <p>Questions or requests? Email us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Our address is egApp, {en.contact.address}.</p>
        </>
      ),
    },
  ],
};
