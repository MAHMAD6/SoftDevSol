import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SoftDevSol collects, uses and protects your personal information.",
};

// Template text: have it reviewed by a legal professional before launch.
export default function PrivacyPage() {
  return (
    <LegalPage
      words={["Privacy", "Policy"]}
      updated="November 2026"
      intro="Your privacy matters to us. This policy explains what we collect, why, and the choices you have."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you contact us through our website or by email, we collect the details you provide, such as your name, email address, company, budget range and project description.",
            "Our hosting provider may automatically record technical information such as IP address, browser type and pages visited for security and performance purposes.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your information to respond to enquiries, prepare proposals, deliver services and improve our website. We do not sell your personal information.",
          ],
        },
        {
          heading: "Client and patient data",
          body: [
            "Data we handle while delivering software or medical billing services is governed by the agreement with that client, including any confidentiality or data processing terms, and is used only to provide the agreed services.",
          ],
        },
        {
          heading: "Sharing",
          body: [
            "We share information only with trusted service providers who help us run our business (for example email and hosting providers), under agreements that protect your data, or when required by law.",
          ],
        },
        {
          heading: "Retention",
          body: [
            "We keep enquiry information for as long as needed to respond and maintain a business relationship, and delete it when it is no longer required.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            `Depending on where you live, you may have the right to access, correct or delete your personal information, or object to its use. Email ${SITE.email} to make a request.`,
          ],
        },
        {
          heading: "Contact",
          body: [`Questions about this policy can be sent to ${SITE.email}.`],
        },
      ]}
    />
  );
}
