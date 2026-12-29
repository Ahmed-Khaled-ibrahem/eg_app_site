import Link from "next/link";
import { CONTACT } from "@/content/site";
import type { LegalDocument } from "../types";

export const terms: LegalDocument = {
  title: "Terms & Conditions",
  description: "The rules for using our website and working with us.",
  updated: "23 September 2026",
  summary: <>We agree the scope and price in writing first. You own the finished work once you have paid in full. Refunds are covered in our <Link href="/refund">Refund Policy</Link>.</>,
  sections: [
    {
      id: "agreement",
      title: "Agreement",
      body: (
        <>
          <p>By using this website or hiring us, you agree to these Terms &amp; Conditions, our <Link href="/privacy-policy">Privacy Policy</Link> and our <Link href="/refund">Refund Policy</Link>. If you accept on behalf of a company, you confirm you have the authority to do so. If you disagree, please do not use our services.</p>
        </>
      ),
    },
    {
      id: "services",
      title: "Our services",
      body: (
        <>
          <p>We provide design, hardware selection and installation, hardware coding, website development, mobile app development, and help &amp; support. The exact deliverables for each project are set out in a written quote, proposal or agreement (the &quot;Project Agreement&quot;).</p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "Quotes, packages and pricing",
      body: (
        <>
          <p>Prices and packages shown on our website (Starter, Professional and Business) are launch prices and may change. Your price is the one in your Project Agreement. Quotes are valid for 14 days unless stated otherwise.</p>
    <p>Prices do not include third-party costs, such as domains, hosting, app store fees and hardware components, or applicable taxes, unless the Project Agreement says so.</p>
        </>
      ),
    },
    {
      id: "payment",
      title: "Payment",
      body: (
        <>
          <p>Unless the Project Agreement says otherwise, we take a 50% deposit to start and the balance on delivery or at agreed milestones. We may pause work while an invoice is overdue, and we release final files after full payment. Support plans are billed monthly in advance.</p>
        </>
      ),
    },
    {
      id: "scope",
      title: "Project scope and revisions",
      body: (
        <>
          <p>Each package includes the number of revision rounds stated in its description. A revision means adjusting delivered work within the agreed scope. New features, extra screens or changed requirements are outside the scope and are quoted separately.</p>
        </>
      ),
    },
    {
      id: "responsibilities",
      title: "Your responsibilities",
      body: (
        <>
          <p>You agree to provide accurate content, materials and access; give feedback promptly; make sure you have the rights to anything you supply; and use our work lawfully. Delays on your side can move the delivery date.</p>
        </>
      ),
    },
    {
      id: "timelines",
      title: "Timelines",
      body: (
        <>
          <p>Delivery dates are estimates that depend on prompt feedback and materials from you. We will tell you early if something puts a date at risk.</p>
        </>
      ),
    },
    {
      id: "ip",
      title: "Intellectual property",
      body: (
        <>
          <p>Once you have paid in full, you own the final deliverables made specifically for you, such as code, designs and firmware. We keep our pre-existing tools, libraries and know-how, and give you a licence to use them as part of your deliverables. Open-source and third-party components stay under their own licences.</p>
    <p>Unless you ask us not to, we may show the finished work in our portfolio, without your confidential information.</p>
        </>
      ),
    },
    {
      id: "hardware",
      title: "Hardware and installation",
      body: (
        <>
          <p>Hardware is covered by the manufacturer&apos;s warranty, not ours. You are responsible for a safe and suitable environment, including power, network and mounting. We are not liable for damage caused by misuse, modification, unsafe power or conditions outside the agreed specifications. Where the law requires it, mains-voltage work must be done by a licensed professional.</p>
        </>
      ),
    },
    {
      id: "support",
      title: "Fixes after delivery",
      body: (
        <>
          <p>We fix defects in our delivered work at no charge for 30 days after delivery. This does not cover new requests, problems caused by third-party updates, or changes made by you or others. Ongoing help is available through a support plan.</p>
        </>
      ),
    },
    {
      id: "confidentiality",
      title: "Confidentiality",
      body: (
        <>
          <p>We keep your non-public business information confidential and use it only for your project. This does not apply to information that is already public or that we must disclose by law.</p>
        </>
      ),
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: (
        <>
          <p>We work with reasonable skill and care, but we cannot promise uninterrupted or error-free results. To the fullest extent the law allows, we are not liable for indirect or consequential losses, such as lost profit, lost data or downtime. Our total liability for any claim is limited to the fees you paid for the service the claim relates to. Nothing here limits liability that the law does not allow us to limit.</p>
        </>
      ),
    },
    {
      id: "termination",
      title: "Ending a project",
      body: (
        <>
          <p>Either of us may end a project with written notice. You pay for work completed and costs incurred up to that date, and refunds follow our <Link href="/refund">Refund Policy</Link>. We may pause or end services if you seriously breach these terms or do not pay.</p>
        </>
      ),
    },
    {
      id: "website",
      title: "Using this website",
      body: (
        <>
          <p>Please do not attack or overload the site, scrape it in bulk, or copy our content and designs without permission. Content on this site belongs to us unless stated otherwise.</p>
        </>
      ),
    },
    {
      id: "third-party",
      title: "Third-party services",
      body: (
        <>
          <p>Projects may depend on third-party platforms, such as hosting, cloud services, app stores, payment gateways and APIs. Their availability, fees and rules are outside our control.</p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: (
        <>
          <p>We may update these terms. The version on this page on the day you sign a Project Agreement applies to that project.</p>
        </>
      ),
    },
    {
      id: "law",
      title: "Governing law and disputes",
      body: (
        <>
          <p>These terms are governed by the laws of the Arab Republic of Egypt. We will first try to settle any dispute in good faith. If we cannot, it will be handled by the competent courts of Alexandria, Egypt.</p>
        </>
      ),
    },
    {
      id: "contact-us",
      title: "Contact us",
      body: (
        <p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
      ),
    },
  ],
};
