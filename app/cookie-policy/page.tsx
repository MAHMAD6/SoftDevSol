import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the SoftDevSol website uses cookies and similar technologies.",
};

// Template text: update if analytics or marketing tools are added, and have it reviewed before launch.
export default function CookiePolicyPage() {
  return (
    <LegalPage
      words={["Cookie", "Policy"]}
      updated="November 2026"
      intro="This policy explains how our website uses cookies and similar technologies."
      sections={[
        {
          heading: "What cookies are",
          body: [
            "Cookies are small text files stored on your device by your browser. They help websites work and can remember information about your visit.",
          ],
        },
        {
          heading: "Cookies we use",
          body: [
            "This website does not currently set advertising or analytics cookies. Our hosting provider may use strictly necessary cookies or similar technologies to deliver the site securely and reliably.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "If we add analytics or other non-essential cookies in future, we will update this policy and ask for your consent where required.",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "You can block or delete cookies in your browser settings. Blocking strictly necessary cookies may affect how the site works.",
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
