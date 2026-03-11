import type { Metadata } from "next";
import { contactDetails } from "@/content/contact";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/layout/PageHeader";
import SectionBlock from "@/components/layout/SectionBlock";
import { buildPageMetadata } from "@/lib/metadata";

const title = "Contact | Jaxson Robson";
const description =
  "Get in touch for roles, projects, or professional conversations.";

export const metadata: Metadata = buildPageMetadata({
  pathname: "/contact",
  title,
  description,
});

export default function ContactPage() {
  return (
    <article className="page-shell">
      <PageHeader
        title="Contact"
        description="Open to roles, projects, and professional conversations. Reach out by email or through the form below."
      />

      <SectionBlock>
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <div className="space-y-4">
            <div>
              <p className="meta-text">Email</p>
              <a
                href={`mailto:${contactDetails.email}`}
                className="text-accent font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded"
              >
                {contactDetails.email}
              </a>
            </div>
            <div>
              <p className="meta-text">LinkedIn</p>
              <a
                href={contactDetails.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </SectionBlock>

      <SectionBlock title="Send a message">
        <ContactForm />
      </SectionBlock>
    </article>
  );
}
