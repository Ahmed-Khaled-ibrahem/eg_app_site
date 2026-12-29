import Link from "next/link";
import { CONTACT } from "@/content/site";
import type { LegalDocument } from "../types";

export const refundPolicy: LegalDocument = {
  title: "Refund Policy",
  description: "When and how you can get your money back.",
  updated: "29 December 2026",
  summary: (
    <>
      Cancel before we start and you get a full refund. After work starts, you pay for what has been done. Defects are fixed free for 30 days after delivery.
      <br />
      <br />
      <strong>When to request a refund:</strong> within 7 days of paying, if we have not started work. After work has started, any time before delivery, for the unused part of your payment. Within 30 days after delivery, if we cannot fix a major defect.
      <br />
      <br />
      <strong>When you receive it:</strong> within 7 to 14 business days after we approve your request. We reply to requests within 3 business days.
    </>
  ),
  sections: [
    {
      id: "before",
      title: "Before work starts",
      body: (
        <>
          <p>If you cancel within 7 days of paying and we have not started work, you get a full refund.</p>
        </>
      ),
    },
    {
      id: "after",
      title: "After work has started",
      body: (
        <>
          <p>If you cancel once work has begun, we refund the unused part of your payment. We keep payment for work already completed or delivered, calculated on the agreed milestones or, if there are none, on the share of work completed.</p>
        </>
      ),
    },
    {
      id: "delivered",
      title: "Delivered work and fixes",
      body: (
        <>
          <p>Once you accept delivery, or start using the work in production, the service is complete and is not refundable. For 30 days after delivery we fix defects free of charge (see our <Link href="/terms">Terms</Link>). If we cannot fix a major defect that stops the deliverable from working as agreed, we refund the fee for that deliverable.</p>
        </>
      ),
    },
    {
      id: "hardware",
      title: "Hardware and components",
      body: (
        <>
          <p>Components we buy for you are ordered on your approval and are not refundable once ordered, because suppliers set their own return rules. If an item is faulty or arrives damaged, we help you claim a replacement or refund from the supplier and pass on any refund we receive. Installation work follows the rules in section 2.</p>
        </>
      ),
    },
    {
      id: "packages",
      title: "Packages and launch prices",
      body: (
        <>
          <p>Refunds are calculated on the discounted price you actually paid, not on the crossed-out original price.</p>
        </>
      ),
    },
    {
      id: "plans",
      title: "Support plans",
      body: (
        <>
          <p>You can cancel a support plan at any time. It ends at the close of the current billing month. We do not refund a month that has already started, unless we failed to provide the service.</p>
        </>
      ),
    },
    {
      id: "nonrefundable",
      title: "What is not refundable",
      body: (
        <>
          <ul>
      <li>Third-party costs already paid on your behalf, such as domains, hosting, licences and app store fees.</li>
      <li>Work that has been delivered and accepted.</li>
      <li>Problems caused by changes made by you or others after delivery.</li>
      <li>Change of mind after work has started, beyond the unused part described in section 2.</li>
    </ul>
        </>
      ),
    },
    {
      id: "request",
      title: "How to request a refund",
      body: (
        <>
          <p>Email us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> within the time limits above. Include your name, the project or invoice number, and the reason. We reply within 3 business days.</p>
        </>
      ),
    },
    {
      id: "payout",
      title: "How refunds are paid",
      body: (
        <>
          <p>Approved refunds go back to your original payment method within 7 to 14 business days. Your bank or payment provider may take longer. Fees charged by payment processors may not be returnable.</p>
        </>
      ),
    },
  ],
};
