import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of the SoftDevSol website.",
};

// Template text: have it reviewed by a legal professional before launch.
export default function TermsPage() {
  return (
    <LegalPage
      words={["Terms Of", "Use"]}
      updated="November 2026"
      intro="These terms govern your use of this website. Project work is covered by separate written agreements."
      sections={[
        {
          heading: "Use of this website",
          body: [
            "You may browse and use this website for lawful purposes. You agree not to misuse it, attempt to gain unauthorised access, or interfere with its operation.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "All content on this website, including text, graphics and logos, belongs to SoftDevSol or its licensors and may not be reused without permission.",
          ],
        },
        {
          heading: "No professional advice",
          body: [
            "Articles and information on this website are provided for general information only and do not constitute professional advice for your specific situation.",
          ],
        },
        {
          heading: "Client engagements",
          body: [
            "Any software development services are governed by a separate statement of work or services agreement, which takes precedence over these terms.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "This website is provided “as is”. To the extent permitted by law, SoftDevSol is not liable for any loss arising from your use of the website.",
          ],
        },
        {
          heading: "Contact",
          body: [`Questions about these terms can be sent to ${SITE.email}.`],
        },
      ]}
    />
  );
}
