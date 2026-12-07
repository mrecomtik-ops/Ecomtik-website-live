import { Link } from "@tanstack/react-router";
import { PageHero } from "./PageHero";

export function LegalPlaceholder({ title }: { title: string }) {
  const privacy = title.toLowerCase().includes("privacy");
  return (
    <>
      <PageHero eyebrow="Legal" title={title}
        intro={privacy ? "How this website handles enquiries and optional analytics." : "Conditions for using the Ecomtik website; individual service engagements are agreed separately."}
        crumbs={[{ label: title }]} />
      <section className="bg-white py-16 lg:py-24">
        <div className="prose mx-auto max-w-[720px] px-6 text-graphite lg:px-10">
          {privacy ? <>
            <h2>Information you provide</h2>
            <p>The enquiry form asks for your name, business email, message and, where supplied, phone or WhatsApp number, service, marketplace and store link. Ecomtik uses this information to respond to your enquiry. Do not submit passwords, payment information or sensitive account documents.</p>
            <h2>Website providers and analytics</h2>
            <p>The website uses Netlify for hosting and Gmail SMTP for enquiry notifications. Google Fonts supplies website fonts. If you choose to allow analytics, Google Analytics measures page views and interactions, and may set analytics cookies. Analytics is optional; you can change your choice using Analytics preferences at the bottom of the site. An administrator sign-in uses an essential session cookie.</p>
            <p>Links to WhatsApp and other third-party services are subject to those services' own privacy practices. Providers may process information in other countries.</p>
            <h2>Privacy questions and requests</h2>
            <p>Contact Ecomtik at <a href="mailto:mr.ecomtik@gmail.com">mr.ecomtik@gmail.com</a> to ask about access, correction or deletion of your information, or to request details about retention and the responsible business entity. Ecomtik is based in Dubai, United Arab Emirates. Exact retention schedules and formal controller details are pending confirmation.</p>
          </> : <>
            <h2>Website information</h2>
            <p>This website describes Ecomtik's ecommerce and marketplace services. Website information is general and does not constitute a binding quotation, legal advice or a promise of marketplace approval, sales, rankings or profitability.</p>
            <h2>Enquiries and engagements</h2>
            <p>Submitting an enquiry does not create a paid service agreement. Scope, deliverables, fees, timelines, payment, cancellations, intellectual property and other commercial terms should be confirmed in a written agreement before work begins. Third-party marketplace rules and fees may change.</p>
            <h2>Responsible use</h2>
            <p>Do not misuse the website, attempt unauthorized access, submit malicious content or infringe others' rights. External links are governed by the relevant third parties' terms.</p>
            <h2>Contact and formal terms</h2>
            <p>For questions about these website-use conditions or a specific engagement, contact <a href="mailto:mr.ecomtik@gmail.com">mr.ecomtik@gmail.com</a>. Formal legal entity, jurisdiction and dispute-resolution details must be confirmed in the applicable agreement.</p>
          </>}
          <Link to="/contact" className="font-semibold text-brand">Contact Ecomtik</Link>
        </div>
      </section>
    </>
  );
}
